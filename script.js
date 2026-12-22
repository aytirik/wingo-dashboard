"use strict";
/* ---------- departments and their figures ----------
   unit: n number, $ money, % percent. good: 1 higher is better, -1 lower is better, 0 neutral. calc: worked out, not typed. */
const K = (key, label, unit = "n", good = 1, calc) => ({ key, label, unit, good, calc });
const ratio = (a, b) => k => k[a] != null && k[b] ? k[a] / k[b] * 100 : null;
const minus = (a, b) => k => k[a] != null && k[b] != null ? k[a] - k[b] : null;
const DEPTS = [
  { id: "finance", name: "Finance", short: "FINANCE", main: "net", kpis: [
    K("depTx", "Deposit transactions"), K("depVol", "Deposit volume", "$"), K("wdTx", "Withdrawal transactions", "n", 0), K("wdVol", "Withdrawal volume", "$", -1),
    K("net", "Net deposit", "$", 1, minus("depVol", "wdVol")), K("within1h", "Withdrawals within 1 hour", "%"), K("blocked", "Blocked deposits", "n", -1), K("resolved", "Blocked deposits resolved", "%"), K("rial", "Rial gateway volume", "$")],
    table: { title: "Performance by gateway", cols: ["Gateway", "Deposits", "Deposit volume", "Withdrawals", "Withdrawal volume"] } },
  { id: "ops", name: "OPS & Account Management", short: "ACCOUNTS", main: "net", kpis: [
    K("assigned", "Assigned clients", "n", 0), K("reached", "Reached clients"), K("reach", "Reach rate", "%", 1, ratio("reached", "assigned")), K("ftd", "FTD clients"), K("ftdAmt", "FTD amount", "$"),
    K("dep", "Total deposits", "$"), K("wd", "Total withdrawals", "$", -1), K("net", "Net deposit", "$", 1, minus("dep", "wd")), K("within15", "Withdrawals within 15 min", "%")],
    table: { title: "Account managers", cols: ["Account manager", "Reach rate", "FTD clients", "Total deposit", "Net deposit"] } },
  { id: "ib", name: "IB & Partnership", short: "PARTNERS", main: "net", kpis: [
    K("total", "Total IBs"), K("active", "Active IBs"), K("apps", "IB applications"), K("activated", "Activated IBs"), K("rate", "Activation rate", "%", 1, ratio("activated", "apps")),
    K("dep", "Total deposit", "$"), K("net", "Net deposit", "$"), K("lots", "Traded lots"), K("ftd", "Partner FTDs")],
    table: { title: "Top partners", cols: ["Partner", "Total deposit", "Net deposit"] } },
  { id: "product", name: "Product & Development", short: "PRODUCT", main: "initiatives", kpis: [
    K("initiatives", "Initiatives delivered"), K("tracked", "Items tracked", "n", 0), K("delivered", "Items delivered"), K("rate", "Completion rate", "%", 1, ratio("delivered", "tracked")),
    K("progress", "Items in progress", "n", 0), K("review", "Items in review", "n", -1), K("blocked", "Delayed or blocked items", "n", -1), K("critical", "Open critical bugs", "n", -1)],
    table: { title: "Initiatives", cols: ["Initiative", "Status", "Outcome"] } },
  { id: "support", name: "Customer Support", short: "SUPPORT", main: "chats", kpis: [
    K("chats", "Total chats", "n", 0), K("missed", "Missed chats", "n", -1), K("missRate", "Missed chat rate", "%", -1, ratio("missed", "chats")), K("csat", "Satisfaction rate", "%"),
    K("tickets", "Tickets received", "n", 0), K("closed", "Tickets closed"), K("tagged", "Tag coverage", "%"), K("accuracy", "Answer accuracy", "%")],
    table: { title: "Most common topics", cols: ["Topic", "Cases"] } },
  { id: "marketing", name: "Marketing", short: "MARKETING", main: "users", kpis: [
    K("users", "New users"), K("verified", "Verified users"), K("ftd", "FTDs"), K("ftdAmt", "FTD amount", "$"), K("impressions", "Ad impressions"), K("leads", "Leads"), K("spend", "Ad spend", "$", 0)],
    table: { title: "Campaigns", cols: ["Campaign", "Goal", "Result"] } },
  { id: "pr", name: "PR", short: "PR", main: null, kpis: [], table: { title: "Activities", cols: ["Activity", "Status", "Result"] } },
  { id: "academy", name: "Mind & Academy", short: "ACADEMY", main: "courses", kpis: [
    K("courses", "Courses in development"), K("published", "Courses published"), K("training", "Staff training programs"), K("research", "Research projects completed"), K("partners", "Educational partners identified")],
    table: { title: "Projects", cols: ["Project", "Status", "Progress"] } }
];
const DEPT = Object.fromEntries(DEPTS.map(d => [d.id, d]));
const DEFAULT_REQUIRED = ["finance", "ops", "ib", "product", "support"];
const STATUS = { none: "Not started", draft: "Draft", submitted: "Waiting for review", returned: "Sent back", approved: "Approved" };

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clean = a => (a || []).map(s => String(s).trim()).filter(Boolean);
const monthName = m => new Date(m + "-15T12:00").toLocaleDateString("en-US", { month: "long", year: "numeric" });
const monthShort = m => new Date(m + "-15T12:00").toLocaleDateString("en-US", { month: "short" });
const shift = (m, n) => { const [y, a] = m.split("-").map(Number), d = new Date(y, a - 1 + n, 15); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; };
const thisMonth = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; };
const when = iso => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
function fmtV(k, v, exact) {
  if (v == null) return "No data";
  if (k.unit === "%") return (+v.toFixed(Math.abs(v) < 1 ? 2 : 1)) + "%";
  const a = Math.abs(v), s = v < 0 ? "-" : "", c = k.unit === "$" ? "$" : "";
  if (!exact && a >= 1e6) return s + c + (a / 1e6).toFixed(2) + "M";
  if (!exact && k.unit === "$" && a >= 1e4) return s + c + (a / 1e3).toFixed(1) + "K";
  return s + c + a.toLocaleString("en-US", { maximumFractionDigits: 2 });
}
function parseNum(s) {
  s = String(s).replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[٬,$%\s]/g, "").replace("٫", ".");
  return s === "" ? null : /^-?\d*\.?\d+$/.test(s) ? Number(s) : NaN;
}

