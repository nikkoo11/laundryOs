"use strict";
const $ = (s) => document.querySelector(s),
  main = $("main"),
  modal = $("dialog");
const paths = {
  Owner: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  User: "M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21v-2a8 6 0 0 1 16 0v2",
  Staff: "M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M2 21v-2a8 6 0 0 1 15 0v2 M17 4q6 4 0 8m2 3q4 1 3 6",
  pin: "M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  date: "M3 5h18v16H3z M7 3v4m10-4v4M3 10h18",
  reset: "M3 4v6h6 M3 10a9 9 0 1 1 2 8",
  cash: "M2 5h20v14H2z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M5 12h.2m13.6 0h.2",
  wallet: "M20 8H5a2 2 0 0 1 0-4h13v4M3 6v12q0 2 2 2h15V8m1 4h-5v4h5z",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 2",
  washer:
    "M5 2h14q2 0 2 2v16q0 2-2 2H5q-2 0-2-2V4q0-2 2-2 M6 6h1m3 0h.1 M17 14a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M7 14q2-2 5 0t5 0",
  box: "M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5",
  sms: "M21 11.5a9 9 0 0 1-13 8.2L3 21l1.3-5A9 9 0 1 1 21 11.5Z M8 10h8m-8 4h5",
  queue: "M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1",
};
function icon(key, size = 20) {
  return (
    '<svg aria-hidden="true" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[key] +
    '"/></svg>'
  );
}
$(".location").innerHTML = icon("pin", 17) + "Tuguegarao City";

// Original spot illustrations for each laundry stage and supply.
function art(i) {
  const bottle = i === 5 ? "#c39af6" : "#53affc";
  const drawings = [
    '<path fill="#fff" d="M21 46Q9 30 29 28Q28 14 45 23Q56 4 67 24Q87 20 80 46Z"/><path fill="#8bc2ff" d="M25 43Q17 22 35 30L46 42M52 42Q60 15 75 33L80 46"/><path fill="#68b1fc" d="M13 41H87L79 79Q78 84 73 84H27Q22 84 21 79Z"/><rect x="9" y="36" width="82" height="10" rx="5" fill="#a6d7ff"/><path stroke="#e4f4ff" stroke-width="5" d="M30 55l3 19m10-19 1 19m13-19-1 19m14-19-3 19"/>',
    '<rect x="20" y="9" width="60" height="76" rx="7" fill="#fafaff"/><path fill="#d5ceff" d="M21 29h58v49q0 6-6 6H27q-6 0-6-6z"/><path d="M28 19h13" stroke-width="5"/><circle cx="69" cy="19" r="4" fill="#a991ff"/><circle cx="56" cy="19" r="2"/><circle cx="50" cy="56" r="22" fill="white"/><circle cx="50" cy="56" r="16" fill="#b7dfff"/><path fill="#9e89f4" d="M34 56q7-6 16 0t16 0a16 16 0 0 1-32 0"/><path stroke="white" d="M41 51l5-5"/>',
    ["#ffa759", "#fff6db", "#ffbd72"]
      .map(
        (c, k) =>
          '<g transform="translate(' +
          (k === 1 ? 5 : 0) +
          " " +
          (63 - k * 19) +
          ')"><rect x="10" width="76" height="20" rx="9" fill="' +
          c +
          '"/><path d="M20 10h57q3 0 3-3M26 1v8" fill="none"/></g>',
      )
      .join("") + '<path d="M21 18l4-6m6 7 4-6"/>',
    '<path fill="#a4e9c2" d="M15 34l36-14 35 14v45l-35 9-36-9z"/><path fill="#64d79d" d="M51 45l35-11v45l-35 9z"/><path fill="#d5ffe6" d="M15 34l36-14 35 14-35 11z"/><path d="M32 39l36-13M34 27l35 13v15l-6 2V42L28 30" fill="white"/><circle cx="73" cy="65" r="18" fill="#16a34a" stroke="white"/><path d="M65 65l6 6 11-13" stroke="white" stroke-width="4" fill="none"/>',
  ];
  const supply =
    i === 6
      ? '<rect x="11" y="28" width="67" height="55" rx="9" fill="#dfe8f5"/><rect x="20" y="15" width="69" height="58" rx="8" fill="white"/><path stroke-width="6" d="M33 27h13v13H33z M61 27h13v13H61z M33 50h13v13H33z M59 50v6h6v7h10m0-13h-2"/>'
      : '<rect x="32" y="5" width="31" height="17" rx="4" fill="' +
        bottle +
        '"/><path fill="' +
        bottle +
        '" d="M30 22h36Q83 31 81 53v30q0 6-6 6H25q-7 0-7-6V51q0-10 12-17z"/><path fill="white" d="M58 31q15 3 13 22H58z"/><circle cx="40" cy="61" r="17" fill="white"/><path fill="' +
        bottle +
        '" d="M40 49q-16 21 0 21t0-21"/>';
  return (
    '<svg class="art" aria-hidden="true" viewBox="0 0 100 96" fill="none" stroke="' +
    ["#286bb4", "#5848a6", "#af5725", "#19835b", "#2263a4", "#8052a5", "#344e71"][i] +
    '" stroke-width="' +
    (i > 3 ? 3 : 2.5) +
    '" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="50" cy="86" rx="39" ry="5" fill="currentColor" stroke="none" opacity=".09"/>' +
    (drawings[i] || supply) +
    "</svg>"
  );
}
const stages = ["Received", "Washing", "Folding", "Ready", "Done"],
  supplies = ["Detergent", "Fabric Softener", "QR Labels"],
  reasons = ["Rain slowing drying", "Brownout", "Machine maintenance", "Busy queue"];
