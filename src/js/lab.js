// Bullpen Lab: interactive diagrams for the hardest exam topics.
// Exports LAB (list of labs, each with render(el)) plus the pure math helpers.
// All drawing is inline SVG or plain DOM generated here; colors come only from CSS tokens.

const LAB_CSS = `
.lab { display: grid; gap: 14px; min-width: 0; }
.lab-what { background: var(--sunk); border-radius: 12px; padding: 10px 12px; font-size: 14px; }
.lab-what > b { display: block; font-size: 12px; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); }
.lab-what p { margin: 2px 0 0; }
.lab-try { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; font-size: 14px; }
.lab-try li { padding: 8px 10px 8px 34px; position: relative; border: 2px dashed var(--line); border-radius: 12px; }
.lab-try li::before { content: "Try"; position: absolute; left: 6px; top: 9px; font-size: 10px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: var(--c); }
.lab-h { font-size: 12px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); margin: 0; }
.lab-seg { display: flex; flex-wrap: wrap; gap: 8px; }
.lab-seg button { min-height: 40px; border: 2px solid var(--line); border-bottom-width: 4px; background: var(--surface); color: var(--ink); border-radius: 12px; padding: 6px 12px; font-weight: 700; font-size: 14px; cursor: pointer; line-height: 1.2; }
.lab-seg button[aria-pressed="true"] { border-color: var(--c); background: var(--c-lt); color: var(--c); }
.lab-seg.fill button { flex: 1 1 0; }
.lab-sls { display: grid; gap: 4px; }
.lab-sl { display: grid; gap: 0; min-width: 0; }
.lab-sl label { display: flex; justify-content: space-between; gap: 10px; font-size: 14px; font-weight: 700; }
.lab-sl output { font-family: var(--mono); color: var(--c); white-space: nowrap; }
.lab-sl input[type="range"] { width: 100%; min-height: 40px; margin: 0; accent-color: var(--c); cursor: pointer; }
.lab-svg { display: block; width: 100%; height: auto; }
.lab-svg text { fill: var(--ink); font-family: var(--body); font-size: 12px; }
.lab-svg .t-mu { fill: var(--muted); }
.lab-svg .t-good { fill: var(--good); font-weight: 700; }
.lab-svg .t-bad { fill: var(--bad); font-weight: 700; }
.lab-svg .t-c { fill: var(--c); font-weight: 700; }
.lab-svg .t-b { font-weight: 700; }
.lab-svg .t-sm { font-size: 10.5px; }
.lab-svg .ln { stroke: var(--line); fill: none; }
.lab-svg .ln-ink { stroke: var(--ink); fill: none; }
.lab-svg .ln-mu { stroke: var(--muted); fill: none; }
.lab-svg .ln-c { stroke: var(--c); fill: none; }
.lab-svg .ln-good { stroke: var(--good); fill: none; }
.lab-svg .ln-bad { stroke: var(--bad); fill: none; }
.lab-svg .f-good { fill: var(--good); }
.lab-svg .f-bad { fill: var(--bad); }
.lab-svg .f-c { fill: var(--c); }
.lab-svg .f-ink { fill: var(--ink); }
.lab-svg .f-mu { fill: var(--muted); }
.lab-svg .f-surf { fill: var(--surface); }
.lab-svg .f-sunk { fill: var(--sunk); }
.lab-svg .f-gold { fill: var(--gold); }
.lab-svg .f-goodbg { fill: var(--good-bg); }
.lab-svg .f-badbg { fill: var(--bad-bg); }
.lab-svg .f-clt { fill: var(--c-lt); }
.lab-svg .a-good { fill: var(--good); opacity: .22; }
.lab-svg .a-bad { fill: var(--bad); opacity: .22; }
.lab-out { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin: 0; }
.lab-out div { background: var(--sunk); border-radius: 10px; padding: 7px 10px; min-width: 0; }
.lab-out dt { font-size: 11px; text-transform: uppercase; letter-spacing: .07em; color: var(--muted); font-weight: 700; }
.lab-out dd { margin: 0; font-weight: 700; font-size: 15px; font-family: var(--mono); overflow-wrap: anywhere; }
.lab-out .wide { grid-column: 1 / -1; }
.lab-good { color: var(--good); } .lab-bad { color: var(--bad); } .lab-c { color: var(--c); }
.lab-pill { display: inline-block; padding: 3px 10px; border-radius: 99px; font-weight: 800; font-size: 13px; letter-spacing: .04em; }
.lab-pill.good { background: var(--good-bg); color: var(--good); }
.lab-pill.bad { background: var(--bad-bg); color: var(--bad); }
.lab-pill.warn { background: var(--sunk); color: var(--ink); border: 2px solid var(--gold); }
.lab-pill.c { background: var(--c-lt); color: var(--c); }
.lab-note { font-size: 14px; margin: 0; }
.lab-stack { display: flex; height: 34px; border-radius: 10px; overflow: hidden; background: var(--sunk); border: 2px solid var(--line); position: relative; }
.lab-stack > i { display: block; height: 100%; transition: width .35s ease; min-width: 0; font-style: normal; font-size: 12px; font-weight: 800; line-height: 30px; white-space: nowrap; overflow: hidden; padding: 0 6px; color: var(--surface); }
.lab-stack .eq { background: var(--good); }
.lab-stack .dr { background: var(--muted); text-align: right; }
.lab-stack .mk { position: absolute; top: -2px; bottom: -2px; width: 3px; background: var(--ink); }
.lab-scale { position: relative; height: 18px; font-size: 11px; color: var(--muted); font-weight: 700; }
.lab-scale span { position: absolute; transform: translateX(-50%); white-space: nowrap; }
.lab-zones { position: relative; height: 22px; border-radius: 8px; overflow: hidden; display: flex; border: 2px solid var(--line); }
.lab-zones > i { display: block; height: 100%; transition: width .35s ease; }
.lab-zones .z-call { background: var(--bad-bg); }
.lab-zones .z-rest { background: var(--gold); opacity: .45; }
.lab-zones .z-ok { background: var(--good-bg); }
.lab-zones .dot { position: absolute; top: 1px; width: 16px; height: 16px; margin-left: -8px; border-radius: 50%; background: var(--c); border: 3px solid var(--surface); transition: left .35s ease; }
.lab-legend { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 12px; color: var(--muted); font-weight: 700; }
.lab-legend i { display: inline-block; width: 12px; height: 12px; border-radius: 3px; vertical-align: -2px; margin-right: 4px; }
.lab-seesaw-plank { transition: transform .45s cubic-bezier(.3, 1.4, .5, 1); transform-box: view-box; transform-origin: 170px 74px; }
.lab-yo { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-weight: 700; font-size: 14px; }
.lab-yo span.k { background: var(--sunk); border-radius: 8px; padding: 4px 8px; font-family: var(--mono); font-size: 13px; }
.lab-yo span.k.hi { background: var(--c-lt); color: var(--c); }
.lab-list { margin: 0; padding: 0; list-style: none; display: grid; gap: 6px; }
.lab-list li { display: flex; gap: 8px; align-items: center; justify-content: space-between; background: var(--sunk); border-radius: 10px; padding: 6px 6px 6px 10px; font-size: 14px; min-width: 0; }
.lab-list li span { min-width: 0; overflow-wrap: anywhere; }
.lab-x { flex: none; width: 40px; height: 40px; border: 0; border-radius: 10px; background: var(--surface); color: var(--muted); font-size: 20px; font-weight: 700; cursor: pointer; }
.lab-warn { border: 2px solid var(--bad); background: var(--bad-bg); color: var(--ink); border-radius: 12px; padding: 8px 10px; font-size: 14px; }
.lab-okmsg { border: 2px solid var(--good); background: var(--good-bg); color: var(--ink); border-radius: 12px; padding: 8px 10px; font-size: 14px; }
.lab-btns { display: flex; flex-wrap: wrap; gap: 10px; }
.lab-btns .btn { flex: 1 1 120px; padding: 11px 12px; }
.lab-btns .btn:first-child { flex-grow: 2; }
.lab-place { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.lab-place button { min-height: 44px; border: 2px solid var(--line); border-bottom-width: 4px; border-radius: 12px; background: var(--surface); color: var(--ink); font-weight: 700; font-size: 14px; cursor: pointer; }
.lab-place button.b { border-left: 6px solid var(--good); }
.lab-place button.s { border-left: 6px solid var(--bad); }
.lab-detail { border: 2px solid var(--c); border-radius: 14px; padding: 12px 14px; display: grid; gap: 8px; background: var(--surface); }
.lab-detail h4 { margin: 0; font-family: var(--display); font-size: 19px; color: var(--c); }
.lab-detail p { margin: 0; font-size: 14px; }
.lab-detail dl { margin: 0; display: grid; gap: 6px; }
.lab-detail dt { font-size: 11px; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); font-weight: 800; }
.lab-detail dd { margin: 0; font-size: 14px; }
.lab-tap { cursor: pointer; }
.lab-tap:focus-visible { outline: 3px solid var(--c); }
.lab-med { display: grid; gap: 10px; }
.lab-path { border: 2px solid var(--line); border-radius: 14px; padding: 10px; display: grid; gap: 8px; }
.lab-path > b { font-size: 12px; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); }
.lab-tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.lab-tile { min-height: 64px; text-align: left; border: 2px solid var(--line); border-bottom-width: 4px; border-radius: 12px; background: var(--surface); color: var(--ink); padding: 8px 10px; cursor: pointer; display: grid; gap: 2px; align-content: start; font-size: 13px; line-height: 1.25; }
.lab-tile b { font-family: var(--display); font-size: 17px; }
.lab-tile[aria-pressed="true"] { border-color: var(--c); background: var(--c-lt); }
.lab-tile.span { grid-column: 1 / -1; }
.lab-tile.no { border-style: dashed; color: var(--muted); }
.lab-tile.no b { text-decoration: line-through; text-decoration-color: var(--bad); text-decoration-thickness: 3px; }
.lab-or { text-align: center; font-weight: 800; color: var(--muted); font-size: 12px; letter-spacing: .1em; }
.lab-crumbs { display: flex; flex-wrap: wrap; gap: 6px; font-size: 12px; }
.lab-crumbs span { background: var(--sunk); border-radius: 8px; padding: 3px 8px; color: var(--muted); font-weight: 700; }
.lab-q { font-family: var(--display); font-size: 19px; font-weight: 600; line-height: 1.3; margin: 0; }
.lab-ans { display: grid; gap: 8px; }
.lab-ans button { min-height: 48px; text-align: left; border: 2px solid var(--line); border-bottom-width: 4px; border-radius: 12px; background: var(--surface); color: var(--ink); padding: 10px 12px; font-size: 15px; cursor: pointer; line-height: 1.3; }
.lab-ans button small { display: block; color: var(--muted); font-size: 12px; }
.lab-ans button:hover { background: var(--sunk); }
.lab-res { border: 2px solid var(--c); border-radius: 14px; padding: 12px 14px; display: grid; gap: 8px; background: var(--c-lt); }
.lab-res h4 { margin: 0; font-family: var(--display); font-size: 21px; color: var(--c); }
.lab-res p { margin: 0; font-size: 14px; }
.lab-res .death { background: var(--surface); border-radius: 10px; padding: 8px 10px; }
.lab details { border: 2px solid var(--line); border-radius: 12px; padding: 8px 12px; }
.lab summary { cursor: pointer; font-weight: 700; min-height: 32px; display: flex; align-items: center; }
.lab table { width: 100%; border-collapse: collapse; font-size: 13px; }
.lab td, .lab th { text-align: left; vertical-align: top; padding: 6px 4px; border-top: 1px solid var(--line); }
.lab th { font-size: 11px; text-transform: uppercase; letter-spacing: .06em; color: var(--muted); }
@media (prefers-reduced-motion: reduce) {
  .lab *, .lab-seesaw-plank { transition: none !important; animation: none !important; }
}
`;