/* ---------- brand drawings ---------- */
const LOGO = `<svg viewBox="0 0 92 56" aria-hidden="true"><path fill="#0e8562" d="M0 4h20l12 48H14z"/><path fill="#01b990" d="M14 52 30 4h16L32 52z"/><path fill="#0e8562" d="M30 4h16l12 48H42z"/><path fill="#01b990" d="M42 52 54 18h16L58 52z"/><path fill="#3fe0a8" d="M62 18 92 2 74 38z"/></svg><div><b>WINGO</b><span>GROUP</span></div>`;
function containers(names) {
  const box = (x, y, n, i) => {
    const ribs = Array.from({ length: 15 }, (_, j) => { const a = (j + 1) / 16; return `<path d="M${90 + 330 * a} ${2 + 50 * a}V${122 + 50 * a - 14 * a}" stroke="#000" stroke-opacity=".5" stroke-width="3"/>`; }).join("");
    return `<g transform="translate(${x} ${y})"><path d="M90 0 420 50V160L90 124z" fill="url(#cf)"/>${ribs}<path d="M90 0 30 56V166L90 124z" fill="url(#cs)"/><path d="M90 0 420 50" stroke="#fff" stroke-opacity=".35"/><path d="M90 0V124" stroke="#00ffc7" stroke-opacity=".55" stroke-width="2"/><text transform="matrix(.98 .148 0 1 255 102)" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="600" font-size="40" fill="#e9efed">${esc(n)}</text></g>`;
  };
  const pos = [[30, 8], [0, 128], [52, 248]];
  return `<svg viewBox="0 0 480 440"><defs><linearGradient id="cf" x1="0" x2="1" y2=".4"><stop stop-color="#30393a"/><stop offset="1" stop-color="#0d1111"/></linearGradient><linearGradient id="cs" y2="1" x2=".2"><stop stop-color="#0bdc9f"/><stop offset="1" stop-color="#06402f"/></linearGradient></defs>${names.map((n, i) => [n, i]).reverse().map(([n, i]) => box(...pos[i], n, i)).join("")}</svg>`;
}