const services = ["Wash & Fold", "Wash & Press", "Comforter"],
  money = (n) => "₱" + n.toLocaleString("en-PH", { maximumFractionDigits: 2 });
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const time = (t, opts = { hour: "numeric", minute: "2-digit" }) =>
  new Date(t).toLocaleString("en-US", { timeZone: "Asia/Manila", ...opts });
const day = (t) => time(t, { month: "short", day: "numeric", year: "numeric" });
const eta = (t) => (day(t) === day(Date.now()) ? "Today" : day(t)) + ", " + time(t);
const price = (kg, s) => (s === 2 ? 150 : Math.round(kg * (s ? 55 : 35) * 100) / 100);
let data,
  filter = 0,
  query = "",
  timer;
function toast(msg) {
  $("#toast").textContent = msg;
  clearTimeout(timer);
  timer = setTimeout(() => ($("#toast").textContent = ""), 3000);
}
function btn(label, action, cls = "") {
  return `<button type="button" class="${cls}" data-act="${action}">${label}</button>`;
}
function heading(action = "") {
  return `<div class="spread heading"><div><h1>${session.role === "User" ? "Customer" : session.role} Dashboard</h1><div class="row date">${icon("date", 16)}${time(Date.now(), { weekday: "long", month: "long", day: "numeric", year: "numeric" })}</div></div>${action}</div>`;
}
function owner() {
  const kpis = [
    ["Cash", "cash", "green"],
    ["GCash", "wallet", "blue"],
    ["Unpaid", "clock", "red"],
    ["Active Loads", "washer", "purple"],
  ];
  return (
    heading(btn(icon("reset", 17) + " Reset Demo", "reset", "reset")) +
    '<div class="grid">' +
    kpis
      .map(
        ([label, sym, color], i) =>
          `<div class="card spread kpi ${color}"><div class="grow"><span>${label}</span><b>${i === 3 ? data.active_loads : money([data.cash_total, data.gcash_total, data.unpaid_total][i])}</b></div><div class="icon">${icon(sym, 26)}</div></div>`,
      )
      .join("") +
    "</div>" +
    `<section class="card block"><h2 class="row"><span style="color:var(--blue)">${icon("queue", 23)}</span>Shop Queue Right Now</h2><div class="grid queue">${stages
      .slice(0, 4)
      .map(
        (s, i) =>
          `<div class="stage" style="--bg:${["#eaf4ff", "#f2efff", "#fff4e6", "#e8f9ef"][i]};--fg:${["#1268bc", "#7042ca", "#b45309", "#118341"][i]}"><div>${s}<strong>${data.queue[s]}</strong></div>${art(i)}</div>`,
      )
      .join("")}</div></section>
