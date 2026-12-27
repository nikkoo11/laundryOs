from contextlib import asynccontextmanager
from datetime import datetime, timedelta
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path
from typing import Literal

from fastapi import FastAPI, HTTPException, Query
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field, StrictBool

from .auth import require, session, verify
from .db import STAGES, STOCK, database, initialize, log_sms, now, pickup, reset


@asynccontextmanager
async def lifespan(app):
    initialize()
    yield


app = FastAPI(title="LaundryOS", lifespan=lifespan)
owner, staff, customer = map(require, ("owner", "staff", "customer"))


class Login(BaseModel):
    username: str
    password: str


class Tracking(BaseModel):
    order_code: str
    mobile: str


class Load(BaseModel):
    customer_name: str = Field(max_length=70, pattern=r"\S")
    mobile: str = Field(pattern=r"^09[0-9]{9}$")
    service: Literal["Wash & Fold", "Wash & Press", "Comforter"]
    weight_kg: Decimal = Field(gt=0, le=10000, decimal_places=2)
    payment_status: Literal["Unpaid", "Cash", "GCash"] = "Unpaid"
    consent_ra10173: StrictBool


class Payment(BaseModel):
    method: Literal["Cash", "GCash"] | None = None


class Restock(BaseModel):
    amount: int = Field(default=20, gt=0, le=100000)


class Delay(BaseModel):
    reason: str = Field(pattern=r"\S", max_length=150)
    minutes: int = Field(gt=0, le=10080)


def order(db, code):
    row = db.execute("SELECT * FROM orders WHERE code=?", (code,)).fetchone()
    if not row:
        raise HTTPException(404, "Order not found.")
    return dict(row)


def banner(db):
    return db.execute("SELECT delay_banner FROM shop_state WHERE id=1").fetchone()[0]


@app.post("/api/auth/login")
def login(body: Login):
    with database() as db:
        user = db.execute("SELECT * FROM users WHERE username=?", (body.username.strip(),)).fetchone()
    if not user or not verify(body.password, user["password_hash"]):
        raise HTTPException(401, "Incorrect username or password.")
    return session(user["role"], user["username"], user["full_name"])


@app.post("/api/auth/customer")
def track(body: Tracking):
    with database() as db:
        row = db.execute("SELECT customer_name FROM orders WHERE code=? AND mobile=?",
                         (body.order_code.strip().upper(), body.mobile)).fetchone()
    if not row:
        raise HTTPException(401, "Order code and mobile number do not match.")
    return session("customer", body.mobile, row[0])


@app.get("/api/owner/summary")
def summary(_=owner):
    with database() as db:
        totals = dict(db.execute("""SELECT payment_status,round(sum(total_amount),2)
                                    FROM orders GROUP BY payment_status"""))
        counts = dict(db.execute("SELECT stage,count(*) FROM orders GROUP BY stage"))
        return {"cash_total": totals.get("Cash", 0), "gcash_total": totals.get("GCash", 0),
                "unpaid_total": totals.get("Unpaid", 0),
                "active_loads": sum(counts.get(i, 0) for i in range(4)),
                "queue": {name: counts.get(i, 0) for i, name in enumerate(STAGES)},
                "supplies": [dict(r) for r in db.execute("SELECT * FROM supplies ORDER BY id")],
                "sms_logs": [dict(r) for r in db.execute("SELECT * FROM sms_logs ORDER BY id DESC")],
                "delay_banner": banner(db)}


@app.post("/api/supplies/{id}/restock")
def restock(id: int, body: Restock = Restock(), _=owner):
    with database(True) as db:
        if not db.execute("UPDATE supplies SET quantity=quantity+? WHERE id=?", (body.amount,id)).rowcount:
            raise HTTPException(404, "Supply not found.")
        return dict(db.execute("SELECT * FROM supplies WHERE id=?", (id,)).fetchone())


@app.post("/api/demo/reset")
def reset_demo(_=owner):
    with database(True) as db:
        reset(db)
    return {"reset": True}


@app.get("/api/orders")
def orders(stage: int | None = Query(None, ge=0, le=4), search: str = "", _=staff):
    with database() as db:
        rows = db.execute("""SELECT * FROM orders WHERE (? IS NULL OR stage=?)
                           AND instr(lower(code || ' ' || customer_name || ' ' || mobile),lower(?))>0
                           ORDER BY id DESC""", (stage, stage, search.strip()))
        return {"orders": [dict(r) for r in rows], "delay_banner": banner(db)}