/* ---------- storage ---------- */
const KEY = "wingo.reports.v1";
let S = { users: {}, session: null, reports: {}, reviews: {}, required: {}, archives: {} };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* first visit */ }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); return true; }
  catch (e) { toast("This browser could not save. Free some space or leave private mode."); return false; }
}
const rid = (m, d) => m + "/" + d;
const rep = (m, d) => S.reports[rid(m, d)];
const rev = (m, d) => S.reviews[rid(m, d)];
const status = (m, d) => rep(m, d)?.status || "none";
const required = m => S.required[m] || DEFAULT_REQUIRED;
const shown = m => DEPTS.map(d => d.id).filter(d => required(m).includes(d) || status(m, d) !== "none");
const hasData = m => DEPTS.some(d => !["none", "draft"].includes(status(m, d.id)));
function kv(dept, r, key) { if (!r) return null; const k = DEPT[dept].kpis.find(k => k.key === key); const v = k.calc ? k.calc(r.kpis || {}) : r.kpis?.[key]; return v ?? null; }
function headline(dept, r) { const D = DEPT[dept]; return D.kpis.find(k => k.key === D.main && kv(dept, r, k.key) != null) || D.kpis.find(k => kv(dept, r, k.key) != null); }
function delta(dept, key, m, r = rep(m, dept)) {
  const k = DEPT[dept].kpis.find(k => k.key === key), a = kv(dept, r, key), b = kv(dept, rep(shift(m, -1), dept), key);
  if (a == null || b == null) return null;
  const diff = k.unit === "%" ? a - b : b ? (a - b) / Math.abs(b) * 100 : null;
  if (diff == null) return null;
  const n = Math.abs(diff) < 1 ? +Math.abs(diff).toFixed(2) : +Math.abs(diff).toFixed(1);
  const cls = !k.good || !n ? "flat" : (diff > 0) === (k.good > 0) ? "up" : "down";
  return { diff, cls, text: n ? `${diff > 0 ? "Up" : "Down"} ${n}${k.unit === "%" ? " pts" : "%"} from ${monthShort(shift(m, -1))}` : `Same as ${monthShort(shift(m, -1))}` };
}
let toastT; function toast(t) { const el = $("#toast"); if (!el) return; el.textContent = t; el.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 3200); }

/* ---------- sign-in pages ---------- */
function authPage() {
  const form = $("form"), dept = form.elements.dept, err = $(".err", form);
  dept.innerHTML = DEPTS.map(d => `<option value="${d.id}">${esc(d.name)}</option>`).join("");
  $("[data-stack]").innerHTML = containers(["FINANCE", "SUPPORT", "PARTNERS"]);
  const sync = () => $("[data-dept-field]").hidden = form.elements.role.value !== "dept";
  form.addEventListener("change", sync); sync();
  if (form.id === "login") form.elements.email.addEventListener("change", e => {
    const u = S.users[e.target.value.trim().toLowerCase()];
    if (u) { form.elements.role.value = u.role; if (u.dept) dept.value = u.dept; sync(); }
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const bad = $$("input[required]", form).filter(i => { const no = !i.value.trim() || !i.checkValidity(); i.setAttribute("aria-invalid", no); return no; });
    err.hidden = !bad.length;
    if (bad.length) { err.textContent = bad[0].name === "email" && bad[0].value ? "Enter a full email address, such as name@company.com." : `Enter your ${bad[0].name}.`; bad[0].focus(); return; }
    const email = form.elements.email.value.trim().toLowerCase(), role = form.elements.role.value;
    const local = email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, c => c.toUpperCase());
    S.users[email] = { name: form.elements.name?.value?.trim() || S.users[email]?.name || local, role, dept: role === "dept" ? dept.value : null };
    S.session = email;
    if (save()) location.href = "dashboard.html"; else { err.hidden = false; err.textContent = "This browser could not save your sign-in. Leave private mode and try again."; }
  });
}

/* ---------- dashboard ---------- */
let me, month, view, trendDept, reviewDept;
const isMgr = () => me.role === "manager";
function start() {
  me = S.users[S.session];
  if (!me) { location.replace("index.html"); return; }
  if (window.WINGO_SEED && !S.seeded) {
    WINGO_SEED.forEach(({ month, dept, ...r }) => S.reports[rid(month, dept)] ??= { ...r, status: "submitted", by: "Drive import" });
    S.seeded = true; save();
  }
  const keys = Object.keys(S.reports).map(k => k.split("/")[0]).sort();
  const months = []; for (let m = thisMonth(); m >= (keys[0] || shift(thisMonth(), -5)); m = shift(m, -1)) months.push(m);
  month = isMgr() ? months.find(hasData) || months[0] : months[0];
  trendDept = me.dept || "finance";
  $("#month").innerHTML = months.map(m => `<option value="${m}">${monthName(m)}</option>`).join("");
  $("#month").value = month;
  $("#month").onchange = e => { month = e.target.value; render(); };
  $("#me").innerHTML = `<i>${esc(me.name[0])}</i><div><b dir="auto">${esc(me.name)}</b><span>${isMgr() ? "Management" : esc(DEPT[me.dept].name)}</span></div><button class="btn small">Log out</button>`;
  $("#me button").onclick = () => { S.session = null; save(); location.href = "index.html"; };
  window.addEventListener("hashchange", render);
  window.addEventListener("storage", e => { if (e.key === KEY && e.newValue) { S = JSON.parse(e.newValue); if (!$("#view form")) render(); } });
  render();
}
function render() {
  const pages = isMgr() ? { overview: "Overview", review: "Review and score", archive: "Archive" } : { overview: "Overview", report: "My report", archive: "Archive" };
  view = location.hash.slice(1); if (!pages[view]) view = isMgr() ? "overview" : "report";
  const waiting = shown(month).filter(d => status(month, d) === "submitted").length;
  $("#nav").innerHTML = Object.entries(pages).map(([k, v]) => `<a href="#${k}" ${k === view ? 'aria-current="page"' : ""}>${v}${k === "review" && waiting ? `<em title="Waiting for review">${waiting}</em>` : ""}</a>`).join("");
  $("#title").textContent = pages[view];
  ({ overview, review, report, archive })[view]();
}