/* ---------- small shared helpers ---------- */

function labMoney(n, dec) {
  if (n === Infinity) return "Unlimited";
  const d = dec == null ? 0 : dec;
  const a = Math.abs(n);
  const s = a.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  return (n < 0 && Number(s.replace(/,/g, "")) !== 0 ? "−$" : "$") + s;
}
function labSigned(n, dec) {
  const t = labMoney(n, dec);
  return n > 0 && t !== "$0" ? "+" + t : t;
}
function labPct(n, dec) { return (n * 100).toFixed(dec == null ? 1 : dec) + "%"; }
function labShort(n) {
  const a = Math.abs(n), sign = n < 0 ? "−" : "";
  if (a >= 1000) { const k = a / 1000; return sign + "$" + (Math.round(k * 10) % 10 === 0 ? k.toFixed(0) : k.toFixed(1)) + "k"; }
  return sign + "$" + Math.round(a);
}
function labNiceStep(range, maxTicks) {
  const raw = range / maxTicks, p = Math.pow(10, Math.floor(Math.log10(raw)));
  for (const m of [1, 2, 2.5, 5, 10]) if (m * p >= raw) return m * p;
  return 10 * p;
}
function labReduced() {
  try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; }
}
function labCss() { if (typeof injectCss === "function") injectCss("lab-css", LAB_CSS); }

function labSlider(id, label, min, max, step, value) {
  return `<div class="lab-sl"><label for="${id}"><span>${esc(label)}</span><output id="${id}-o" for="${id}"></output></label>` +
    `<input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}"></div>`;
}
function labSeg(id, aria, items, current, cls) {
  return `<div class="lab-seg ${cls || ""}" role="group" aria-label="${esc(aria)}" id="${id}">` +
    items.map(([v, t]) => `<button type="button" data-v="${esc(v)}" aria-pressed="${v === current}">${esc(t)}</button>`).join("") + `</div>`;
}
function labSegSet(group, v) { group.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === v))); }
function labIntro(what, tries) {
  return `<div class="lab-what"><b>What this shows</b><p>${what}</p></div>`;
}
function labTries(tries) {
  return `<p class="lab-h">Try this</p><ul class="lab-try">${tries.map((t) => `<li>${t}</li>`).join("")}</ul>`;
}
function labOut(items) {
  return `<dl class="lab-out">${items.map(([k, v, cls]) => `<div class="${cls || ""}"><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
}

/* ---------- 1. options math ---------- */

// Legs per strategy. t: c = call, p = put, s = stock. q: +1 long / -1 short.
// For options K = strike and x = premium per share; for stock K = cost per share.
const LAB_OPT = {
  "long-call": { name: "Long call", def: { K: 50, prem: 5 },
    sl: [["K", "Strike"], ["prem", "Premium paid"]],
    legs: (p) => [{ t: "c", q: 1, K: p.K, x: p.prem }],
    outlook: "Bullish. You pay a premium for the right to BUY 100 shares at the strike." },
  "long-put": { name: "Long put", def: { K: 50, prem: 5 },
    sl: [["K", "Strike"], ["prem", "Premium paid"]],
    legs: (p) => [{ t: "p", q: 1, K: p.K, x: p.prem }],
    outlook: "Bearish. You pay a premium for the right to SELL 100 shares at the strike." },
  "short-call": { name: "Short call", def: { K: 50, prem: 5 },
    sl: [["K", "Strike"], ["prem", "Premium received"]],
    legs: (p) => [{ t: "c", q: -1, K: p.K, x: p.prem }],
    outlook: "Bearish to neutral. You collect the premium but must sell at the strike if assigned. Naked, the risk has no ceiling." },
  "short-put": { name: "Short put", def: { K: 50, prem: 5 },
    sl: [["K", "Strike"], ["prem", "Premium received"]],
    legs: (p) => [{ t: "p", q: -1, K: p.K, x: p.prem }],
    outlook: "Bullish to neutral. You collect the premium but must buy at the strike if assigned." },
  "covered-call": { name: "Covered call", def: { cost: 48, K: 55, prem: 3 },
    sl: [["cost", "Stock cost"], ["K", "Call strike (sold)"], ["prem", "Premium received"]],
    legs: (p) => [{ t: "s", q: 1, K: p.cost, x: 0 }, { t: "c", q: -1, K: p.K, x: p.prem }],
    outlook: "Own 100 shares and sell a call: extra income and a small cushion, but the upside is capped at the strike." },
  "protective-put": { name: "Protective put", def: { cost: 50, K: 45, prem: 2 },
    sl: [["cost", "Stock cost"], ["K", "Put strike (bought)"], ["prem", "Premium paid"]],
    legs: (p) => [{ t: "s", q: 1, K: p.cost, x: 0 }, { t: "p", q: 1, K: p.K, x: p.prem }],
    outlook: "Own 100 shares and buy a put: insurance. Losses stop at the strike; upside stays open." },
  "bull-call-spread": { name: "Bull call spread", def: { K1: 45, p1: 7, K2: 55, p2: 3 },
    sl: [["K1", "Lower strike (buy call)"], ["p1", "Premium paid, lower call"], ["K2", "Higher strike (sell call)"], ["p2", "Premium received, higher call"]],
    legs: (p) => [{ t: "c", q: 1, K: p.K1, x: p.p1 }, { t: "c", q: -1, K: p.K2, x: p.p2 }],
    outlook: "Mildly bullish debit spread: buy the lower-strike call, sell the higher one. Both gain and loss are capped." },
  "bear-put-spread": { name: "Bear put spread", def: { K1: 45, p1: 3, K2: 55, p2: 7 },
    sl: [["K2", "Higher strike (buy put)"], ["p2", "Premium paid, higher put"], ["K1", "Lower strike (sell put)"], ["p1", "Premium received, lower put"]],
    legs: (p) => [{ t: "p", q: 1, K: p.K2, x: p.p2 }, { t: "p", q: -1, K: p.K1, x: p.p1 }],
    outlook: "Mildly bearish debit spread: buy the higher-strike put, sell the lower one. Both gain and loss are capped." },
  "long-straddle": { name: "Long straddle", def: { K: 50, pc: 5, pp: 4 },
    sl: [["K", "Strike (both options)"], ["pc", "Call premium paid"], ["pp", "Put premium paid"]],
    legs: (p) => [{ t: "c", q: 1, K: p.K, x: p.pc }, { t: "p", q: 1, K: p.K, x: p.pp }],
    outlook: "Expecting a BIG move but unsure which way: buy a call and a put at the same strike." },
};
const LAB_OPT_RANGE = {
  K: [20, 80, 1], K1: [20, 79, 1], K2: [21, 80, 1], cost: [20, 80, 1],
  prem: [0.5, 15, 0.5], p1: [0.5, 15, 0.5], p2: [0.5, 15, 0.5], pc: [0.5, 15, 0.5], pp: [0.5, 15, 0.5],
};

function labLegValue(leg, P) {
  if (leg.t === "s") return leg.q * (P - leg.K);
  const intrinsic = leg.t === "c" ? Math.max(P - leg.K, 0) : Math.max(leg.K - P, 0);
  return leg.q * (intrinsic - leg.x);
}
function labOptLegs(strategy, params) {
  const s = LAB_OPT[strategy];
  if (!s) throw new Error("unknown strategy " + strategy);
  return s.legs(Object.assign({}, s.def, params || {}));
}
// Profit or loss at expiration for one contract (100 shares), in dollars.
function labOptionsPayoff(strategy, params, price) {
  const v = labOptLegs(strategy, params).reduce((a, l) => a + labLegValue(l, price), 0) * 100;
  return Math.round(v * 1e6) / 1e6;
}
// Max gain / max loss (positive dollars, Infinity when unlimited) and breakeven prices.
// The payoff is piecewise linear with kinks at the strikes, so checking 0, each kink and
// the slope beyond the last kink is exact.
function labOptionsStats(strategy, params) {
  const legs = labOptLegs(strategy, params);
  const pl = (P) => labOptionsPayoff(strategy, params, P);
  const xs = [0, ...legs.filter((l) => l.t !== "s").map((l) => l.K)].sort((a, b) => a - b).filter((x, i, a) => i === 0 || x !== a[i - 1]);
  const vs = xs.map(pl);
  const slope = legs.reduce((a, l) => a + (l.t === "p" ? 0 : l.q), 0) * 100; // dollars per $1 above the top strike
  const top = Math.max(...vs), bot = Math.min(...vs);
  const maxGain = slope > 0 ? Infinity : Math.max(top, 0);
  const maxLoss = slope < 0 ? Infinity : Math.max(-bot, 0);
  const be = [];
  const add = (x) => { x = Math.round(x * 1e6) / 1e6; if (!be.some((b) => Math.abs(b - x) < 1e-6)) be.push(x); };
  for (let i = 0; i < xs.length; i++) {
    if (vs[i] === 0 && !(i === 0 && xs[0] === 0)) add(xs[i]);
    if (i < xs.length - 1 && vs[i] * vs[i + 1] < 0) add(xs[i] + (0 - vs[i]) * (xs[i + 1] - xs[i]) / (vs[i + 1] - vs[i]));
  }
  const last = vs[vs.length - 1], xl = xs[xs.length - 1];
  if (slope !== 0 && last !== 0 && Math.sign(-last) === Math.sign(slope)) add(xl - last / slope);
  const premium = legs.reduce((a, l) => a + (l.t === "s" ? 0 : l.q * l.x), 0) * 100; // + = paid (debit)
  return { maxGain, maxLoss, breakevens: be.sort((a, b) => a - b), netPremium: premium };
}