@app.post("/api/orders", status_code=201)
def create(body: Load, _=staff):
    if not body.consent_ra10173:
        raise HTTPException(422, "RA 10173 consent is required.")
    rate = {"Wash & Fold": 35, "Wash & Press": 55}
    total = Decimal(150) if body.service == "Comforter" else body.weight_kg * rate[body.service]
    with database(True) as db:
        for name, _, _, cost in STOCK:
            if not db.execute("""UPDATE supplies SET quantity=quantity-?
                                 WHERE name=? AND quantity>=?""", (cost, name, cost)).rowcount:
                raise HTTPException(409, f"Not enough {name}. Ask the owner to restock.")
        number = db.execute("SELECT coalesce(max(cast(substr(code,5) AS INTEGER)),1000)+1 FROM orders").fetchone()[0]
        code = f"LOS-{number:04d}"
        start = now()
        db.execute("""INSERT INTO orders(code,customer_name,mobile,service,weight_kg,total_amount,
                      payment_status,consent_ra10173,created_at,ready_estimate) VALUES(?,?,?,?,?,?,?,1,?,?)""",
                   (code, body.customer_name.strip(), body.mobile, body.service, float(body.weight_kg),
                    str(total.quantize(Decimal(".01"), rounding=ROUND_HALF_UP)), body.payment_status,
                    start.isoformat(), (start+timedelta(hours=3)).isoformat()))
        return order(db, code)


@app.patch("/api/orders/{code}/advance")
def advance(code: str, _=staff):
    with database(True) as db:
        row = order(db, code)
        if row["stage"] >= 3:
            raise HTTPException(409, "Only unfinished processing stages can advance. Release ready orders separately.")
        at = now().isoformat() if row["stage"] == 2 else None
        db.execute("UPDATE orders SET stage=stage+1,ready_at=? WHERE code=?", (at,code))
        if at:
            pickup(db, row, at)
        return order(db, code)


@app.patch("/api/orders/{code}/back")
def back(code: str, _=staff):
    with database(True) as db:
        if order(db, code)["stage"] not in (1,2,3):
            raise HTTPException(409, "Cannot undo this stage.")
        db.execute("UPDATE orders SET stage=stage-1,ready_at=NULL WHERE code=?", (code,))
        return order(db, code)


@app.post("/api/orders/{code}/release")
def release(code: str, body: Payment = Payment(), _=staff):
    with database(True) as db:
        row = order(db, code)
        if row["stage"] != 3:
            raise HTTPException(409, "Only ready orders can be released.")
        method = row["payment_status"] if row["payment_status"] != "Unpaid" else body.method
        if not method:
            raise HTTPException(422, "Choose Cash or GCash before release.")
        db.execute("UPDATE orders SET stage=4,payment_status=? WHERE code=?", (method,code))
        return order(db, code)


@app.post("/api/delay")
def delay(body: Delay, _=staff):
    with database(True) as db:
        notice = f"{body.reason.strip()} · +{body.minutes} minutes"
        rows = db.execute("SELECT * FROM orders WHERE stage<3").fetchall()
        at = now().isoformat()
        for row in rows:
            ready = datetime.fromisoformat(row["ready_estimate"]) + timedelta(minutes=body.minutes)
            db.execute("UPDATE orders SET ready_estimate=? WHERE id=?", (ready.isoformat(),row["id"]))
            log_sms(db, row, "delay", f"{row['code']} delayed: {notice}", at)
        db.execute("UPDATE shop_state SET delay_banner=?", (notice,))
        return {"delay_banner": notice, "affected": len(rows)}


@app.delete("/api/delay")
def dismiss(_=staff):
    with database(True) as db:
        db.execute("UPDATE shop_state SET delay_banner=NULL")
    return {"delay_banner": None}


@app.get("/api/customer/orders")
def customer_orders(mobile=customer):
    with database() as db:
        rows = db.execute("SELECT * FROM orders WHERE mobile=? ORDER BY id DESC", (mobile,))
        return {"orders": [dict(r) for r in rows], "delay_banner": banner(db)}


app.mount("/", StaticFiles(directory=Path(__file__).resolve().parents[1] / "frontend", html=True))