/* overview */
function overview() {
  const req = shown(month), ok = req.filter(d => status(month, d) === "approved").length;
  const fig = (d, key, label) => { const k = DEPT[d].kpis.find(k => k.key === key), v = kv(d, rep(month, d), key), x = delta(d, key, month); return `<div><small class="${x ? x.cls : ""}">${x ? x.text : v == null ? "Not reported yet" : "No earlier figure"}</small><dt>${label}</dt><dd>${v == null ? "–" : fmtV(k, v)}</dd></div>`; };
  const V = $("#view");
  V.innerHTML = `
  <dl class="band">${fig("finance", "net", "Net deposit")}${fig("ops", "ftd", "FTD clients")}${fig("ib", "active", "Active IBs")}${fig("support", "chats", "Support chats")}
    <div><small>${S.archives[month] ? "Month finalized" : ok === req.length ? "Ready to finalize" : `${req.length - ok} still open`}</small><dt>Reports approved</dt><dd>${ok}/${req.length}</dd></div></dl>
  <div class="cols">
    <section class="panel"><h2>Deposits and withdrawals</h2><p>Volume reported by Finance</p>${bars()}</section>
    <section class="panel"><h2>Reports for ${monthName(month)}</h2><p>Status and quality score</p>
      <ul class="pipe">${req.map(d => { const st = status(month, d), s = st === "approved" ? rev(month, d)?.score : null; return `<li><b>${esc(DEPT[d].name)}</b><span class="st ${st}">${STATUS[st]}</span><span class="score num">${s ? s + "/10" : ""}</span></li>`; }).join("")}</ul></section>
  </div>
  <section class="panel"><h2>Department trends</h2><p>The six months up to ${monthName(month)}</p>
    <div class="tabs">${DEPTS.map(d => `<button data-d="${d.id}" aria-pressed="${d.id === trendDept}">${esc(d.name)}</button>`).join("")}</div>
    <div id="trends"></div></section>`;
  trends();
  $$(".tabs button", V).forEach(b => b.onclick = () => { trendDept = b.dataset.d; $$(".tabs button", V).forEach(x => x.setAttribute("aria-pressed", x === b)); trends(); });
}
function bars() {
  const ms = Array.from({ length: 6 }, (_, i) => shift(month, i - 5)).filter(m => kv("finance", rep(m, "finance"), "depVol") != null || kv("finance", rep(m, "finance"), "wdVol") != null);
  if (!ms.length) return `<div class="empty">Finance has not reported in these months.</div>`;
  const D = DEPT.finance.kpis, dk = D.find(k => k.key === "depVol"), wk = D.find(k => k.key === "wdVol");
  const val = (m, k) => kv("finance", rep(m, "finance"), k.key), max = Math.max(...ms.flatMap(m => [val(m, dk) || 0, val(m, wk) || 0]));
  const bar = (m, k, c) => { const v = val(m, k); return `<div class="bar ${c}" title="${k.label}, ${monthName(m)}: ${fmtV(k, v, true)}">${v == null ? "" : `<span class="num">${v >= 1e6 ? fmtV(k, v) : "$" + Math.round(v / 1e3) + "K"}</span><i style="height:${v / max * 88}%"></i>`}</div>`; };
  return `<div class="legend"><span><i></i>Deposits</span><span class="b"><i></i>Withdrawals</span></div><div class="bars">${ms.map(m => `<div class="${m === month ? "on" : ""}"><div class="plot">${bar(m, dk, "")}${bar(m, wk, "b")}</div><p>${monthShort(m)}</p></div>`).join("")}</div>`;
}
function trends() {
  const ms = Array.from({ length: 6 }, (_, i) => shift(month, i - 5)), D = DEPT[trendDept];
  const cards = D.kpis.map(k => {
    const vs = ms.map(m => kv(D.id, rep(m, D.id), k.key)); if (vs.every(v => v == null)) return "";
    const max = Math.max(...vs.map(v => Math.abs(v || 0))) || 1, d = delta(D.id, k.key, month), v = vs[5];
    return `<div class="trend"><h3>${esc(k.label)}</h3><div class="v num">${v == null ? "–" : fmtV(k, v)}</div><small class="${d ? d.cls : "flat"}">${d ? d.text : v == null ? "Not reported this month" : "No earlier figure"}</small>
      <div class="spark">${vs.map((x, i) => x == null ? `<i class="gap" title="${monthName(ms[i])}: no data"></i>` : `<i class="${i === 5 ? "on" : ""}" style="height:${Math.abs(x) / max * 100}%" title="${monthName(ms[i])}: ${fmtV(k, x, true)}"></i>`).join("")}</div></div>`;
  }).join("");
  const el = $("#trends"); el.className = "trends" + (cards ? "" : " empty"); el.innerHTML = cards || `${esc(D.name)} has no figures in these months.`;
}