/* ---------- 2. margin math ---------- */

// Long account. Initial deposit = Reg T 50%, but at least $2,000 (FINRA minimum),
// and never more than the full purchase price.
function labMarginState(purchase, lmv) {
  const deposit = Math.min(purchase, Math.max(purchase * 0.5, 2000));
  const dr = purchase - deposit;
  const eq = lmv - dr;
  const regT = 0.5 * lmv, maint = 0.25 * lmv;
  const excess = eq - regT;
  const status = eq < maint ? "call" : eq < regT ? "restricted" : "excess";
  return {
    deposit, dr, lmv, eq, eqPct: lmv > 0 ? eq / lmv : 0, regT, maint, excess: Math.max(0, excess),
    status, callAmount: Math.max(0, maint - eq),
    callBelow: dr / 0.75, restrictedBelow: dr / 0.5,
  };
}
// Short account. Deposit = Reg T 50% of the sale, at least $2,000. CR = proceeds + deposit.
// Maintenance on stock = 30% of SMV, so a call hits when SMV rises above CR / 1.30.
function labShortMarginState(sale, smv) {
  const deposit = Math.max(sale * 0.5, 2000);
  const cr = sale + deposit;
  const eq = cr - smv;
  const regT = 0.5 * smv, maint = 0.3 * smv;
  const excess = eq - regT;
  const status = eq < maint ? "call" : eq < regT ? "restricted" : "excess";
  return {
    deposit, cr, smv, eq, eqPct: smv > 0 ? eq / smv : 0, regT, maint, excess: Math.max(0, excess),
    status, callAmount: Math.max(0, maint - eq),
    callAbove: cr / 1.3, restrictedAbove: cr / 1.5,
  };
}

/* ---------- 3. bond math ---------- */

// Price of a bond paying semiannual coupons: PV of the coupons plus PV of par.
function labBondPrice(couponPct, marketPct, years, par) {
  const F = par || 1000, n = Math.round(years * 2), c = F * couponPct / 100 / 2, r = marketPct / 100 / 2;
  if (r === 0) return c * n + F;
  const d = Math.pow(1 + r, -n);
  return c * (1 - d) / r + F * d;
}
function labBondStats(couponPct, marketPct, years, par) {
  const F = par || 1000;
  const price = labBondPrice(couponPct, marketPct, years, F);
  const cy = (F * couponPct / 100) / price;
  const kind = Math.abs(couponPct - marketPct) < 1e-9 ? "par" : couponPct > marketPct ? "premium" : "discount";
  return { price, nominal: couponPct / 100, cy, ytm: marketPct / 100, kind };
}

/* ---------- 4. order math ---------- */

const LAB_ORD = {
  "buy-limit": { name: "Buy limit", short: "BL", side: "below", buy: true, stop: false },
  "sell-limit": { name: "Sell limit", short: "SL", side: "above", buy: false, stop: false },
  "buy-stop": { name: "Buy stop", short: "BS", side: "above", buy: true, stop: true },
  "sell-stop": { name: "Sell stop", short: "SS", side: "below", buy: false, stop: true },
};
// Is this order on the correct side of the market? (BLiSS: Buy Limits and Sell Stops below.)
function labOrderCheck(type, price, market) {
  const o = LAB_ORD[type];
  const ok = o.side === "below" ? price < market : price > market;
  return { ok, side: o.side, immediate: !ok };
}
// Walk a price path. path[0] is the price when the order is entered.
// Limits fill when the market trades at the limit or better. Stops trigger when the market
// trades at or through the stop and then fill as market orders at that trade price.
function labSimOrders(orders, path) {
  return orders.map((o) => {
    const d = LAB_ORD[o.type];
    const hit = (p) => (d.side === "below" ? p <= o.price : p >= o.price);
    for (let t = 0; t < path.length; t++) {
      if (hit(path[t])) return { filled: true, step: t, fill: path[t], immediate: t === 0, stop: d.stop };
    }
    return { filled: false, step: -1, fill: null, immediate: false, stop: d.stop };
  });
}

/* ---------- render: options ---------- */

function labRenderOptions(el) {
  labCss();
  const P = "lab-options-";
  let strat = "long-call";
  let params = Object.assign({}, LAB_OPT[strat].def);
  let mark = 60;
  el.innerHTML = `<div class="lab">
    ${labIntro("Profit or loss at expiration for one contract (100 shares) as the stock price changes. Green is profit, red is loss. Dots on the zero line are breakevens.")}
    <p class="lab-h">Strategy</p>
    ${labSeg(P + "strat", "Strategy", Object.keys(LAB_OPT).map((k) => [k, LAB_OPT[k].name]), strat)}
    <p class="lab-note" id="${P}outlook"></p>
    <div class="lab-sls" id="${P}sls"></div>
    <svg class="lab-svg" id="${P}chart" viewBox="0 0 340 256" role="img" aria-label="Profit and loss chart at expiration"></svg>
    ${labSlider(P + "mark", "Stock price at expiration", 0, 100, 0.5, mark)}
    <div id="${P}out"></div>
    ${labTries([
      "Long call, then drag the premium: the breakeven is always <b>strike + premium</b>. For puts (long or short) it is <b>strike − premium</b>.",
      "Switch to <b>Short call</b>: max loss reads Unlimited, the riskiest position on the exam. Then try <b>Covered call</b>: owning the stock caps that risk, and max gain becomes strike − cost + premium.",
      "Open <b>Long straddle</b>: two breakevens (strike ± both premiums). Park the marker at the strike to see the worst case, losing both premiums.",
    ])}
  </div>`;
  const q = (s) => el.querySelector("#" + P + s);
  const fmtFor = (k) => (k.startsWith("p") && k !== "pp" && k !== "pc" ? (v) => "$" + v.toFixed(2) : k === "pc" || k === "pp" ? (v) => "$" + v.toFixed(2) : (v) => "$" + v);

  function buildSliders() {
    const s = LAB_OPT[strat];
    q("outlook").textContent = s.outlook;
    q("sls").innerHTML = s.sl.map(([k, label]) => {
      const [mn, mx, st] = LAB_OPT_RANGE[k];
      return labSlider(P + "p-" + k, label, mn, mx, st, params[k]);
    }).join("");
    s.sl.forEach(([k]) => {
      const inp = q("p-" + k);
      inp.addEventListener("input", () => {
        params[k] = Number(inp.value);
        // keep spread strikes in order: lower strike below the higher one
        if (k === "K1" && params.K1 >= params.K2) { params.K2 = params.K1 + 1; q("p-K2").value = params.K2; }
        if (k === "K2" && params.K2 <= params.K1) { params.K1 = params.K2 - 1; q("p-K1").value = params.K1; }
        update();
      });
    });
  }

  function update() {
    const s = LAB_OPT[strat];
    s.sl.forEach(([k]) => { q("p-" + k + "-o").textContent = (fmtFor(k))(params[k]); });
    q("mark-o").textContent = "$" + mark.toFixed(2);
    const st = labOptionsStats(strat, params);
    const legs = labOptLegs(strat, params);
    // chart geometry
    const W = 340, L = 46, R = 10, T = 34, B = 40, H = 256;
    const xs = [0, 100, ...legs.filter((l) => l.t !== "s").map((l) => l.K)].sort((a, b) => a - b);
    const vs = xs.map((x) => labOptionsPayoff(strat, params, x));
    let ymin = Math.min(0, ...vs), ymax = Math.max(0, ...vs);
    if (ymax - ymin < 200) { ymax += 100; ymin -= 100; }
    const pad = (ymax - ymin) * 0.1; ymax += pad; ymin -= pad;
    const sx = (x) => L + (x / 100) * (W - L - R);
    const sy = (v) => T + (ymax - v) / (ymax - ymin) * (H - T - B);
    const y0 = sy(0);
    const pts = xs.map((x, i) => `${sx(x).toFixed(1)},${sy(vs[i]).toFixed(1)}`).join(" ");
    const area = `${sx(0).toFixed(1)},${y0.toFixed(1)} ${pts} ${sx(100).toFixed(1)},${y0.toFixed(1)}`;
    let g = `<defs><clipPath id="${P}up"><rect x="${L}" y="0" width="${W - L - R}" height="${y0.toFixed(1)}"/></clipPath>` +
      `<clipPath id="${P}dn"><rect x="${L}" y="${y0.toFixed(1)}" width="${W - L - R}" height="${(H - y0).toFixed(1)}"/></clipPath>` +
      `<clipPath id="${P}plot"><rect x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}"/></clipPath></defs>`;
    // grid + y ticks
    const step = labNiceStep(ymax - ymin, 4);
    for (let v = Math.ceil(ymin / step) * step; v <= ymax; v += step) {
      const y = sy(v);
      g += `<line class="ln" x1="${L}" x2="${W - R}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke-width="1"/>` +
        `<text class="t-mu t-sm" x="${L - 5}" y="${(y + 4).toFixed(1)}" text-anchor="end">${v === 0 ? "$0" : labShort(v)}</text>`;
    }
    for (let x = 0; x <= 100; x += 20) {
      g += `<text class="t-mu t-sm" x="${sx(x).toFixed(1)}" y="${H - B + 15}" text-anchor="${x === 100 ? "end" : x === 0 ? "start" : "middle"}">$${x}</text>`;
    }
    g += `<text class="t-mu t-sm" x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle">Stock price at expiration</text>`;
    // strikes
    const ks = [...new Set(legs.filter((l) => l.t !== "s").map((l) => l.K))];
    ks.forEach((k) => {
      g += `<line class="ln-mu" x1="${sx(k).toFixed(1)}" x2="${sx(k).toFixed(1)}" y1="${T}" y2="${H - B}" stroke-width="1" stroke-dasharray="2 3"/>` +
        `<text class="t-mu t-sm" x="${sx(k).toFixed(1)}" y="${T - 3}" text-anchor="middle">K ${k}</text>`;
    });
    // shaded regions + curve
    g += `<g clip-path="url(#${P}plot)"><polygon class="a-good" points="${area}" clip-path="url(#${P}up)"/>` +
      `<polygon class="a-bad" points="${area}" clip-path="url(#${P}dn)"/></g>`;
    g += `<line class="ln-ink" x1="${L}" x2="${W - R}" y1="${y0.toFixed(1)}" y2="${y0.toFixed(1)}" stroke-width="1.5"/>`;
    g += `<g clip-path="url(#${P}plot)"><polyline class="ln-good" points="${pts}" stroke-width="3" stroke-linejoin="round" clip-path="url(#${P}up)"/>` +
      `<polyline class="ln-bad" points="${pts}" stroke-width="3" stroke-linejoin="round" clip-path="url(#${P}dn)"/></g>`;
    // breakevens
    st.breakevens.forEach((b, i) => {
      if (b < 0 || b > 100) return;
      const x = sx(b), above = i % 2 === 1;
      const anchor = x < L + 30 ? "start" : x > W - R - 30 ? "end" : "middle";
      g += `<circle class="f-ink" cx="${x.toFixed(1)}" cy="${y0.toFixed(1)}" r="5"/>` +
        `<circle class="f-surf" cx="${x.toFixed(1)}" cy="${y0.toFixed(1)}" r="2.2"/>` +
        `<text class="t-b t-sm" x="${x.toFixed(1)}" y="${(above ? y0 - 9 : y0 + 17).toFixed(1)}" text-anchor="${anchor}" paint-order="stroke" style="stroke: var(--surface); stroke-width: 4px">BE $${b.toFixed(2)}</text>`;
    });
    // marker
    const mv = labOptionsPayoff(strat, params, mark), mx = sx(mark), my = sy(mv);
    g += `<line class="ln-c" x1="${mx.toFixed(1)}" x2="${mx.toFixed(1)}" y1="${T}" y2="${H - B}" stroke-width="2" stroke-dasharray="5 3"/>` +
      `<circle class="f-c" cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="6"/>`;
    const lx = Math.min(Math.max(mx, L + 30), W - R - 30);
    const ly = T - 18;
    g += `<text class="${mv >= 0 ? "t-good" : "t-bad"}" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" paint-order="stroke" style="stroke: var(--surface); stroke-width: 4px">${labSigned(mv)}</text>`;
    q("chart").innerHTML = g;

    const bes = st.breakevens.length ? st.breakevens.map((b) => "$" + b.toFixed(2)).join(" and ") : "None";
    const np = st.netPremium;
    q("out").innerHTML = labOut([
      ["Max gain", `<span class="lab-good">${st.maxGain === Infinity ? "Unlimited" : labMoney(st.maxGain)}</span>`],
      ["Max loss", `<span class="lab-bad">${st.maxLoss === Infinity ? "Unlimited" : st.maxLoss === 0 ? "None" : labMoney(st.maxLoss)}</span>`],
      ["Breakeven" + (st.breakevens.length > 1 ? "s" : ""), bes],
      [`P/L at $${mark.toFixed(2)}`, `<span class="${mv >= 0 ? "lab-good" : "lab-bad"}">${labSigned(mv)}</span>`],
      ["Premium", np > 0 ? `You pay ${labMoney(np)} (debit)` : np < 0 ? `You collect ${labMoney(-np)} (credit)` : "$0", "wide"],
    ]);
  }

  q("strat").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    strat = b.dataset.v; params = Object.assign({}, LAB_OPT[strat].def);
    labSegSet(q("strat"), strat); buildSliders(); update();
  });
  q("mark").addEventListener("input", () => { mark = Number(q("mark").value); update(); });
  buildSliders(); update();
}

