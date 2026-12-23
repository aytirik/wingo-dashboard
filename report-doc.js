// Builds the designed monthly archive: fixed 1280 × 720 pages, no scripts inside the saved file.
const DOC_CSS = `
@page{size:1280px 720px;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;background:#020104}
body{font:400 17px/1.5 Rubik,Vazirmatn,system-ui,sans-serif;color:#fafafa;width:1280px}
.pg{width:1280px;height:720px;position:relative;overflow:hidden;background:linear-gradient(180deg,#020104 60%,#0c241d 140%);padding:56px 72px 60px;break-after:page;border-bottom:1px solid #ffffff1a}
.pg:last-child{break-after:auto}
@media print{.pg{border:0}}
.ft{position:absolute;left:72px;right:72px;bottom:24px;display:flex;justify-content:space-between;font-size:13px;color:#a9b3b0}
.cover h1{font-weight:600;font-size:92px;line-height:1.02;margin-top:150px;max-width:11ch}
.cover p{font-weight:300;font-size:22px;margin-top:26px}
.cover .art{position:absolute;right:90px;bottom:130px;width:440px}.cover .art img{display:block;width:100%}
.logo{display:flex;align-items:center;gap:12px}.logo svg{width:58px}
.logo b{display:block;font-size:22px;letter-spacing:.04em;line-height:1;font-weight:600}.logo span{display:block;font-size:12px;letter-spacing:.42em;margin-top:6px;line-height:1}
.hd{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:26px}
.hd h2{font-size:42px;font-weight:600;line-height:1.1}
.hd.more h2{font-size:24px}
.sc{text-align:right;font-size:14px;color:#a9b3b0;white-space:nowrap}.sc b{display:block;font-weight:400;font-size:42px;line-height:1.1;color:#01b990}
.k{display:grid;grid-template-columns:repeat(4,1fr);gap:22px 28px;padding-bottom:24px}
.k b{display:block;font-weight:400;font-size:34px;line-height:1.15;white-space:nowrap}
.k span{display:block;font-size:14px;color:#dfe7e4}
.k small{font-size:13px;color:#a9b3b0}.up{color:#01b990!important}.down{color:#ff7a7a!important}
.bl{display:grid;grid-template-columns:210px 1fr;gap:28px;padding:15px 0;border-top:1px solid #ffffff26}
.bl.pr{grid-template-columns:1fr 1fr}.bl.pr h3{margin-bottom:6px}
.bl h3{font-size:16px;font-weight:500;color:#01b990}
.bl li{list-style:none;padding-left:20px;position:relative}
.bl li::before{content:"/";position:absolute;left:2px;color:#01b990}
table{width:100%;border-collapse:collapse;font-size:15px}
th{font-weight:400;color:#a9b3b0;text-align:left;font-size:13px}
th,td{padding:5px 14px 5px 0;vertical-align:top}
td{border-top:1px solid #ffffff14}
.tot td,.tot th{padding:14px 14px 14px 0;font-size:19px}.tot th{font-size:14px}.tot .big{font-size:26px;color:#01b990}
[dir=auto]{unicode-bidi:plaintext}`;