/* shared report form */
const blank = () => ({ kpis: {}, extra: [], summary: "", achievements: [], challenge: "", opportunity: "", support: "", risks: [], priorities: [], table: [], status: "draft" });
function formHTML(dept, r, locked) {
  const D = DEPT[dept], pr = rep(shift(month, -1), dept), dis = locked ? "disabled" : "";
  const kpi = k => {
    const v = kv(dept, r, k.key), p = kv(dept, pr, k.key);
    return `<label class="f">${esc(k.label)}${k.unit === "n" ? "" : ` (${k.unit})`}<input class="num" data-k="${k.key}" inputmode="decimal" ${k.calc ? 'disabled placeholder="Worked out for you"' : dis} value="${v == null ? "" : +v.toFixed(2) === v || k.calc ? (+v.toFixed(2)).toLocaleString("en-US") : v}"><small>${p == null ? "" : `${monthShort(shift(month, -1))}: ${fmtV(k, p, true)}`}</small></label>`;
  };
  const area = (key, label, rows = 3) => `<label class="f">${label}<textarea data-t="${key}" rows="${rows}" dir="auto" ${dis}>${esc(Array.isArray(r[key]) ? r[key].join("\n") : r[key] || "")}</textarea></label>`;
  const rows = (key, cols, tpl, add) => `<div class="scroll" style="--mw:${cols.length * 130}px"><div class="rows" data-rows="${key}" data-tpl="${tpl}">${rowsHTML(key, cols, tpl, r[key] || [], locked)}</div></div>${locked ? "" : `<div><button type="button" class="btn small" data-add="${key}">${add}</button></div>`}`;
  return `<form class="form" novalidate>
    <section class="panel"><h2>Summary</h2>${area("summary", "What happened this month, in two or three sentences")}</section>
    <section class="panel"><h2>Figures</h2>${D.kpis.length ? `<div class="kpis">${D.kpis.map(kpi).join("")}</div>` : ""}
      ${rows("extra", ["Other figure", "Value"], "2fr 1fr", "Add another figure")}</section>
    <section class="panel"><h2>Results and plans</h2><div class="two">${area("achievements", "Achievements, one per line", 5)}${area("priorities", "Priorities for next month, one per line", 5)}${area("challenge", "Main challenge")}${area("opportunity", "Main opportunity")}</div>${area("support", "Support needed from management", 2)}</section>
    <section class="panel"><h2>Risks</h2>${rows("risks", ["Risk", "Impact", "Priority"], "2fr 2fr 120px", "Add a risk")}</section>
    <section class="panel"><h2>${esc(D.table.title)}</h2>${rows("table", D.table.cols, `1.4fr repeat(${D.table.cols.length - 1},1fr)`, "Add a row")}</section>
  </form>`;
}
function rowsHTML(key, cols, tpl, data, locked) {
  const g = `style="grid-template-columns:${tpl}${locked ? "" : " 36px"}"`;
  if (!data.length) return key === "extra" ? "" : `<p class="fine">${locked ? "Nothing added." : "Nothing added yet."}</p>`;
  return `<div class="row rowhead" ${g} aria-hidden="true">${cols.map(c => `<span>${esc(c)}</span>`).join("")}</div>` + data.map((q, i) => `<div class="row" ${g}>${cols.map((c, j) => key === "risks" && j === 2
    ? `<select data-c="${i},${j}" aria-label="${c}" ${locked ? "disabled" : ""}>${["High", "Medium", "Low"].map(o => `<option ${q[j] === o ? "selected" : ""}>${o}</option>`).join("")}</select>`
    : `<input data-c="${i},${j}" aria-label="${esc(c)}, row ${i + 1}" dir="auto" value="${esc(q[j] ?? "")}" ${locked ? "disabled" : ""}>`).join("")}${locked ? "" : `<button type="button" class="x" data-del="${i}" aria-label="Remove row ${i + 1}">×</button>`}</div>`).join("");
}
function bindForm(el, dept, r, changed) {
  const cols = { extra: ["Other figure", "Value"], risks: ["Risk", "Impact", "Priority"], table: DEPT[dept].table.cols };
  const redraw = box => box.innerHTML = rowsHTML(box.dataset.rows, cols[box.dataset.rows], box.dataset.tpl, r[box.dataset.rows], false);
  el.addEventListener("submit", e => e.preventDefault());
  el.addEventListener("input", e => {
    const t = e.target, d = t.dataset;
    if (d.k) {
      const v = parseNum(t.value); t.setAttribute("aria-invalid", Number.isNaN(v)); r.kpis[d.k] = Number.isNaN(v) ? null : v;
      DEPT[dept].kpis.filter(k => k.calc).forEach(k => { const c = kv(dept, r, k.key); $(`[data-k="${k.key}"]`, el).value = c == null ? "" : (+c.toFixed(2)).toLocaleString("en-US"); });
    } else if (d.t) r[d.t] = ["achievements", "priorities"].includes(d.t) ? t.value.split("\n") : t.value;
    else if (d.c) { const [i, j] = d.c.split(",").map(Number); r[t.closest("[data-rows]").dataset.rows][i][j] = t.value; }
    changed();
  });
  el.addEventListener("change", e => { const t = e.target; if (t.dataset.k) { const v = parseNum(t.value); if (v != null && !Number.isNaN(v)) t.value = v.toLocaleString("en-US", { maximumFractionDigits: 4 }); } });
  el.addEventListener("click", e => {
    const a = e.target.closest("[data-add]"), x = e.target.closest("[data-del]");
    if (a) { const key = a.dataset.add; (r[key] ||= []).push(cols[key].map((_, j) => key === "risks" && j === 2 ? "High" : "")); const box = $(`[data-rows="${key}"]`, el); redraw(box); $(".row:last-child input", box).focus(); changed(); }
    if (x) { const box = x.closest("[data-rows]"); r[box.dataset.rows].splice(+x.dataset.del, 1); redraw(box); changed(); }
  });
}
function checks(dept, r) {
  const out = [], D = DEPT[dept], typed = D.kpis.filter(k => !k.calc), miss = typed.filter(k => r.kpis?.[k.key] == null);
  if (!(r.summary || "").trim()) out.push([1, "The summary is empty", "need"]);
  if (typed.length && miss.length === typed.length && !(r.extra || []).some(e => e[0])) out.push([1, "No figures filled in", "need"]);
  else if (miss.length) out.push([1, `${miss.length} of ${typed.length} figures missing: ${miss.map(k => k.label).join(", ")}`]);
  else if (typed.length) out.push([0, "All figures filled in"]);
  D.kpis.forEach(k => { const d = delta(dept, k.key, month, r); if (d && k.unit !== "%" && Math.abs(d.diff) >= 40) out.push([1, `${k.label}: ${d.text.toLowerCase().replace(/from (\w)/, (_, c) => "from " + c.toUpperCase())}. Check the number.`]); });
  if (r.kpis?.missed > r.kpis?.chats || r.kpis?.reached > r.kpis?.assigned || r.kpis?.delivered > r.kpis?.tracked || r.kpis?.activated > r.kpis?.apps || r.kpis?.closed > r.kpis?.tickets) out.push([1, "A part is larger than its total"]);
  [["achievements", "Achievements"], ["priorities", "Priorities for next month"]].forEach(([k, l]) => out.push(clean(r[k]).length ? [0, l + " listed"] : [1, l + " missing"]));
  if (!(r.challenge || "").trim()) out.push([1, "Main challenge missing"]);
  return out;
}
const checkHTML = c => c.map(([w, t]) => `<li class="${w ? "warn" : ""}">${esc(t)}</li>`).join("");