/* ---------- render: margin ---------- */

function labRenderMargin(el) {
  labCss();
  const P = "lab-margin-";
  let mode = "long", amount = 20000, pct = 100, sma = 0;
  el.innerHTML = `<div class="lab">
    ${labIntro("A margin account lets you borrow part of a purchase from the broker. Your <b>equity</b> is what you would keep if you sold everything and repaid the loan. Slide the market value and watch equity move while the loan stays fixed.")}
    ${labSeg(P + "mode", "Account type", [["long", "Long account"], ["short", "Short account"]], mode, "fill")}
    <div class="lab-sls">
      ${labSlider(P + "amt", "Purchase amount", 2000, 50000, 500, amount)}
      ${labSlider(P + "mv", "Current market value", 30, 200, 1, pct)}
    </div>
    <div id="${P}status"></div>
    <div>
      <div class="lab-stack" id="${P}stack" aria-hidden="true"><i class="eq"></i><i class="dr"></i><span class="mk" id="${P}mk1"></span><span class="mk" id="${P}mk2"></span></div>
      <div class="lab-scale" id="${P}scale"></div>
      <div class="lab-legend" id="${P}legend"></div>
    </div>
    <div>
      <p class="lab-h" id="${P}zt"></p>
      <div class="lab-zones" id="${P}zones" aria-hidden="true"><i class="z-call"></i><i class="z-rest"></i><i class="z-ok"></i><span class="dot"></span></div>
      <div class="lab-scale" id="${P}zscale"></div>
      <div class="lab-legend"><span><i style="background:var(--bad-bg);border:1px solid var(--bad)"></i>Call</span><span><i style="background:var(--gold);opacity:.6"></i>Restricted</span><span><i style="background:var(--good-bg);border:1px solid var(--good)"></i>Excess equity</span><span>Dot = now</span></div>
    </div>
    <div id="${P}out"></div>
    <p class="small" id="${P}foot"></p>
    ${labTries([
      "Long: push market value up 20%. Excess equity appears and is credited to <b>SMA</b>. Now slide back down: SMA stays put, because SMA never drops when prices fall.",
      "Slide down until the pill reads <b>Restricted</b> (equity below 50%). That is not a call. Keep going to the red zone: the <b>maintenance call</b> point is debit ÷ 0.75.",
      "Switch to <b>Short account</b>: here the account loses when the price RISES. The call point is credit ÷ 1.30, because short maintenance is 30%.",
    ])}
  </div>`;
  const q = (s) => el.querySelector("#" + P + s);

  function update() {
    const short = mode === "short";
    const mv = Math.round(amount * pct / 100);
    q("amt-o").textContent = labMoney(amount);
    q("mv-o").textContent = labMoney(mv) + " (" + pct + "%)";
    el.querySelector(`label[for="${P}amt"] span`).textContent = short ? "Short sale amount" : "Purchase amount";
    el.querySelector(`label[for="${P}mv"] span`).textContent = short ? "Current short market value (SMV)" : "Current market value (LMV)";
    const s = short ? labShortMarginState(amount, mv) : labMarginState(amount, mv);
    sma = Math.max(sma, s.excess);
    // status pill
    const pill = s.status === "call"
      ? `<span class="lab-pill bad">Maintenance call: deposit ${labMoney(s.callAmount)}</span>`
      : s.status === "restricted" ? `<span class="lab-pill warn">Restricted (equity below 50%)</span>`
        : `<span class="lab-pill good">Healthy: excess equity ${labMoney(s.excess)}</span>`;
    q("status").innerHTML = pill;
    // stacked bar, normalized to LMV (long) or CR (short)
    const total = short ? s.cr : s.lmv;
    const eqW = Math.max(0, Math.min(1, s.eq / total));
    const [eqEl, drEl] = q("stack").querySelectorAll("i");
    eqEl.style.width = (eqW * 100).toFixed(2) + "%";
    drEl.style.width = ((1 - eqW) * 100).toFixed(2) + "%";
    eqEl.textContent = eqW > 0.18 ? "EQ " + labShort(s.eq) : "";
    drEl.textContent = 1 - eqW > 0.18 ? (short ? "SMV " : "DR ") + labShort(short ? s.smv : s.dr) : "";
    // markers: equity share of the bar at the maintenance and Reg T lines
    const m1 = short ? 0.3 / 1.3 : 0.25, m2 = short ? 0.5 / 1.5 : 0.5;
    q("mk1").style.left = (m1 * 100).toFixed(2) + "%";
    q("mk2").style.left = (m2 * 100).toFixed(2) + "%";
    q("scale").innerHTML = `<span style="left:${(m1 * 100).toFixed(2)}%">${short ? "30% maint" : "25% maint"}</span><span style="left:${(m2 * 100).toFixed(2)}%">50% Reg T</span>`;
    q("legend").innerHTML = short
      ? `<span><i style="background:var(--good)"></i>Equity</span><span><i style="background:var(--muted)"></i>SMV (stock you owe)</span><span>Bar = credit balance ${labShort(s.cr)}</span>`
      : `<span><i style="background:var(--good)"></i>Equity (yours)</span><span><i style="background:var(--muted)"></i>Debit (loan)</span><span>Bar = market value</span>`;
    // zone strip on a price scale from 0 to 2x the amount
    const max = amount * 2;
    const z = q("zones").querySelectorAll("i");
    const dot = q("zones").querySelector(".dot");
    const clamp = (v) => Math.max(0, Math.min(1, v / max)) * 100;
    if (!short) {
      q("zt").textContent = "Where the market value sits";
      const a = clamp(s.callBelow), b = clamp(s.restrictedBelow);
      z[0].className = "z-call"; z[0].style.width = a + "%";
      z[1].className = "z-rest"; z[1].style.width = (b - a) + "%";
      z[2].className = "z-ok"; z[2].style.width = (100 - b) + "%";
      q("zscale").innerHTML = `<span style="left:${Math.max(6, a).toFixed(1)}%">call ${labShort(s.callBelow)}</span><span style="left:${Math.min(94, Math.max(b, a + 26)).toFixed(1)}%">50% at ${labShort(s.restrictedBelow)}</span>`;
    } else {
      q("zt").textContent = "Where the short market value sits";
      const a = clamp(s.restrictedAbove), b = clamp(s.callAbove);
      z[0].className = "z-ok"; z[0].style.width = a + "%";
      z[1].className = "z-rest"; z[1].style.width = (b - a) + "%";
      z[2].className = "z-call"; z[2].style.width = (100 - b) + "%";
      q("zscale").innerHTML = `<span style="left:${Math.max(6, Math.min(a, b - 26)).toFixed(1)}%">50% at ${labShort(s.restrictedAbove)}</span><span style="left:${Math.min(94, b).toFixed(1)}%">call ${labShort(s.callAbove)}</span>`;
    }
    dot.style.left = clamp(mv) + "%";
    // readouts
    const rows = short ? [
      ["Deposit (Reg T)", labMoney(s.deposit)],
      ["Credit (CR)", labMoney(s.cr)],
      ["SMV now", labMoney(s.smv)],
      ["Equity = CR − SMV", `<span class="${s.eq >= 0 ? "lab-good" : "lab-bad"}">${labMoney(s.eq)}</span>`],
      ["Equity %", labPct(s.eqPct)],
      ["Reg T (50% SMV)", labMoney(s.regT)],
      ["Excess equity", labMoney(s.excess)],
      ["SMA (high-water)", labMoney(sma)],
      ["Call if SMV rises above", `${labMoney(s.callAbove)} <span class="small">(CR ÷ 1.30)</span>`, "wide"],
    ] : [
      ["Deposit", labMoney(s.deposit)],
      ["Debit (DR, loan)", labMoney(s.dr)],
      ["LMV now", labMoney(s.lmv)],
      ["Equity = LMV − DR", `<span class="${s.eq >= 0 ? "lab-good" : "lab-bad"}">${labMoney(s.eq)}</span>`],
      ["Equity %", labPct(s.eqPct)],
      ["Reg T (50% LMV)", labMoney(s.regT)],
      ["Excess equity", labMoney(s.excess)],
      ["SMA (high-water)", labMoney(sma)],
      ["Buying power (2 × SMA)", labMoney(2 * sma)],
      ["Maintenance (25%)", labMoney(s.maint)],
      ["Call if LMV falls below", `${labMoney(s.callBelow)} <span class="small">(DR ÷ 0.75)</span>`, "wide"],
    ];
    q("out").innerHTML = labOut(rows);
    const minNote = s.deposit !== amount * 0.5
      ? ` Small trade: the $2,000 FINRA minimum applies${!short && amount <= 2000 ? " (pay in full when the purchase is $2,000 or less)" : ""}.` : "";
    q("foot").textContent = (short
      ? "Short sale: deposit 50% of the sale, so CR = 150% of proceeds. FINRA maintenance is 30% of SMV for stock at $5 or more; firms may require more."
      : "Long purchase: deposit the 50% Reg T requirement and borrow the rest. FINRA maintenance is 25% of LMV; firms may set a higher house minimum. Restricted accounts can still trade, but a sale releases only 50% of proceeds.") + minNote;
  }

  q("mode").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    mode = b.dataset.v; sma = 0; pct = 100; q("mv").value = 100; labSegSet(q("mode"), mode); update();
  });
  q("amt").addEventListener("input", () => { amount = Number(q("amt").value); sma = 0; update(); });
  q("mv").addEventListener("input", () => { pct = Number(q("mv").value); update(); });
  update();
}