<div class="grid split block"><section class="card"><h2 class="row"><span style="color:var(--blue)">${icon("box", 23)}</span>Supplies</h2><div class="list">${supplies.map((s, i) => `<div class="row item supply">${art(i + 4)}<b class="grow">${s}</b><div class="stock"><b>${data.supplies[i].quantity}</b> <small>left</small></div>${btn("+20", "stock:" + i, "soft")}</div>`).join("")}</div></section>
<section class="card"><div class="spread"><h2 class="row"><span style="color:var(--blue)">${icon("sms", 22)}</span>Recent SMS Alerts</h2><small>Simulated</small></div><div class="list log">${data.sms_logs.map((l) => `<div class="row item sms ${l.type === "delay" ? "amber" : "green"}"><div class="icon">${icon(l.type === "delay" ? "clock" : "sms")}</div><div class="grow"><div class="spread"><b>${l.type === "delay" ? "Delay notice" : "Pickup notice"}</b><small>${eta(l.created_at)}</small></div><small>${esc(l.customer_name)}</small><p>${esc(l.message)}</p></div></div>`).join("")}</div></section></div>`
  );
}
// QR version 1-L, byte mode, 19 data and 7 Reed-Solomon check bytes, mask 0.
function qr(code) {
  const bytes = [],
    bits = [];
  function append(n, len) {
    for (let i = len - 1; i >= 0; i--) bits.push((n >> i) & 1);
  }
  append(4, 4);
  append(code.length, 8);
  for (const ch of code) append(ch.charCodeAt(0), 8);
  append(0, 4);
  while (bits.length) bytes.push(bits.splice(0, 8).reduce((v, b) => v * 2 + b, 0));
  for (let i = 0; bytes.length < 19; i++) bytes.push(i % 2 ? 17 : 236);
  function mul(a, b) {
    let out = 0;
    while (b) {
      if (b & 1) out ^= a;
      b >>= 1;
      a <<= 1;
      if (a & 256) a ^= 285;
    }
    return out;
  }
  const ecc = Array(7).fill(0);
  for (const b of bytes) {
    const f = b ^ ecc.shift();
    ecc.push(0);
    [127, 122, 154, 164, 11, 68, 117].forEach((v, i) => (ecc[i] ^= mul(v, f)));
  }
  for (const b of bytes.concat(ecc)) append(b, 8);
  const m = Array.from({ length: 21 }, () => Array(21).fill(null));
  for (let i = 0; i < 21; i++) m[i][6] = m[6][i] = 1 - (i % 2);
  for (const [x, y] of [
    [3, 3],
    [17, 3],
    [3, 17],
  ])
    for (let j = -4; j <= 4; j++)
      for (let i = -4; i <= 4; i++) {
        if (m[y + j] && x + i >= 0 && x + i < 21)
          m[y + j][x + i] = +[0, 1, 3].includes(Math.max(Math.abs(i), Math.abs(j)));
      }
  for (let i = 0; i < 15; i++) {
    const b = (0x77c4 >> i) & 1;
    if (i < 8) m[i < 6 ? i : i + 1][8] = b;
    else m[8][i === 8 ? 7 : 14 - i] = b;
    if (i < 8) m[8][20 - i] = b;
    else m[i + 6][8] = b;
  }
  m[13][8] = 1;
  let up = true,
    d = "";
  for (let x = 20; x > 0; x -= 2) {
    if (x === 6) x--;
    for (let i = 0; i < 21; i++) {
      const y = up ? 20 - i : i;
      for (let j = x; j > x - 2; j--)
        if (m[y][j] === null) m[y][j] = bits.shift() ^ +((y + j) % 2 === 0);
    }
    up = !up;
  }
  m.forEach((r, y) =>
    r.forEach((v, x) => {
      if (v) d += "M" + x + " " + y + "h1v1h-1z";
    }),
  );
  return `<svg class="qr" role="img" aria-label="Claim code ${code}" viewBox="-4 -4 29 29" shape-rendering="crispEdges"><rect x="-4" y="-4" width="29" height="29" fill="white"/><path d="${d}"/></svg>`;
}
function badge(o) {
  return `<span class="badge ${["blue", "purple", "amber", "green", "green"][o.stage]}">${stages[o.stage]}</span>`;
}
function balance(o) {
  return o.pay === "Unpaid"
    ? '<b class="tone red">' + money(o.total) + "</b>"
    : '<b class="tone green">Paid (' + o.pay.toUpperCase() + ")</b>";
}
const findOrder = (code) => data.orders.find((o) => o.code === code);
function user() {
  const orders = data.orders;
  const o = findOrder(session.code) || orders[0];
  if (!o) return heading() + "<p>No orders found for this mobile number.</p>";
  return (
    heading() +
    `<section class="card block"><div class="grid track"><div><div class="spread"><h2>${o.code}</h2>${badge(o)}</div><h3 class="grow">${esc(o.name)}</h3><p class="muted">${o.stage === 4 ? "Released" : o.stage === 3 ? "Ready for pickup · " + eta(o.readyAt || o.ready) : "Estimated ready: " + eta(o.ready)}</p>
