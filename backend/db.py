import os
import sqlite3
from contextlib import contextmanager
from datetime import datetime, timedelta, timezone
from pathlib import Path

from .auth import hash_password

DATABASE = os.getenv("LAUNDRYOS_DB", Path(__file__).with_name("laundry.sqlite3"))
STAGES = ["Received", "Washing", "Folding", "Ready", "Done"]
STOCK = [("Detergent", 32, "doses", 1), ("Fabric Softener", 24, "doses", 1),
         ("QR Labels", 86, "labels", 2)]
SCHEMA = """
CREATE TABLE IF NOT EXISTS users(
 id INTEGER PRIMARY KEY, username TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL,
 role TEXT NOT NULL CHECK(role IN ('owner','staff')), full_name TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS orders(
 id INTEGER PRIMARY KEY, code TEXT UNIQUE NOT NULL, customer_name TEXT NOT NULL,
 mobile TEXT NOT NULL, service TEXT NOT NULL CHECK(service IN ('Wash & Fold','Wash & Press','Comforter')),
 weight_kg REAL NOT NULL CHECK(weight_kg>0), total_amount NUMERIC NOT NULL,
 stage INTEGER NOT NULL DEFAULT 0 CHECK(stage BETWEEN 0 AND 4),
 payment_status TEXT NOT NULL CHECK(payment_status IN ('Unpaid','Cash','GCash')),
 consent_ra10173 BOOLEAN NOT NULL CHECK(consent_ra10173=1),
 created_at TEXT NOT NULL, ready_estimate TEXT NOT NULL, ready_at TEXT);
CREATE INDEX IF NOT EXISTS orders_mobile ON orders(mobile);
CREATE TABLE IF NOT EXISTS supplies(
 id INTEGER PRIMARY KEY, name TEXT UNIQUE NOT NULL, quantity INTEGER NOT NULL CHECK(quantity>=0), unit TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS sms_logs(
 id INTEGER PRIMARY KEY, order_code TEXT NOT NULL, customer_name TEXT NOT NULL,
 type TEXT NOT NULL CHECK(type IN ('pickup','delay')), message TEXT NOT NULL, created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS shop_state(id INTEGER PRIMARY KEY CHECK(id=1), delay_banner TEXT);
"""


def now():
    return datetime.now(timezone.utc).replace(microsecond=0)


@contextmanager
def database(write=False):
    db = sqlite3.connect(DATABASE, timeout=10)
    db.row_factory = sqlite3.Row
    try:
        with db:
            # Serialize code allocation, stock checks and stage transitions.
            db.execute("BEGIN IMMEDIATE" if write else "BEGIN")
            yield db
    finally:
        db.close()


def log_sms(db, order, kind, message, at):
    db.execute("""INSERT INTO sms_logs(order_code,customer_name,type,message,created_at)
                  VALUES(?,?,?,?,?)""", (order["code"], order["customer_name"], kind, message, at))


def pickup(db, order, at):
    due = order["total_amount"] if order["payment_status"] == "Unpaid" else 0
    log_sms(db, order, "pickup", f"{order['code']} is ready for pickup! Balance due: ₱{due:,.2f}.", at)


def reset(db):
    db.execute("DELETE FROM orders")
    db.execute("DELETE FROM supplies")
    db.execute("DELETE FROM sms_logs")
    db.execute("INSERT OR REPLACE INTO shop_state VALUES(1,NULL)")
    db.executemany("INSERT INTO supplies(name,quantity,unit) VALUES(?,?,?)",
                   [row[:3] for row in STOCK])
    start = now()
    for i, name in enumerate(["Maria Santos", "Juan Reyes", "Ana Cruz", "Carlo Garcia"]):
        ready = start + timedelta(minutes=[180, 100, 35, -12][i])
        db.execute("""INSERT INTO orders(code,customer_name,mobile,service,weight_kg,total_amount,
                      stage,payment_status,consent_ra10173,created_at,ready_estimate,ready_at)
                      VALUES(?,?,?,?,?,?,?,?,1,?,?,?)""",
                   (f"LOS-{1001+i}", name, f"0917000000{i}", "Wash & Press" if i == 2 else "Wash & Fold",
                    [5,8,6,7][i], [175,280,330,245][i], i, ["Unpaid","GCash","Unpaid","Cash"][i],
                    (ready - timedelta(hours=3)).isoformat(), ready.isoformat(),
                    ready.isoformat() if i == 3 else None))
    pickup(db, db.execute("SELECT * FROM orders WHERE stage=3").fetchone(), ready.isoformat())


def initialize():
    with database(write=True) as db:
        db.executescript(SCHEMA)
        if not db.in_transaction:
            db.execute("BEGIN IMMEDIATE")
        if not db.execute("SELECT 1 FROM users").fetchone():
            for role in ("owner", "staff"):
                db.execute("INSERT INTO users(username,password_hash,role,full_name) VALUES(?,?,?,?)",
                           (role, hash_password(role+"123"), role, "Shop "+role.title()))
        if not db.execute("SELECT 1 FROM shop_state").fetchone():
            reset(db)