/* ---------- render: bond seesaw ---------- */

function labRenderBond(el) {
  labCss();
  const P = "lab-bond-";
  let cpn = 6, mkt = 5, yrs = 10;
  el.innerHTML = `<div class="lab">
    ${labIntro("A bond's coupon is fixed when it is issued. When market rates move, the price adjusts so a new buyer earns the market rate. Price and yield sit on opposite ends of a seesaw.")}
    <div class="lab-sls">
      ${labSlider(P + "cpn", "Coupon rate (fixed)", 1, 10, 0.25, cpn)}
      ${labSlider(P + "mkt", "Market rate (= YTM)", 1, 10, 0.25, mkt)}
      ${labSlider(P + "yrs", "Years to maturity", 1, 30, 1, yrs)}
    </div>
    <svg class="lab-svg" id="${P}saw" viewBox="0 0 340 128" role="img" aria-label="Seesaw of price versus yield"></svg>
    <div id="${P}out"></div>
    <div><p class="lab-h">Yield order</p><div class="lab-yo" id="${P}yo"></div></div>
    <div><p class="lab-h">Price vs market rate</p>
    <svg class="lab-svg" id="${P}spark" viewBox="0 0 340 150" role="img" aria-label="Price versus market rate"></svg></div>
    <p class="small">Par $1,000, coupons paid every six months, priced on a coupon date.</p>
    ${labTries([
      "Set the market rate above the coupon: the bond sells at a <b>discount</b> and the order flips to nominal &lt; CY &lt; YTM. Below the coupon it is a <b>premium</b>: nominal &gt; CY &gt; YTM.",
      "Keep rates the same and move maturity from 2 to 30 years. The longer bond's price swings far more for the same rate change: longer maturity = more interest-rate risk.",
      "Make coupon and market rate equal: price is exactly $1,000 (par) and all three yields match.",
    ])}
  </div>`;
  const q = (s) => el.querySelector("#" + P + s);
  // static seesaw parts; the plank group rotates
  q("saw").innerHTML = `
    <polygon class="f-mu" points="170,74 150,116 190,116"/>
    <rect class="f-sunk" x="40" y="116" width="260" height="6" rx="3"/>
    <g class="lab-seesaw-plank" id="${P}plank">
      <rect class="f-ink" x="22" y="68" width="296" height="10" rx="5"/>
      <rect class="f-c" x="14" y="30" width="96" height="38" rx="9"/>
      <text x="62" y="45" text-anchor="middle" style="fill: var(--surface)" class="t-sm t-b">PRICE</text>
      <text x="62" y="61" text-anchor="middle" style="fill: var(--surface)" class="t-b" id="${P}pv"></text>
      <rect class="f-gold" x="230" y="30" width="96" height="38" rx="9"/>
      <text x="278" y="45" text-anchor="middle" style="fill: var(--ink)" class="t-sm t-b">YIELD</text>
      <text x="278" y="61" text-anchor="middle" style="fill: var(--ink)" class="t-b" id="${P}yv"></text>
    </g>
    <text class="t-mu t-sm" x="170" y="14" text-anchor="middle" id="${P}cap"></text>`;

  function update() {
    q("cpn-o").textContent = cpn.toFixed(2) + "%";
    q("mkt-o").textContent = mkt.toFixed(2) + "%";
    q("yrs-o").textContent = yrs + (yrs === 1 ? " year" : " years");
    const s = labBondStats(cpn, mkt, yrs);
    const ang = Math.max(-16, Math.min(16, -(mkt - cpn) * 4)); // yield up => yield end rises, price end drops
    q("plank").style.transform = `rotate(${ang}deg)`;
    q("pv").textContent = labMoney(s.price, 0);
    q("yv").textContent = mkt.toFixed(2) + "%";
    q("cap").textContent = s.kind === "par" ? "Balanced: coupon = market rate" : mkt > cpn ? "Market rate above coupon: price drops" : "Market rate below coupon: price rises";
    const up = labBondPrice(cpn, Math.min(mkt + 1, 30), yrs), chg = up - s.price;
    const kindPill = s.kind === "premium" ? `<span class="lab-pill good">Premium</span>` : s.kind === "discount" ? `<span class="lab-pill bad">Discount</span>` : `<span class="lab-pill c">Par</span>`;
    q("out").innerHTML = labOut([
      ["Price", labMoney(s.price, 2)],
      ["Trades at", kindPill],
      ["Annual coupon", labMoney(cpn * 10, 2)],
      ["Current yield", labPct(s.cy, 2)],
      ["YTM", labPct(s.ytm, 2)],
      ["If rates rise 1%", `<span class="lab-bad">${labMoney(chg, 2)}</span> <span class="small">(${(chg / s.price * 100).toFixed(1)}%)</span>`],
    ]);
    // yield ordering
    const items = [["Nominal", s.nominal], ["CY", s.cy], ["YTM", s.ytm]];
    const sep = s.kind === "par" ? "=" : s.kind === "premium" ? "&gt;" : "&lt;";
    q("yo").innerHTML = items.map(([n, v], i) => `<span class="k${(s.kind === "premium" && i === 0) || (s.kind === "discount" && i === 2) ? " hi" : ""}">${n} ${labPct(v, 2)}</span>`).join(`<span>${sep}</span>`) +
      `<span class="small" style="flex-basis:100%">${s.kind === "premium" ? "Premium: the coupon is the highest yield; YTM is lowest because you lose the premium at maturity." : s.kind === "discount" ? "Discount: YTM is highest because you also gain the discount at maturity." : "At par every yield is the same."}</span>`;
    // sparkline: price vs market rate 1%..10%, chosen maturity (solid) vs 2 years (dashed)
    const W = 340, H = 150, L = 46, R = 12, T = 12, B = 24;
    const rates = []; for (let r = 1; r <= 10.0001; r += 0.25) rates.push(r);
    const cur = rates.map((r) => labBondPrice(cpn, r, yrs)), two = rates.map((r) => labBondPrice(cpn, r, 2));
    const all = cur.concat(two, [1000]);
    let lo = Math.min(...all), hi = Math.max(...all); const pd = (hi - lo) * 0.08; lo -= pd; hi += pd;
    const sx = (r) => L + (r - 1) / 9 * (W - L - R), sy = (p) => T + (hi - p) / (hi - lo) * (H - T - B);
    const line = (arr) => arr.map((p, i) => `${sx(rates[i]).toFixed(1)},${sy(p).toFixed(1)}`).join(" ");
    let g = `<line class="ln" x1="${L}" x2="${W - R}" y1="${sy(1000).toFixed(1)}" y2="${sy(1000).toFixed(1)}" stroke-width="1" stroke-dasharray="3 3"/>` +
      `<text class="t-mu t-sm" x="${L - 5}" y="${(sy(1000) + 4).toFixed(1)}" text-anchor="end">$1,000</text>` +
      `<text class="t-mu t-sm" x="${L - 5}" y="${(T + 8).toFixed(1)}" text-anchor="end">${labShort(hi)}</text>` +
      `<text class="t-mu t-sm" x="${L - 5}" y="${(H - B).toFixed(1)}" text-anchor="end">${labShort(lo)}</text>`;
    [1, 4, 7, 10].forEach((r) => { g += `<text class="t-mu t-sm" x="${sx(r).toFixed(1)}" y="${H - 8}" text-anchor="middle">${r}%</text>`; });
    g += `<polyline class="ln-mu" points="${line(two)}" stroke-width="2" stroke-dasharray="5 4"/>` +
      `<polyline class="ln-c" points="${line(cur)}" stroke-width="3" stroke-linejoin="round"/>` +
      `<circle class="f-c" cx="${sx(mkt).toFixed(1)}" cy="${sy(s.price).toFixed(1)}" r="5.5"/>`;
    const tx = sx(1.2), firstCur = sy(cur[0]), firstTwo = sy(two[0]);
    g += `<text class="t-c t-sm" x="${(tx + 4).toFixed(1)}" y="${(firstCur < firstTwo ? firstCur - 6 : firstCur + 14).toFixed(1)}">${yrs} yr</text>`;
    if (yrs !== 2) g += `<text class="t-mu t-sm" x="${(W - R - 4).toFixed(1)}" y="${(sy(two[two.length - 1]) - 6).toFixed(1)}" text-anchor="end">2 yr</text>`;
    q("spark").innerHTML = g;
  }
  q("cpn").addEventListener("input", () => { cpn = Number(q("cpn").value); update(); });
  q("mkt").addEventListener("input", () => { mkt = Number(q("mkt").value); update(); });
  q("yrs").addEventListener("input", () => { yrs = Number(q("yrs").value); update(); });
  update();
}

/* ---------- render: orders ---------- */