<div class="steps">${stages
      .slice(0, 4)
      .map(
        (s, i) =>
          `<div class="${i <= o.stage ? "passed" : ""}"><b>${i <= o.stage ? "✓" : i + 1}</b>${s}</div>`,
      )
      .join(
        "",
      )}</div><div class="spread total">Balance due ${balance(o)}</div></div><div class="center">${qr(o.code)}<small>${o.stage === 4 ? "Order reference" : "Show this QR at pickup"}</small></div></div>
<p class="notice"><b>RA 10173 Data Privacy Notice:</b> Your name and mobile number are stored by the shop for order tracking, pickup and simulated SMS updates. Ask the shop to correct or remove your data.</p></section>
<section class="card block"><h2>My Recent Orders</h2><div class="list">${orders.map((r) => `<div class="row item"><div class="grow"><b>${r.code}</b><div class="muted">${services[r.service]}</div></div>${badge(r)}${btn("View", "view:" + r.code, "soft")}</div>`).join("")}</div></section>`
  );
}
function staff() {
  return (
    heading(btn("+ New Load", "new", "primary")) +
    `<div class="row search"><input type="search" id="query" aria-label="Search loads" placeholder="Search name or order code" value="${esc(query)}">${btn(icon("clock", 17) + " Delay?", "delay", "warn")}</div><div class="row filters">${["Active", ...stages].map((s, i) => btn(s, "filter:" + i, i === filter ? "selected" : "")).join("")}</div><div class="grid split" id="orders"></div>`
  );
}
function cards() {
  const orders = data.orders.filter(
    (o) =>
      (filter ? o.stage === filter - 1 : o.stage < 4) &&
      (o.name + " " + o.code).toLowerCase().includes(query.trim().toLowerCase()),
  );
  $("#orders").innerHTML =
    orders
      .map(
        (
          o,
        ) => `<article class="card order"><div class="spread"><b class="tone blue">${o.code}</b>${badge(o)}</div><div><h3>${esc(o.name)}</h3><div class="muted">${services[o.service]} · ${o.kg} kg · ${money(o.total)}</div></div>