/* department: my report */
function report() {
  const dept = me.dept, id = rid(month, dept), st = status(month, dept), locked = st === "approved" || st === "submitted";
  const r = structuredClone({ ...blank(), ...(rep(month, dept) || {}) }), v = rev(month, dept), V = $("#view");
  const banner = st === "returned" ? `<div class="note" role="status"><b>Management sent this back.</b> <span dir="auto">${esc(v?.note)}</span></div>`
    : st === "approved" ? `<div class="note ok"><b>Approved with a score of ${v.score}/10.</b> <span dir="auto">${esc(v.note)}</span></div>` : "";
  V.innerHTML = `${banner}<div class="formwrap"><div>${formHTML(dept, r, locked)}</div><aside class="rail"><section class="panel"><h2>${esc(DEPT[dept].name)}, ${monthName(month)}</h2><span class="st ${st}">${STATUS[st]}</span><ul class="checks"></ul>
    ${st === "submitted" ? `<p class="fine">Management is checking this report. Take it back if you need to change something.</p><button class="btn" id="undo">Take back and edit</button>` : locked ? "" : `<p class="fine" id="saved">${r.at ? "Draft saved " + when(r.at) : "Your draft is saved as you type."}</p><button class="btn primary" id="send">Send for review</button><p class="err" role="alert" hidden></p>`}</section></aside></div>`;
  const list = $(".checks", V), show = () => list.innerHTML = checkHTML(checks(dept, r)); show();
  if ($("#undo")) $("#undo").onclick = () => { S.reports[id].status = "draft"; save(); render(); };
  if (locked) return;
  const store = extra => { S.reports[id] = Object.assign(r, { by: me.name, at: new Date().toISOString() }, extra); return save(); };
  bindForm($("form", V), dept, r, () => { show(); if (store()) $("#saved").textContent = "Draft saved " + when(r.at); });
  $("#send").onclick = () => {
    const bad = $("[aria-invalid=true]", V), need = checks(dept, r).filter(c => c[2]), err = $(".rail .err");
    if (bad || need.length) { err.hidden = false; err.textContent = bad ? "One figure is not a number. Correct it, then send." : need.map(c => c[1]).join(". ") + ". Fill this in, then send."; (bad || $("[data-t=summary]", V)).focus(); return; }
    if (store({ status: "submitted" })) { render(); scrollTo(0, 0); toast("Report sent for review"); }
  };
}