function labRenderOrders(el) {
  labCss();
  const P = "lab-orders-";
  let market = 50, price = 45, orders = [], path = null, timer = null, nextId = 1;
  const LO = 20, HI = 80, STEPS = 48;
  el.innerHTML = `<div class="lab">
    ${labIntro("Limit orders name the worst price you will accept. Stop orders wait until the market reaches a price, then become market orders. Memory trick <b>BLiSS</b>: <b>B</b>uy <b>Li</b>mits and <b>S</b>ell <b>S</b>tops go below the market; sell limits and buy stops go above.")}
    <div class="lab-sls">
      ${labSlider(P + "mkt", "Current market price", 30, 70, 0.5, market)}
      ${labSlider(P + "px", "Order price", 25, 75, 0.5, price)}
    </div>
    <div class="lab-place" role="group" aria-label="Place an order at the order price">
      <button type="button" class="b" data-t="buy-limit">Buy limit</button>
      <button type="button" class="s" data-t="sell-limit">Sell limit</button>
      <button type="button" class="b" data-t="buy-stop">Buy stop</button>
      <button type="button" class="s" data-t="sell-stop">Sell stop</button>
    </div>
    <div id="${P}msg" aria-live="polite"></div>
    <svg class="lab-svg" id="${P}chart" viewBox="0 0 340 220" role="img" aria-label="Price path with orders"></svg>
    <div class="lab-legend"><span><i style="background:var(--good)"></i>Buy order</span><span><i style="background:var(--bad)"></i>Sell order</span><span>Solid = limit, dashed = stop</span></div>
    <ul class="lab-list" id="${P}list"></ul>
    <div class="lab-btns">
      <button type="button" class="btn" id="${P}sim">Simulate price path</button>
      <button type="button" class="btn ghost" id="${P}clear">Clear</button>
    </div>
    ${labTries([
      "Place a <b>buy limit</b> above the market. It warns you: a buy limit above the market is marketable and would fill right away. Buy limits belong below.",
      "Set a <b>sell stop</b> a few dollars under the market (the classic way to protect a long position), then simulate. When it triggers it becomes a market order, so the fill can be worse than the stop.",
      "Short sellers protect themselves with a <b>buy stop</b> above the market. Place one and simulate a few paths.",
    ])}
  </div>`;
  const q = (s) => el.querySelector("#" + P + s);
  let lo = 35, hi = 65; // visible price window, recomputed from market, orders and path
  const sy = (p) => 26 + (hi - p) / (hi - lo) * (220 - 26 - 28);
  const sx = (t) => 40 + t / STEPS * (340 - 40 - 52);

  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function draw(shown) {
    const W = 340;
    const m0 = path ? path[0] : market;
    const vals = [m0, ...orders.map((o) => o.price), ...(path || [])];
    lo = Math.floor((Math.min(...vals) - 3) / 5) * 5; hi = Math.ceil((Math.max(...vals) + 3) / 5) * 5;
    if (hi - lo < 20) { const mid = (hi + lo) / 2; lo = Math.floor((mid - 10) / 5) * 5; hi = lo + 20; }
    let g = "";
    const gs = hi - lo > 30 ? 10 : 5;
    for (let p = Math.ceil(lo / gs) * gs; p <= hi; p += gs) {
      g += `<line class="ln" x1="40" x2="${W - 52}" y1="${sy(p).toFixed(1)}" y2="${sy(p).toFixed(1)}" stroke-width="1"/>` +
        `<text class="t-mu t-sm" x="35" y="${(sy(p) + 4).toFixed(1)}" text-anchor="end">$${p}</text>`;
    }
    g += `<text class="t-mu t-sm" x="${(40 + W - 52) / 2}" y="214" text-anchor="middle">Time →</text>`;
    const res = path ? labSimOrders(orders, path.slice(0, shown)) : null;
    const labelYs = [];
    orders.forEach((o, i) => {
      const d = LAB_ORD[o.type], y = sy(o.price), cls = d.buy ? "ln-good" : "ln-bad";
      g += `<line class="${cls}" x1="40" x2="${W - 52}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke-width="2" ${d.stop ? 'stroke-dasharray="6 4"' : ""}/>`;
      let ly = y + 4; while (labelYs.some((v) => Math.abs(v - ly) < 11)) ly += 11; labelYs.push(ly);
      g += `<text class="${d.buy ? "t-good" : "t-bad"} t-sm" x="${W - 48}" y="${ly.toFixed(1)}">${d.short} ${o.price.toFixed(1)}</text>`;
      if (res && res[i].filled) {
        g += `<circle class="${d.buy ? "f-good" : "f-bad"}" cx="${sx(res[i].step).toFixed(1)}" cy="${sy(res[i].fill).toFixed(1)}" r="6"/>` +
          `<circle class="f-surf" cx="${sx(res[i].step).toFixed(1)}" cy="${sy(res[i].fill).toFixed(1)}" r="2.4"/>`;
      }
    });
    if (path) {
      const pts = path.slice(0, shown).map((p, t) => `${sx(t).toFixed(1)},${sy(p).toFixed(1)}`).join(" ");
      g += `<polyline class="ln-ink" points="${pts}" stroke-width="2.2" stroke-linejoin="round"/>`;
      const last = path[shown - 1];
      g += `<circle class="f-ink" cx="${sx(shown - 1).toFixed(1)}" cy="${sy(last).toFixed(1)}" r="4"/>`;
    } else {
      g += `<line class="ln-ink" x1="40" x2="${W - 52}" y1="${sy(market).toFixed(1)}" y2="${sy(market).toFixed(1)}" stroke-width="1.5" stroke-dasharray="1 3"/>` +
        `<circle class="f-ink" cx="40" cy="${sy(market).toFixed(1)}" r="5"/>`;
    }
    g += `<text class="t-b t-sm" x="40" y="12">Start $${m0.toFixed(2)}${path ? " · now $" + path[shown - 1].toFixed(2) : ""}</text>`;
    q("chart").innerHTML = g;
    // list
    q("list").innerHTML = orders.length ? orders.map((o, i) => {
      const d = LAB_ORD[o.type], chk = labOrderCheck(o.type, o.price, path ? path[0] : market);
      let st = chk.ok ? `<span class="small">waiting (${d.side} market)</span>` : `<span class="lab-bad small">wrong side: fills at once</span>`;
      if (res) {
        const r = res[i];
        if (r.filled) st = d.stop
          ? `<span class="lab-good small">${r.immediate ? "triggered at once" : "triggered"}, market fill $${r.fill.toFixed(2)}</span>`
          : `<span class="lab-good small">filled $${r.fill.toFixed(2)}${r.immediate ? " at once" : ""}</span>`;
        else if (shown >= path.length) st = `<span class="small">not reached: still open</span>`;
      }
      return `<li><span><b class="${d.buy ? "lab-good" : "lab-bad"}">${d.name}</b> $${o.price.toFixed(2)}<br>${st}</span><button type="button" class="lab-x" data-i="${o.id}" aria-label="Remove ${d.name} at $${o.price.toFixed(2)}">×</button></li>`;
    }).join("") : `<li><span class="small">No orders yet. Pick an order price and tap an order type.</span></li>`;
  }
  function resetPath() { stopTimer(); path = null; q("sim").disabled = false; }
  function genPath() {
    const out = [market]; let p = market;
    const drift = (Math.random() - 0.5) * 0.5;
    for (let t = 1; t <= STEPS; t++) {
      let step = drift + (Math.random() + Math.random() + Math.random() - 1.5) * 2.2;
      if (Math.random() < 0.06) step += (Math.random() < 0.5 ? -1 : 1) * 3; // occasional gap
      p = Math.max(LO + 1, Math.min(HI - 1, p + step));
      out.push(Math.round(p * 100) / 100);
    }
    return out;
  }
  q("mkt").addEventListener("input", () => { market = Number(q("mkt").value); q("mkt-o").textContent = "$" + market.toFixed(2); resetPath(); draw(0); });
  q("px").addEventListener("input", () => { price = Number(q("px").value); q("px-o").textContent = "$" + price.toFixed(2); });
  el.querySelector(".lab-place").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    resetPath();
    const type = b.dataset.t, d = LAB_ORD[type], chk = labOrderCheck(type, price, market);
    if (orders.length >= 6) orders.shift();
    orders.push({ id: nextId++, type, price });
    const where = d.side === "below" ? "below" : "above";
    q("msg").innerHTML = chk.ok
      ? `<div class="lab-okmsg"><b>${d.name} at $${price.toFixed(2)}</b> is correctly ${where} the market. ${d.stop ? "It sleeps until the market trades at or through $" + price.toFixed(2) + ", then becomes a market order." : "It fills only at $" + price.toFixed(2) + " or better."}</div>`
      : `<div class="lab-warn"><b>Wrong side.</b> A ${d.name.toLowerCase()} belongs ${where} the market ($${market.toFixed(2)}). At $${price.toFixed(2)} it would ${d.stop ? "trigger" : "execute"} immediately.</div>`;
    draw(0);
  });
  q("list").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]"); if (!b) return;
    orders = orders.filter((o) => o.id !== Number(b.dataset.i)); resetPath(); draw(0);
  });
  q("clear").addEventListener("click", () => { orders = []; resetPath(); q("msg").innerHTML = ""; draw(0); });
  q("sim").addEventListener("click", () => {
    stopTimer(); path = genPath();
    if (labReduced()) { draw(path.length); return; }
    let shown = 1; q("sim").disabled = true; draw(shown);
    timer = setInterval(() => {
      shown++; draw(shown);
      if (shown >= path.length) { stopTimer(); q("sim").disabled = false; }
    }, 70);
  });
  q("mkt-o").textContent = "$" + market.toFixed(2);
  q("px-o").textContent = "$" + price.toFixed(2);
  draw(0);
  return () => stopTimer();
}

/* ---------- render: business cycle ---------- */