<div class="spread"><div class="muted">${o.stage < 3 ? "Est. ready<br><b>" + eta(o.ready) + "</b>" : o.stage === 3 ? "Ready for pickup" : "Released"}</div><div>${o.pay === "Unpaid" ? "Unpaid · " : ""}${balance(o)}</div></div>
${o.stage < 4 ? btn(["Move to Washing →", "Move to Folding →", "Mark Ready →", o.pay === "Unpaid" ? "Pay & Release" : "Release"][o.stage], "advance:" + o.code, "primary") : ""}<footer><button data-act="back:${o.code}" ${o.stage === 0 || o.stage === 4 ? "disabled" : ""}>← Back</button>${btn("QR", "qr:" + o.code)}</footer></article>`,
      )
      .join("") || '<div class="card muted">No matching loads.</div>';
}
const sessionKey = "laundryos.session";
const normalizeMobile = (value) => value.replace(/[ ()-]/g, "").replace(/^\+?63/, "0");
let loginMode = "shop",
  session = null;
function loginScreen() {
  const shop = loginMode === "shop";
  return `<section class="card login">
<h1 class="brand">${$("header .brand").innerHTML}</h1>
<div class="row location">${icon("pin", 16)}Tuguegarao City</div>
<div class="modes" role="group" aria-label="Login type">
<button data-act="mode:shop" aria-pressed="${shop}">${icon("Staff", 18)}Shop Login</button>
<button data-act="mode:customer" aria-pressed="${!shop}">${icon("User", 18)}Customer Tracking</button>
</div>
<form id="login" class="stack">
${
  shop
    ? `<label>Username<input required name="username" autocomplete="username" autocapitalize="none" placeholder="Enter username"></label>
<label>Password<input required type="password" name="password" autocomplete="current-password" placeholder="Enter password"></label>`
    : `<label>Order Code<input required name="code" autocapitalize="characters" placeholder="LOS-1001"></label>
<label>Mobile Number<input required type="tel" name="mobile" autocomplete="tel" placeholder="09170000000"></label>`
}
<p id="error" role="alert"></p>
<button class="primary">${shop ? "Log in" : "View My Laundry"}</button>
</form>
<div class="accounts"><strong>Demo accounts</strong>
<div><b>Owner</b><code>owner</code><code>owner123</code></div>
<div><b>Staff</b><code>staff</code><code>staff123</code></div>
<div><b>Customer</b><code>LOS-1001</code><code>09170000000</code></div></div>
<p class="notice">Shared demo · Use fictional names and mobile numbers only.</p>
</section>`;
}
const pages = { Owner: "owner.html", Staff: "staff.html", User: "user.html" };
const page = location.pathname.slice(1) || "index.html";

function logout() {
  sessionStorage.removeItem(sessionKey);
  location.replace("/index.html");
}

async function api(path, method = "GET", body) {
  const headers = { "Content-Type": "application/json" };
  if (session) headers.Authorization = "Bearer " + session.token;
  const response = await fetch("/api/" + path, {
    method,
    headers,
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (session && [401, 403].includes(response.status)) return logout();
  const result = await response.json();
  if (!response.ok) {
    const detail = result.detail;
    throw Error(
      Array.isArray(detail) ? detail.map((d) => d.loc.at(-1) + ": " + d.msg).join("; ") : detail,
    );
  }
  return result;
}

async function login(form) {
  const f = Object.fromEntries(new FormData(form));
  const shop = loginMode === "shop";
  const code = f.code?.trim().toUpperCase();
  const result = await api(
    shop ? "auth/login" : "auth/customer",
    "POST",
    shop ? f : { order_code: code, mobile: normalizeMobile(f.mobile) },
  );
  const role = { owner: "Owner", staff: "Staff", customer: "User" }[result.role];
  sessionStorage.setItem(sessionKey, JSON.stringify({ role, code, token: result.token }));
  location.replace("/" + pages[role]);
}

async function refresh() {
  const endpoint = { Owner: "owner/summary", Staff: "orders", User: "customer/orders" }[
    session.role
  ];
  const result = await api(endpoint);
  if (!result) return;
  data = result;
  data.orders = result.orders?.map((r) => ({
    code: r.code,
    name: r.customer_name,
    kg: r.weight_kg,
    service: services.indexOf(r.service),
    total: r.total_amount,
    stage: r.stage,
    pay: r.payment_status,
    ready: r.ready_estimate,
    readyAt: r.ready_at,
  }));
  render();
}
function render() {
  const role = session?.role;
  $("header").hidden = !role;
  main.classList.toggle("signed-out", !role);
  $("#banner").innerHTML =
    role && data.delay_banner
      ? '<div class="spread wrap"><b>' +
        esc(data.delay_banner) +
        "</b>" +
        (role === "Staff" ? btn("Dismiss", "dismiss", "warn") : "") +
        "</div>"
      : "";
  if (!role) {
    main.innerHTML = loginScreen();
    return;
  }
  main.innerHTML = role === "Owner" ? owner() : role === "User" ? user() : staff();
  if (role === "Staff") cards();
}
async function change(path, method, msg, body) {
  const result = await api(path, method, body);
  modal.close();
  await refresh();
  toast(msg);
  return result;
}

async function run(button, action) {
  if (button) button.disabled = true;
  try {
    await action();
  } catch (error) {
    const field = modal.open ? $(".dialog-error") : $("#error");
    if (field) field.textContent = error.message;
    else toast(error.message);
  } finally {
    if (button) button.disabled = false;
  }
}
function openDialog(title, body, submit, action) {
  modal.classList.remove("claim-stub");
  modal.innerHTML = `<form class="stack"><div class="spread"><h2 id="title">${title}</h2><button type="button" aria-label="Close" data-act="close" class="close">×</button></div>${body}<p class="dialog-error" role="alert"></p><button class="primary">${submit}</button></form>`;
  modal.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.target));
    run(e.submitter, () => action(fields));
  };
  modal.showModal();
}
function stub(o) {
  openDialog(
    "QR Claim Stub",
    `<div class="center"><b>LaundryOS · Tuguegarao City</b><h2>${o.code}</h2><p class="grow">${esc(o.name)}</p>${qr(o.code)}<p>${services[o.service]} · ${o.kg} kg</p><p>${o.stage < 3 ? "Est. ready: " + eta(o.ready) : stages[o.stage]}</p></div><div class="spread total">Balance due ${balance(o)}</div><button type="button" data-act="print">Print</button>`,
    "Close",
    () => modal.close(),
  );
  modal.classList.add("claim-stub");
}
function newLoad() {
  openDialog(
    "New Load",
    `<label>Customer Name<input required name="name" maxlength="70" autocomplete="name" pattern=".*\\S.*"></label>