/* management: review */
function review() {
  const ds = shown(month), V = $("#view");
  if (!ds.includes(reviewDept)) reviewDept = ds.find(d => status(month, d) === "submitted") || ds[0];
  const dept = reviewDept, st = status(month, dept), id = rid(month, dept), tabs = `<div class="tabs" style="margin-top:0">${ds.map(d => `<button data-d="${d}" aria-pressed="${d === dept}">${esc(DEPT[d].name)}<span class="st ${status(month, d)}" title="${STATUS[status(month, d)]}"></span></button>`).join("")}</div>`;
  if (["none", "draft", "returned"].includes(st)) {
    V.innerHTML = `${tabs}<section class="panel empty"><h2>${{ none: "Nothing to review yet", draft: "Still being written", returned: "Sent back for changes" }[st]}</h2><p>${esc(DEPT[dept].name)} has not sent ${st === "returned" ? "the corrected" : "a"} report for ${monthName(month)}.</p></section>`;
  } else {
    const locked = st === "approved", r = structuredClone({ ...blank(), ...rep(month, dept) }), plain = ({ edited, ...x }) => JSON.stringify(x), orig = plain(r), had = !!r.edited, v = rev(month, dept) || {};
    let score = locked ? v.score : null;
    V.innerHTML = `${tabs}<div class="formwrap"><div>${formHTML(dept, r, locked)}</div><aside class="rail">
      <section class="panel"><h2>Automatic checks</h2><ul class="checks"></ul></section>
      <section class="panel"><h2>Quality score</h2><div class="scorer" role="group" aria-label="Quality score from 1 to 10">${Array.from({ length: 10 }, (_, i) => `<button type="button" data-s="${i + 1}" aria-pressed="${score === i + 1}" ${locked ? "disabled" : ""}>${i + 1}</button>`).join("")}</div>
        <label class="f">Note to the department<textarea id="note" rows="3" dir="auto" ${locked ? "disabled" : ""}>${esc(locked ? v.note : "")}</textarea></label>
        <p class="fine">${r.at ? `Sent by ${esc(r.by)}, ${when(r.at)}.` : "Imported from the Drive report."}${r.edited ? " Corrected by management." : ""}</p>
        ${locked ? (S.archives[month] ? `<p class="fine">This month is finalized.</p>` : `<button class="btn" id="reopen">Reopen for changes</button>`) : `<p class="err" role="alert" hidden></p><div class="acts"><button class="btn" id="back">Send back</button><button class="btn primary" id="ok">Approve</button></div>`}</section></aside></div>`;
    const list = $(".checks", V), show = () => list.innerHTML = checkHTML(checks(dept, r)); show();
    if ($("#reopen")) $("#reopen").onclick = () => { S.reports[id].status = "submitted"; save(); render(); };
    if (!locked) {
      const err = $(".rail .err"), fail = (t, el) => { err.hidden = false; err.textContent = t; el.focus(); };
      bindForm($("form", V), dept, r, () => { show(); r.edited = had || plain(r) !== orig; S.reports[id] = r; save(); });
      $$("[data-s]", V).forEach(b => b.onclick = () => { score = +b.dataset.s; $$("[data-s]", V).forEach(x => x.setAttribute("aria-pressed", x === b)); err.hidden = true; });
      const finish = (s, msg) => { const note = $("#note").value.trim(); S.reviews[id] = { score: s === "approved" ? score : null, note, by: me.name, at: new Date().toISOString() }; S.reports[id] = Object.assign(r, { status: s }); if (save()) { const next = ds.find(d => status(month, d) === "submitted"); if (next) reviewDept = next; render(); scrollTo(0, 0); toast(msg); } };
      $("#ok").onclick = () => $("[aria-invalid=true]", V) ? fail("One figure is not a number. Correct it, then approve.", $("[aria-invalid=true]", V)) : score ? finish("approved", `${DEPT[dept].name} approved with ${score}/10`) : fail("Choose a score from 1 to 10, then approve.", $("[data-s]", V));
      $("#back").onclick = () => $("#note").value.trim() ? finish("returned", `${DEPT[dept].name} report sent back`) : fail("Write what needs to change, then send it back.", $("#note"));
    }
  }
  $$(".tabs button", V).forEach(b => b.onclick = () => { reviewDept = b.dataset.d; render(); });
}