const LAB_CYCLE = {
  expansion: { name: "Expansion", what: "Output grows, hiring picks up, consumers spend and profits rise.",
    econ: "GDP rising, unemployment falling, inflation starting to build late in the run.",
    rates: "Low at first, then rising as demand for credit grows.",
    fed: "Accommodative early. Late in an expansion the Fed leans toward tightening to keep inflation in check.",
    sectors: "Cyclicals lead: consumer discretionary, industrials, materials, technology, financials.", tool: "neutral" },
  peak: { name: "Peak", what: "The economy runs at full speed: tight labor market, strong demand, prices rising fastest.",
    econ: "GDP growth topping out, unemployment at its low, inflation high.",
    rates: "Highest of the cycle.",
    fed: "Tightening: sell securities in open market operations, raise the fed funds target and discount rate.",
    sectors: "Cyclicals start to stall; investors rotate toward defensives.", tool: "tight" },
  contraction: { name: "Contraction", what: "Output shrinks, layoffs rise, spending and profits fall. Two straight quarters of falling real GDP is the textbook recession.",
    econ: "GDP falling, unemployment rising, inflation cooling.",
    rates: "Falling as credit demand drops and the Fed eases.",
    fed: "Easing: buy securities in open market operations, cut the fed funds target and discount rate.",
    sectors: "Defensives hold up best: consumer staples, utilities, health care.", tool: "easy" },
  trough: { name: "Trough", what: "The bottom. Activity stops falling; the recovery has not started yet.",
    econ: "GDP at its low, unemployment at its high, inflation low.",
    rates: "Lowest of the cycle.",
    fed: "Easy money stays in place to restart borrowing and spending.",
    sectors: "Investors start buying cyclicals again ahead of the recovery (stocks are a leading indicator).", tool: "easy" },
};
const LAB_IND = {
  leading: { name: "Leading", sub: "change BEFORE the economy turns",
    ex: ["Stock prices (S&P 500)", "Building permits", "New orders for durable and consumer goods", "Average weekly hours, manufacturing", "Initial unemployment claims", "Money supply (M2)", "Consumer expectations", "Yield-curve spread"] },
  coincident: { name: "Coincident", sub: "move WITH the economy",
    ex: ["Nonfarm payrolls (employment)", "Personal income", "Industrial production", "Manufacturing and trade sales", "GDP"] },
  lagging: { name: "Lagging", sub: "change AFTER the economy turns",
    ex: ["Average duration of unemployment", "Prime rate", "Outstanding business loans", "Consumer price index for services", "Labor cost per unit of output", "Consumer credit to income ratio", "Inventories to sales ratio"] },
};

function labRenderCycle(el) {
  labCss();
  const P = "lab-cycle-";
  let phase = "expansion", ind = "leading";
  // curve: real GDP over time, one full wave on a rising trend
  const X0 = 14, X1 = 326, span = 2 * Math.PI + 0.6, th0 = -Math.PI / 2 + 0.5;
  const yAt = (x) => 92 - 44 * Math.sin(th0 + (x - X0) / (X1 - X0) * span) - (x - X0) * 0.05;
  const xAt = (th) => X0 + (th - th0) / span * (X1 - X0);
  const xPeak = xAt(Math.PI / 2), xTrough = xAt(3 * Math.PI / 2);
  const seg = (a, b) => { let d = ""; for (let x = a; x <= b + 0.01; x += 3) d += (d ? " L" : "M") + x.toFixed(1) + " " + yAt(Math.min(x, b)).toFixed(1); return d; };
  el.innerHTML = `<div class="lab">
    ${labIntro("The economy grows in waves around a long-term upward trend. Each phase has its own pattern of jobs, prices, interest rates and Federal Reserve policy. Tap a phase.")}
    ${labSeg(P + "seg", "Cycle phase", Object.keys(LAB_CYCLE).map((k) => [k, LAB_CYCLE[k].name]), phase, "fill")}
    <svg class="lab-svg" id="${P}svg" viewBox="0 0 340 170" role="group" aria-label="Business cycle curve"></svg>
    <div class="lab-detail" id="${P}detail" aria-live="polite"></div>
    <div class="lab-detail" id="${P}fed"></div>
    <p class="lab-h">Economic indicators</p>
    ${labSeg(P + "ind", "Indicator type", Object.keys(LAB_IND).map((k) => [k, LAB_IND[k].name]), ind, "fill")}
    <div id="${P}indout"></div>
    ${labTries([
      "Tap <b>Contraction</b>: the Fed eases by BUYING securities, which adds bank reserves and pushes rates down. Tap <b>Peak</b> to see the opposite.",
      "Compare the sectors at Peak and Contraction. Utilities, staples and health care are <b>defensive</b>: people buy them in any economy.",
      "Under Indicators, find where stock prices sit (leading) and where the prime rate sits (lagging). That pairing is a favorite exam question.",
    ])}
  </div>`;
  const q = (s) => el.querySelector("#" + P + s);

  function drawCurve() {
    const parts = [
      ["expansion", seg(X0, xPeak - 14)], ["peak", seg(xPeak - 14, xPeak + 14)],
      ["contraction", seg(xPeak + 14, xTrough - 14)], ["trough", seg(xTrough - 14, xTrough + 14)], ["expansion", seg(xTrough + 14, X1)],
    ];
    let g = `<line class="ln" x1="${X0}" y1="${(92 + 0).toFixed(1)}" x2="${X1}" y2="${(92 - (X1 - X0) * 0.05).toFixed(1)}" stroke-width="1.5" stroke-dasharray="5 4"/>` +
      `<text class="t-mu t-sm" x="${X1}" y="164" text-anchor="end">dashed = long-term trend</text>` +
      `<text class="t-mu t-sm" x="${X0}" y="164">Time →</text><text class="t-mu t-sm" x="${X0}" y="12">Real GDP</text>`;
    parts.forEach(([k, d], i) => {
      const on = k === phase;
      g += `<path d="${d}" class="${on ? "ln-c" : "ln-mu"}" stroke-width="${on ? 7 : 4}" stroke-linecap="round" fill="none"/>` +
        `<path d="${d}" class="lab-tap" data-p="${k}" stroke="transparent" stroke-width="26" fill="none" tabindex="0" role="button" aria-label="${LAB_CYCLE[k].name}"/>`;
    });
    const lab = (x, y, k, anchor) => `<text class="${k === phase ? "t-c" : "t-mu"} t-sm" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor || "middle"}" style="pointer-events:none">${LAB_CYCLE[k].name}</text>`;
    g += lab(xPeak, yAt(xPeak) - 12, "peak") + lab(xTrough, yAt(xTrough) + 22, "trough");
    g += lab(xPeak - 66, yAt(xPeak - 50) + 2, "expansion", "end") + lab((xPeak + xTrough) / 2 + 12, yAt((xPeak + xTrough) / 2), "contraction", "start");
    q("svg").innerHTML = g;
  }
  function update() {
    labSegSet(q("seg"), phase); drawCurve();
    const c = LAB_CYCLE[phase];
    q("detail").innerHTML = `<h4>${c.name}</h4><p>${c.what}</p><dl>
      <div><dt>Economy</dt><dd>${c.econ}</dd></div>
      <div><dt>Interest rates</dt><dd>${c.rates}</dd></div>
      <div><dt>The Fed</dt><dd>${c.fed}</dd></div>
      <div><dt>Sectors</dt><dd>${c.sectors}</dd></div></dl>`;
    const hi = (k) => (c.tool === k ? ' style="color: var(--c)"' : "");
    q("fed").innerHTML = `<h4>Fed toolkit: open market operations</h4><dl>
      <div><dt${hi("easy")}>Easing (loose money)</dt><dd>The Fed <b>buys</b> Treasuries. Banks get more reserves to lend, the fed funds rate falls, borrowing gets cheaper, and bond prices rise.</dd></div>
      <div><dt${hi("tight")}>Tightening (tight money)</dt><dd>The Fed <b>sells</b> Treasuries. Reserves drain from banks, rates rise, borrowing slows, and inflation cools.</dd></div>
      <div><dt>Other tools</dt><dd>Discount rate (what the Fed charges banks), reserve requirements (0% since March 2020) and interest on reserve balances. The FOMC runs open market operations, the tool used most.</dd></div></dl>`;
    labSegSet(q("ind"), ind);
    const I = LAB_IND[ind];
    q("indout").innerHTML = `<p class="lab-note"><b>${I.name}</b> indicators ${I.sub}.</p><ul class="lab-list">${I.ex.map((x) => `<li><span>${x}</span></li>`).join("")}</ul>`;
  }
  q("seg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { phase = b.dataset.v; update(); } });
  q("ind").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { ind = b.dataset.v; update(); } });
  q("svg").addEventListener("click", (e) => { const t = e.target.closest("[data-p]"); if (t) { phase = t.dataset.p; update(); } });
  q("svg").addEventListener("keydown", (e) => {
    const t = e.target.closest("[data-p]");
    if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); phase = t.dataset.p; update(); const n = q("svg").querySelector(`[data-p="${phase}"]`); if (n) n.focus(); }
  });
  update();
}

/* ---------- render: Medicare ---------- */

const LAB_MED = {
  A: { name: "Part A", tag: "Hospital insurance", who: "Federal government (Original Medicare)",
    covers: "Inpatient hospital stays, skilled nursing facility care after a qualifying 3-day inpatient stay, hospice, and some home health care.",
    cost: "Premium-free for most people who (or whose spouse) worked 40 quarters (10 years) paying Medicare tax. A deductible applies per benefit period.",
    tip: "Part A does NOT cover long-term custodial care. That gap is why long-term care insurance exists." },
  B: { name: "Part B", tag: "Medical insurance", who: "Federal government (Original Medicare)",
    covers: "Doctor visits, outpatient care, preventive services, lab tests and durable medical equipment.",
    cost: "Monthly premium: standard $202.90 in 2026 and $209.40 in 2027 (CMS); higher earners pay more (IRMAA). After the yearly deductible you usually pay 20% coinsurance, with no out-of-pocket cap.",
    tip: "Open-ended 20% coinsurance is the gap Medigap was built to fill." },
  C: { name: "Part C", tag: "Medicare Advantage", who: "Private insurers approved by Medicare",
    covers: "Replaces Original Medicare: bundles everything in Parts A and B, usually includes Part D drug coverage, and often adds extras such as dental or vision.",
    cost: "You still pay the Part B premium, plus any plan premium. Plans use networks and must cap yearly out-of-pocket costs.",
    tip: "You cannot use a Medigap policy with Medicare Advantage, and it is illegal to sell one to someone you know is enrolled in Part C." },
  D: { name: "Part D", tag: "Prescription drugs", who: "Private insurers approved by Medicare",
    covers: "Outpatient prescription drugs. Added to Original Medicare as a stand-alone plan, or built into most Advantage plans.",
    cost: "Out-of-pocket drug costs are capped at $2,100 for 2026. Enroll when first eligible or face a lifetime late-enrollment penalty.",
    tip: "Medigap policies sold today do not cover drugs, so Original Medicare users add Part D." },
  G: { name: "Medigap", tag: "Medicare Supplement", who: "Private insurers, standardized plans (lettered A through N)",
    covers: "Pays some or all of the gaps Original Medicare leaves: deductibles, coinsurance and copays. Works ONLY alongside Original Medicare (A + B).",
    cost: "Its own monthly premium. Best time to buy is the 6-month Medigap open enrollment that starts the month you are 65 or older and enrolled in Part B: no medical underwriting then.",
    tip: "Same letter = same benefits from every insurer; only price and service differ. Not usable with Part C." },
};