<label>Mobile Number<input type="tel" name="mobile" required placeholder="09XX XXX XXXX" autocomplete="tel" maxlength="20"></label>
<label>Weight (kg)<input id="kg" type="number" min="0.01" step="0.01" required value="5" name="kg"></label>
<label>Service<select name="service" id="service"><option value="0">Wash & Fold · ₱35/kg</option><option value="1">Wash & Press · ₱55/kg</option><option value="2">Comforter · ₱150 flat</option></select></label>
<label>Payment status<select name="pay"><option>Unpaid</option><option>Cash</option><option>GCash</option></select></label>
<div class="spread total">Total Amount <output id="amount">₱175</output></div>
<label class="row consent"><input type="checkbox" name="consent" required>I consent to the shop storing my name and mobile number for tracking, pickup and simulated SMS under RA 10173. Ask the shop to correct or remove your data.</label>`,
    "Save Load",
    async (f) => {
      const mobile = normalizeMobile(f.mobile);
      if (!/^09\d{9}$/.test(mobile)) {
        const el = modal.querySelector("[name=mobile]");
        el.setCustomValidity("Enter a Philippine mobile number, e.g. 09171234567.");
        el.reportValidity();
        return;
      }
      const created = await change("orders", "POST", "Load saved", {
        customer_name: f.name.trim(),
        mobile,
        weight_kg: f.kg,
        service: services[+f.service],
        payment_status: f.pay,
        consent_ra10173: f.consent === "on",
      });
      stub(findOrder(created.code));
    },
  );
  modal.querySelector("form").oninput = (e) => {
    e.target.setCustomValidity?.("");
    $("#amount").textContent = money(price(Math.max(0, +$("#kg").value), +$("#service").value));
  };
}
function delay() {
  const active = data.orders.filter((o) => o.stage < 3);
  if (!active.length) return toast("No active loads to delay");
  openDialog(
    "Notify a delay",
    `<label>Reason<select name="reason">${reasons.map((s) => "<option>" + s + "</option>").join("")}</select></label><label>Extra time<select name="minutes"><option value="30">+30m</option><option value="60">+1h</option><option value="120">+2h</option></select></label><p class="muted">Update ready times and log a simulated SMS for all ${active.length} processing loads. Ready and Done orders will not change.</p>`,
    "Apply Delay",
    (f) => {
      return change("delay", "POST", "Delay notices logged", {
        reason: f.reason,
        minutes: +f.minutes,
      });
    },
  );
}
function advance(o) {
  const path = "orders/" + o.code + "/";
  if (o.stage < 3)
    return change(
      path + "advance",
      "PATCH",
      o.stage === 2 ? "Ready · Pickup SMS logged" : o.code + " · " + stages[o.stage + 1],
    );
  if (o.pay !== "Unpaid")
    return openDialog(
      "Release load?",
      `<p>${o.code} · ${esc(o.name)} · Paid by ${o.pay}</p>`,
      "Release",
      () => change(path + "release", "POST", "Load released"),
    );
  if (o.stage === 3 && o.pay === "Unpaid")
    return openDialog(
      "Pay & Release",
      `<p>${o.code} · ${esc(o.name)}</p><div class="spread total">Collect ${money(o.total)}</div><label>Payment method<select name="method" required><option value="">Choose payment</option><option>Cash</option><option>GCash</option></select></label>`,
      "Record Payment & Release",
      (f) => change(path + "release", "POST", "Payment recorded · Load released", f),
    );
}
document.addEventListener("click", (e) => {
  const target = e.target.closest("[data-act]");
  if (!target) return;
  const [act, arg] = target.dataset.act.split(":");
  if (!session) {
    if (act === "mode" && loginMode !== arg) {
      loginMode = arg;
      render();
    }
    return;
  }
  if (act === "logout") return logout();
  if (act === "close") return modal.close();
  if (act === "print") return window.print();
  run(target, () => {
    switch (act) {
      case "back":
        return change("orders/" + arg + "/back", "PATCH", arg + " · Stage undone");
      case "stock":
        return change(
          "supplies/" + data.supplies[arg].id + "/restock",
          "POST",
          supplies[arg] + " +20",
        );
      case "reset":
        return openDialog(
          "Reset Demo?",
          "<p>Replace all shop orders, supplies and SMS alerts with sample data?</p>",
          "Reset Demo",
          () => change("demo/reset", "POST", "Demo restored"),
        );
      case "dismiss":
        return change("delay", "DELETE", "Banner dismissed");
      case "new":
        newLoad();
        break;
      case "delay":
        delay();
        break;
      case "filter":
        filter = +arg;
        render();
        break;
      case "advance":
        return advance(findOrder(arg));
      case "qr":
        return stub(findOrder(arg));
      case "view":
        session.code = arg;
        render();
        window.scrollTo(0, 0);
        break;
    }
  });
});
main.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!session) run(e.submitter, () => login(e.target));
});
main.addEventListener("input", (e) => {
  if (!session) {
    $("#error").textContent = "";
    return;
  }
  if (session.role === "Staff" && e.target.id === "query") {
    query = e.target.value;
    cards();
  }
});
try {
  session = JSON.parse(sessionStorage.getItem(sessionKey));
} catch {}
if (!session?.token || !Object.hasOwn(pages, session.role)) {
  session = null;
  if (page !== "index.html") logout();
  else render();
} else if (page !== pages[session.role]) {
  location.replace("/" + pages[session.role]);
} else {
  $("header").hidden = false;
  run(null, refresh);
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) location.reload();
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !modal.open) run(null, refresh);
  });
}