/* archive */
function archive() {
  const V = $("#view"), a = S.archives[month], req = shown(month), open = req.filter(d => status(month, d) !== "approved");
  if (!a) {
    V.innerHTML = `<section class="panel"><h2>${monthName(month)} is not finalized</h2><p>${!req.length ? "Choose at least one department." : open.length ? `${req.length - open.length} of ${req.length} reports are approved.` : "Every report is approved. You can finalize the month."}</p>
      <ul class="pipe">${req.map(d => `<li><b>${esc(DEPT[d].name)}</b><span class="st ${status(month, d)}">${STATUS[status(month, d)]}</span><span class="score num">${status(month, d) === "approved" ? rev(month, d).score + "/10" : ""}</span></li>`).join("")}</ul>
      ${isMgr() ? `<h3 style="font-size:16px;margin-top:22px">Departments reporting this month</h3><div class="reqs">${DEPTS.map(d => `<label><input type="checkbox" value="${d.id}" ${req.includes(d.id) ? "checked" : ""} ${status(month, d.id) !== "none" ? "disabled" : ""}>${esc(d.name)}</label>`).join("")}</div>
      <div class="acts" style="margin-top:24px"><button class="btn primary" id="final" style="flex:none" ${open.length || !req.length ? "disabled" : ""}>Finalize ${monthName(month)}</button></div>` : ""}</section>`;
    $$(".reqs input", V).forEach(i => i.onchange = () => { S.required[month] = $$(".reqs input:checked", V).map(x => x.value); save(); render(); });
    if ($("#final")) $("#final").onclick = async e => {
      e.target.disabled = true; e.target.textContent = "Building the archive…";
      const m = month, html = await buildArchive(m, req.map(d => ({ dept: d, r: rep(m, d), review: rev(m, d) })));
      S.archives[m] = { html, at: new Date().toISOString(), by: me.name };
      if (!save()) delete S.archives[m];
      render();
    };
    return;
  }
  V.innerHTML = `<div class="archtop"><p>Finalized by ${esc(a.by)}, ${when(a.at)}</p><div class="acts"><button class="btn primary" id="pdf">Save as PDF</button><button class="btn" id="dl">Download HTML</button>${isMgr() ? `<button class="btn" id="re">Reopen month</button>` : ""}</div></div><div class="preview"><iframe title="Archive for ${monthName(month)}"></iframe></div>`;
  const f = $("iframe", V), box = $(".preview", V);
  const fit = () => { const s = box.clientWidth / 1280, h = f.contentDocument?.body?.scrollHeight || 720; f.style.height = h + "px"; f.style.transform = `scale(${s})`; box.style.height = h * s + "px"; };
  f.onload = () => { fit(); new ResizeObserver(fit).observe(box); };
  f.srcdoc = a.html;
  $("#pdf").onclick = () => { f.contentWindow.focus(); f.contentWindow.print(); };
  $("#dl").onclick = () => { const l = document.createElement("a"); l.href = URL.createObjectURL(new Blob([a.html], { type: "text/html" })); l.download = `wingo-report-${month}.html`; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 5000); };
  if ($("#re")) $("#re").onclick = () => { delete S.archives[month]; save(); render(); toast("Month reopened. Finalize it again to build a new archive."); };
}

$$("[data-logo]").forEach(e => { e.innerHTML = LOGO; e.setAttribute("aria-label", "Wingo Group"); });
document.body.dataset.page === "dashboard" ? start() : authPage();