function labRenderMedicare(el) {
  labCss();
  const P = "lab-medicare-";
  let sel = "A";
  const tile = (k, cls) => `<button type="button" class="lab-tile ${cls || ""}" data-k="${k}" id="${P}t-${k}" aria-pressed="${k === sel}"><b>${LAB_MED[k].name}</b><span>${LAB_MED[k].tag}</span></button>`;
  el.innerHTML = `<div class="lab">
    ${labIntro("Medicare is federal health insurance for people 65 and older (and some younger people with disabilities). There are two main paths: <b>Original Medicare</b> from the government, or a private <b>Medicare Advantage</b> plan. Tap any box.")}
    <div class="lab-med">
      <div class="lab-path"><b>Path 1: Original Medicare</b>
        <div class="lab-tiles">${tile("A")}${tile("B")}</div>
        <div class="lab-or">PLUS, FROM PRIVATE INSURERS</div>
        <div class="lab-tiles">${tile("D")}${tile("G")}</div>
      </div>
      <div class="lab-or">OR</div>
      <div class="lab-path"><b>Path 2: Medicare Advantage</b>
        <div class="lab-tiles">${tile("C", "span")}
          <div class="lab-tile no span" aria-hidden="true"><b>Medigap</b><span>Cannot be paired with Part C</span></div></div>
      </div>
    </div>
    <div class="lab-detail" id="${P}detail" aria-live="polite"></div>
    ${labTries([
      "Tap <b>Medigap</b>: it supplements Original Medicare (A + B) only. Tap <b>Part C</b> to see why the two never mix.",
      "Memory hook: <b>A</b> = hospitAl (Admitted), <b>B</b> = doctors (Bills), <b>C</b> = Choice of a private plan, <b>D</b> = Drugs.",
      "Compare who provides each part: A and B come from the government; C, D and Medigap come from private insurers.",
    ])}
  </div>`;
  const q = (s) => el.querySelector("#" + P + s);
  function update() {
    el.querySelectorAll(".lab-tile[data-k]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.k === sel)));
    const m = LAB_MED[sel];
    q("detail").innerHTML = `<h4>${m.name}: ${m.tag}</h4><dl>
      <div><dt>Covers</dt><dd>${m.covers}</dd></div>
      <div><dt>Provided by</dt><dd>${m.who}</dd></div>
      <div><dt>Cost</dt><dd>${m.cost}</dd></div>
      <div><dt>Exam tip</dt><dd>${m.tip}</dd></div></dl>`;
  }
  el.querySelector(".lab-med").addEventListener("click", (e) => { const b = e.target.closest("button[data-k]"); if (b) { sel = b.dataset.k; update(); } });
  update();
}

/* ---------- render: account ownership ---------- */

const LAB_ACC_Q = {
  start: { q: "Who will own the account?", a: [
    ["One adult", "Just me", "one"], ["Two or more people", "Spouses, partners, relatives", "married"],
    ["A child under 18", "A gift to a minor", "R:utma"], ["Assets governed by a trust document", "A trustee manages for beneficiaries", "R:trust"]] },
  one: { q: "When you die, should it pass straight to someone you name, skipping probate?", a: [
    ["Yes, name a beneficiary", "", "R:tod"], ["No, let my will or estate handle it", "", "R:indiv"]] },
  married: { q: "Are the owners married and living in a community property state?", note: "Colorado is NOT a community property state.", a: [
    ["Yes, a community property state", "AZ, CA, ID, LA, NV, NM, TX, WA, WI", "R:cp"], ["No", "", "surv"]] },
  surv: { q: "When one owner dies, who should get that owner's share?", a: [
    ["The surviving owner(s), automatically", "", "R:jtwros"], ["The deceased owner's own estate or heirs", "Shares can also be unequal", "R:tic"]] },
};
const LAB_ACC_R = {
  indiv: { name: "Individual account", own: "One owner makes every decision.",
    death: "The account is frozen and goes into the owner's estate. It passes through probate under the will (or state law if there is no will).",
    tip: "Simplest registration; probate is the downside." },
  tod: { name: "Individual with TOD", own: "One owner keeps full control. The named Transfer on Death beneficiary has no rights while the owner is alive.",
    death: "Assets pass directly to the named beneficiary, avoiding probate. They are still part of the taxable estate.",
    tip: "TOD skips probate, not estate tax. The owner can change the beneficiary at any time." },
  jtwros: { name: "Joint Tenants with Right of Survivorship (JTWROS)", own: "Two or more owners, each with an equal, undivided interest. Any owner can trade; checks go to all named owners.",
    death: "The deceased owner's share passes automatically to the surviving owner(s), outside of probate. The will does not control it.",
    tip: "Most common for spouses. Survivorship beats the will." },
  tic: { name: "Tenants in Common (TIC)", own: "Two or more owners; each owns a stated percentage, which can be unequal.",
    death: "The deceased owner's share goes to their own estate (and their heirs), not to the other owners. The account continues for the survivors' shares.",
    tip: "TIC = no survivorship. Think business partners or unequal investors." },
  cp: { name: "Community property", own: "Married couples in community property states. Property acquired during the marriage is owned 50/50.",
    death: "The surviving spouse keeps their own half. The deceased spouse's half passes by will or estate, though some states allow a survivorship version.",
    tip: "Nine states, not Colorado: AZ, CA, ID, LA, NV, NM, TX, WA, WI (Alaska allows it by agreement)." },
  utma: { name: "UTMA / UGMA custodial account", own: "One custodian manages for one minor, using the minor's Social Security number. The gift is irrevocable and the assets belong to the child.",
    death: "If the minor dies, assets go to the minor's estate. If the custodian dies, a successor custodian is appointed. At the age of majority set by state law (21 under Colorado's UTMA) the child takes control.",
    tip: "One custodian, one minor. No margin and no short sales. UTMA allows more kinds of property than the older UGMA." },
  trust: { name: "Trust account", own: "The trustee manages the assets under the written trust agreement for the beneficiaries. The firm keeps a copy of the trust document showing who has authority.",
    death: "A living trust continues or distributes under the trust document when the grantor dies, generally avoiding probate.",
    tip: "The trust document, not the account form, decides who controls and who inherits." },
};

function labRenderAccounts(el) {
  labCss();
  const P = "lab-accounts-";
  let node = "start", trail = [];
  el.innerHTML = `<div class="lab">
    ${labIntro("How an account is registered decides who can trade it and, more importantly, what happens when an owner dies. Answer a few questions to find the right registration.")}
    <div class="lab-crumbs" id="${P}crumbs"></div>
    <div id="${P}step" aria-live="polite"></div>
    <details><summary>Compare all registrations</summary>
      <table><thead><tr><th>Registration</th><th>At death</th></tr></thead><tbody>
      ${Object.values(LAB_ACC_R).map((r) => `<tr><td><b>${r.name}</b></td><td>${r.death.split(". ")[0]}.</td></tr>`).join("")}
      </tbody></table></details>
    ${labTries([
      "Pick two owners, not community property, then compare the two answers: <b>JTWROS</b> passes to the survivor, <b>TIC</b> passes to the deceased owner's estate.",
      "Choose one adult, then add a beneficiary: <b>TOD</b> avoids probate but not estate taxes.",
      "Choose a child under 18: one custodian, one minor, irrevocable gift, minor's Social Security number.",
    ])}
  </div>`;
  const q = (s) => el.querySelector("#" + P + s);
  function update() {
    q("crumbs").innerHTML = trail.map((t) => `<span>${esc(t)}</span>`).join("");
    if (node.startsWith("R:")) {
      const r = LAB_ACC_R[node.slice(2)];
      q("step").innerHTML = `<div class="lab-res"><h4>${r.name}</h4><p><b>Ownership.</b> ${r.own}</p>
        <p class="death"><b>When an owner dies:</b> ${r.death}</p><p class="small">Exam tip: ${r.tip}</p>
        <div class="lab-btns"><button type="button" class="btn ghost" id="${P}back">Back</button><button type="button" class="btn" id="${P}restart">Start over</button></div></div>`;
    } else {
      const n = LAB_ACC_Q[node];
      q("step").innerHTML = `<p class="lab-q">${n.q}</p>${n.note ? `<p class="small">${n.note}</p>` : ""}<div class="lab-ans">` +
        n.a.map(([t, s, to], i) => `<button type="button" data-to="${to}" data-t="${esc(t)}">${t}${s ? `<small>${s}</small>` : ""}</button>`).join("") + `</div>` +
        (trail.length ? `<div class="lab-btns"><button type="button" class="btn ghost" id="${P}back">Back</button></div>` : "");
    }
  }
  const hist = [];
  q("step").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.id === P + "restart") { node = "start"; trail = []; hist.length = 0; }
    else if (b.id === P + "back") { const h = hist.pop(); if (h) { node = h; trail.pop(); } }
    else if (b.dataset.to) { hist.push(node); trail.push(b.dataset.t); node = b.dataset.to; }
    update();
    const f = q("step").querySelector("button"); if (f && e.detail === 0) f.focus();
  });
  update();
}

/* ---------- registry ---------- */

const LAB = [
  { id: "options", title: "Options payoff lab", courses: ["sie", "s7"], blurb: "Drag strikes and premiums to see profit, loss and breakeven for nine strategies.", render: labRenderOptions },
  { id: "margin", title: "Margin account", courses: ["s7"], blurb: "Watch equity, SMA, restricted status and margin calls as the market moves.", render: labRenderMargin },
  { id: "bond", title: "Bond seesaw", courses: ["sie", "s7", "s66"], blurb: "Rates up, prices down: see premium, discount and the yield order.", render: labRenderBond },
  { id: "orders", title: "Order types", courses: ["sie", "s7"], blurb: "Place limits and stops on a price line and simulate which ones fill.", render: labRenderOrders },
  { id: "cycle", title: "Business cycle and the Fed", courses: ["sie", "s7", "s66"], blurb: "Tap a phase to see rates, Fed policy, sectors and indicators.", render: labRenderCycle },
  { id: "medicare", title: "Medicare map", courses: ["lh"], blurb: "Parts A, B, C, D and Medigap: who covers what and what never mixes.", render: labRenderMedicare },
  { id: "accounts", title: "Account ownership chooser", courses: ["sie", "s7", "s66"], blurb: "Answer a few questions to find the right registration and what happens at death.", render: labRenderAccounts },
];

if (typeof module === "object" && module.exports) module.exports = {
  LAB, LAB_OPT, LAB_ORD,
  labOptionsPayoff, labOptionsStats, labMarginState, labShortMarginState, labBondPrice, labBondStats, labOrderCheck, labSimOrders,
  optionsPayoff: labOptionsPayoff, optionsStats: labOptionsStats, marginState: labMarginState, shortMarginState: labShortMarginState,
  bondPrice: labBondPrice, bondStats: labBondStats, orderCheck: labOrderCheck, simOrders: labSimOrders,
};