async function buildArchive(month, rows) {
  const frame = document.createElement("iframe");
  frame.style.cssText = "position:fixed;left:-9999px;top:0;width:1280px;height:720px;visibility:hidden";
  document.body.append(frame);
  const doc = frame.contentDocument;
  const fonts = `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rubik:wght@300;400;500;600&family=Vazirmatn:wght@400;600&display=swap">`;
  doc.open();
  doc.write(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Wingo monthly report ${esc(monthName(month))}</title>${fonts}<style>${DOC_CSS}</style></head><body></body></html>`);
  doc.close();
  await Promise.race([
    (async () => { await new Promise(r => { const l = doc.querySelector("link"); l.onload = l.onerror = r; }); await Promise.all(["400", "500", "600"].map(w => doc.fonts.load(w + " 17px Rubik"))); })(),
    new Promise(r => setTimeout(r, 2500))
  ]).catch(() => {});

  const name = monthName(month), t = s => `<span dir="auto">${esc(s)}</span>`;
  const page = (cls, html) => { const p = doc.createElement("section"); p.className = "pg " + cls; p.innerHTML = html; doc.body.append(p); return p; };
  const avg = (rows.reduce((a, x) => a + x.review.score, 0) / rows.length).toFixed(1);

  page("cover", `<div class="logo">${LOGO}</div><h1>${esc(name)}</h1><p>Monthly report of ${rows.length} department${rows.length > 1 ? "s" : ""}</p><div class="art"><img src="${COVER_ART}" alt=""></div>`);
  page("", `<div class="hd"><h2>The month at a glance</h2><div class="sc"><b>${avg}</b>average quality score</div></div>
    <table class="tot"><tr><th>Department</th><th>Key figure</th><th></th><th>Change from last month</th><th>Quality score</th></tr>
    ${rows.map(x => { const k = headline(x.dept, x.r); const d = k && delta(x.dept, k.key, month, x.r); return `<tr><td>${esc(DEPT[x.dept].name)}</td><td>${k ? esc(k.label) : "No figures"}</td><td class="big">${k ? fmtV(k, kv(x.dept, x.r, k.key)) : ""}</td><td class="${d ? d.cls : ""}">${d ? d.text : "No earlier figure"}</td><td>${x.review.score} / 10</td></tr>`; }).join("")}</table>`);

  for (const x of rows) {
    const D = DEPT[x.dept], r = x.r;
    const ks = D.kpis.filter(k => kv(x.dept, r, k.key) != null).map(k => { const d = delta(x.dept, k.key, month, r); return `<div><b>${fmtV(k, kv(x.dept, r, k.key))}</b><span>${esc(k.label)}</span><small class="${d ? d.cls : ""}">${d ? d.text : "&nbsp;"}</small></div>`; })
      .concat((r.extra || []).filter(e => e[0]).map(e => `<div><b dir="auto">${esc(e[1])}</b><span dir="auto">${esc(e[0])}</span><small>&nbsp;</small></div>`));
    const blocks = [];
    const n5 = ks.length % 4 && ks.length > 4 ? 5 : 4;
    for (let i = 0; i < ks.length; i += n5 * 2) blocks.push(`<div class="k" style="grid-template-columns:repeat(${n5},1fr)">${ks.slice(i, i + n5 * 2).join("")}</div>`);
    const bl = (h, body) => blocks.push(`<div class="bl"><h3>${h}</h3><div>${body}</div></div>`);
    const para = (h, s) => { const w = (s || "").trim().split(/\s+/).filter(Boolean); for (let i = 0; i < w.length; i += 120) bl(i ? "" : h, `<p dir="auto">${esc(w.slice(i, i + 120).join(" "))}</p>`); };
    const list = (h, a) => { a = clean(a); for (let i = 0; i < a.length; i += 6) bl(i ? "" : h, `<ul>${a.slice(i, i + 6).map(s => `<li>${t(s)}</li>`).join("")}</ul>`); };
    const table = (h, cols, a) => { a = (a || []).filter(q => q.some(c => String(c ?? "").trim())); for (let i = 0; i < a.length; i += 10) bl(i ? "" : h, `<table><tr>${cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr>${a.slice(i, i + 10).map(q => `<tr>${cols.map((_, j) => `<td>${t(q[j] ?? "")}</td>`).join("")}</tr>`).join("")}</table>`); };
    para("Summary", r.summary); para("Management note", x.review.note); 
    const A = clean(r.achievements), N = clean(r.priorities), li = a => `<ul>${a.map(s => `<li>${t(s)}</li>`).join("")}</ul>`;
    const pair = A.length && N.length && A.length <= 6 && N.length <= 6 && [...A, ...N].every(s => s.length < 160);
    if (pair) blocks.push(`<div class="bl pr"><div><h3>Achievements</h3>${li(A)}</div><div><h3>Next month</h3>${li(N)}</div></div>`);
    else list("Achievements", A);
    para("Main challenge", r.challenge); para("Main opportunity", r.opportunity); para("Support needed", r.support);
    table("Risks", ["Risk", "Impact", "Priority"], r.risks); table(D.table.title, D.table.cols, r.table); if (!pair) list("Next month", N);

    const head = first => first ? `<div class="hd"><h2>${esc(D.name)}</h2><div class="sc"><b>${x.review.score}/10</b>quality score</div></div>` : `<div class="hd more"><h2>${esc(D.name)}, continued</h2></div>`;
    let p = page("", head(true)), n = 0;
    for (const b of blocks) {
      p.insertAdjacentHTML("beforeend", b);
      const el = p.lastElementChild;
      if (n && el.offsetTop + el.offsetHeight > 720 - 62) { el.remove(); p = page("", head(false)); p.append(el); n = 0; }
      n++;
    }
  }
  const all = [...doc.querySelectorAll(".pg")];
  all.slice(1).forEach((p, i) => p.insertAdjacentHTML("beforeend", `<div class="ft"><span>Wingo Group, ${esc(name)}</span><span>${i + 2} / ${all.length}</span></div>`));
  const html = "<!DOCTYPE html>\n" + doc.documentElement.outerHTML;
  frame.remove();
  return html;
}
