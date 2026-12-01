// Tests for src/js/lab.js: pure math against hand-computed cases, then a Playwright
// pass that renders every lab at phone width, drives its controls and checks for
// console errors and horizontal overflow. Run: node src/js/lab.test.cjs
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const L = require("./lab.js");

let n = 0;
const eq = (a, b, msg, tol = 0.005) => {
  n++;
  if (b === Infinity || a === Infinity) assert.strictEqual(a, b, msg);
  else assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, want ${b}`);
};
const arr = (a, b, msg) => { n++; assert.strictEqual(a.length, b.length, msg + " length " + JSON.stringify(a)); a.forEach((x, i) => eq(x, b[i], msg + "[" + i + "]")); };

/* ---- options (per 100 shares) ---- */
const S = L.optionsStats, Pf = L.optionsPayoff;
// long call 50 @ 5
eq(Pf("long-call", { K: 50, prem: 5 }, 60), 500, "LC at 60");
eq(Pf("long-call", { K: 50, prem: 5 }, 40), -500, "LC at 40");
eq(Pf("long-call", { K: 50, prem: 5 }, 55), 0, "LC at BE");
let s = S("long-call", { K: 50, prem: 5 });
eq(s.maxGain, Infinity, "LC max gain"); eq(s.maxLoss, 500, "LC max loss"); arr(s.breakevens, [55], "LC BE"); eq(s.netPremium, 500, "LC debit");
// long put 50 @ 5
s = S("long-put", { K: 50, prem: 5 });
eq(Pf("long-put", { K: 50, prem: 5 }, 40), 500, "LP at 40");
eq(s.maxGain, 4500, "LP max gain"); eq(s.maxLoss, 500, "LP max loss"); arr(s.breakevens, [45], "LP BE");
// short call 50 @ 5
s = S("short-call", { K: 50, prem: 5 });
eq(Pf("short-call", { K: 50, prem: 5 }, 70), -1500, "SC at 70");
eq(s.maxGain, 500, "SC max gain"); eq(s.maxLoss, Infinity, "SC max loss"); arr(s.breakevens, [55], "SC BE"); eq(s.netPremium, -500, "SC credit");
// short put 50 @ 5
s = S("short-put", { K: 50, prem: 5 });
eq(Pf("short-put", { K: 50, prem: 5 }, 50), 500, "SP at 50");
eq(Pf("short-put", { K: 50, prem: 5 }, 30), -1500, "SP at 30");
eq(s.maxGain, 500, "SP max gain"); eq(s.maxLoss, 4500, "SP max loss"); arr(s.breakevens, [45], "SP BE");
// covered call: own at 48, sell 55 call @ 3
const cc = { cost: 48, K: 55, prem: 3 };
eq(Pf("covered-call", cc, 60), 1000, "CC at 60 (capped)");
eq(Pf("covered-call", cc, 40), -500, "CC at 40");
s = S("covered-call", cc);
eq(s.maxGain, 1000, "CC max gain = K - cost + prem"); eq(s.maxLoss, 4500, "CC max loss = cost - prem"); arr(s.breakevens, [45], "CC BE = cost - prem");
// protective put: own at 50, buy 45 put @ 2
const pp = { cost: 50, K: 45, prem: 2 };
eq(Pf("protective-put", pp, 30), -700, "PP at 30 (floored)");
eq(Pf("protective-put", pp, 70), 1800, "PP at 70");
s = S("protective-put", pp);
eq(s.maxGain, Infinity, "PP max gain"); eq(s.maxLoss, 700, "PP max loss = cost + prem - K"); arr(s.breakevens, [52], "PP BE = cost + prem");
// bull call spread: buy 45 call @ 7, sell 55 call @ 3 -> debit 4
const bcs = { K1: 45, p1: 7, K2: 55, p2: 3 };
s = S("bull-call-spread", bcs);
eq(s.maxGain, 600, "BCS max gain"); eq(s.maxLoss, 400, "BCS max loss"); arr(s.breakevens, [49], "BCS BE = K1 + debit"); eq(s.netPremium, 400, "BCS debit");
eq(Pf("bull-call-spread", bcs, 52), 300, "BCS at 52");
// bear put spread: buy 55 put @ 7, sell 45 put @ 3 -> debit 4
const bps = { K1: 45, p1: 3, K2: 55, p2: 7 };
s = S("bear-put-spread", bps);
eq(s.maxGain, 600, "BPS max gain"); eq(s.maxLoss, 400, "BPS max loss"); arr(s.breakevens, [51], "BPS BE = K2 - debit");
eq(Pf("bear-put-spread", bps, 40), 600, "BPS at 40");
// long straddle 50, call 5 + put 4
const ls = { K: 50, pc: 5, pp: 4 };
s = S("long-straddle", ls);
eq(s.maxGain, Infinity, "LS max gain"); eq(s.maxLoss, 900, "LS max loss"); arr(s.breakevens, [41, 59], "LS BEs");
eq(Pf("long-straddle", ls, 30), 1100, "LS at 30");
eq(Pf("long-straddle", ls, 50), -900, "LS at strike");

/* ---- margin ---- */
let m = L.marginState(20000, 20000);
eq(m.deposit, 10000, "long deposit"); eq(m.dr, 10000, "long DR"); eq(m.eq, 10000, "long EQ"); assert.strictEqual(m.status, "excess");
m = L.marginState(20000, 30000);
eq(m.eq, 20000, "EQ up"); eq(m.eqPct, 2 / 3, "EQ% up", 1e-6); eq(m.excess, 5000, "excess equity"); eq(m.regT, 15000, "Reg T");
m = L.marginState(20000, 16000);
eq(m.eq, 6000, "EQ down"); eq(m.eqPct, 0.375, "EQ% down", 1e-9); assert.strictEqual(m.status, "restricted"); eq(m.excess, 0, "no excess");
eq(m.callBelow, 13333.333, "call point DR/0.75", 0.01); eq(m.restrictedBelow, 20000, "50% point 2*DR");
m = L.marginState(20000, 12000);
assert.strictEqual(m.status, "call"); eq(m.callAmount, 1000, "call amount 25% * 12000 - 2000");
m = L.marginState(20000, 13333.34); assert.strictEqual(m.status, "restricted", "just above call point");
m = L.marginState(3000, 3000); eq(m.deposit, 2000, "$2,000 minimum"); eq(m.dr, 1000, "DR with minimum");
m = L.marginState(1500, 1500); eq(m.deposit, 1500, "pay in full under $2,000"); eq(m.dr, 0, "no loan");
let sh = L.shortMarginState(20000, 20000);
eq(sh.cr, 30000, "short CR"); eq(sh.eq, 10000, "short EQ"); eq(sh.callAbove, 23076.92, "short call CR/1.3", 0.01);
sh = L.shortMarginState(20000, 25000);
assert.strictEqual(sh.status, "call"); eq(sh.eq, 5000, "short EQ up"); eq(sh.callAmount, 2500, "short call amount 30% * 25000 - 5000");
sh = L.shortMarginState(20000, 15000);
eq(sh.excess, 7500, "short excess"); assert.strictEqual(sh.status, "excess");
sh = L.shortMarginState(20000, 22000); assert.strictEqual(sh.status, "restricted");
sh = L.shortMarginState(3000, 3000); eq(sh.deposit, 2000, "short $2,000 minimum");

/* ---- bonds ---- */
eq(L.bondPrice(5, 5, 10), 1000, "par bond", 1e-6);
eq(L.bondPrice(6, 5, 10), 1077.95, "premium bond 6% coupon, 5% market, 10y", 0.01);
eq(L.bondPrice(4, 5, 10), 922.05, "discount bond 4% coupon, 5% market, 10y", 0.01);
eq(L.bondPrice(8, 10, 1), 981.41, "1y 8% at 10%", 0.01); // 40/1.05 + 1040/1.05^2
let b = L.bondStats(6, 5, 10);
assert.strictEqual(b.kind, "premium"); eq(b.cy, 60 / 1077.95, "CY", 1e-5); assert.ok(b.nominal > b.cy && b.cy > b.ytm, "premium order");
b = L.bondStats(4, 5, 10);
assert.strictEqual(b.kind, "discount"); assert.ok(b.nominal < b.cy && b.cy < b.ytm, "discount order");
assert.strictEqual(L.bondStats(5, 5, 7).kind, "par");
assert.ok(Math.abs(L.bondPrice(5, 6, 30) - 1000) > Math.abs(L.bondPrice(5, 6, 2) - 1000), "longer maturity moves more");
n += 6;

/* ---- orders ---- */
const oc = L.orderCheck;
assert.ok(oc("buy-limit", 45, 50).ok && !oc("buy-limit", 55, 50).ok, "buy limit below");
assert.ok(oc("sell-stop", 45, 50).ok && !oc("sell-stop", 55, 50).ok, "sell stop below");
assert.ok(oc("sell-limit", 55, 50).ok && !oc("sell-limit", 45, 50).ok, "sell limit above");
assert.ok(oc("buy-stop", 55, 50).ok && !oc("buy-stop", 45, 50).ok, "buy stop above");
assert.ok(!oc("buy-limit", 50, 50).ok, "at market is marketable");
const r = L.simOrders([{ type: "buy-limit", price: 47 }, { type: "sell-stop", price: 46 }, { type: "buy-stop", price: 60 }, { type: "sell-limit", price: 45 }],
  [50, 49, 46.5, 44, 48]);
assert.deepStrictEqual([r[0].filled, r[0].step, r[0].fill], [true, 2, 46.5], "buy limit fills at or below limit");
assert.deepStrictEqual([r[1].filled, r[1].step, r[1].fill], [true, 3, 44], "sell stop triggers through stop, market fill below it");
assert.strictEqual(r[2].filled, false, "buy stop never reached");
assert.deepStrictEqual([r[3].filled, r[3].immediate], [true, true], "wrong-side sell limit fills at once");
n += 9;

/* ---- registry shape ---- */
assert.deepStrictEqual(L.LAB.map((x) => x.id), ["options", "margin", "bond", "orders", "cycle", "medicare", "accounts"]);
L.LAB.forEach((x) => { assert.ok(x.title && x.blurb && Array.isArray(x.courses) && typeof x.render === "function", x.id); });
console.log(`unit: ${n} checks passed`);

/* ---- browser ---- */
const SHOTS = process.env.LAB_SHOTS || "/tmp/claude-0/-home-user/6a2dfed4-2316-5868-8523-7fc4bc90d91c/scratchpad";
(async () => {
  let chromium;
  try { ({ chromium } = require("playwright")); } catch (e) { console.log("playwright not installed: browser tests skipped"); return; }
  const html = fs.readFileSync(path.join(__dirname, "..", "bullpen.html"), "utf8");
  const style = html.match(/<style>[\s\S]*?<\/style>/)[0];
  const src = fs.readFileSync(path.join(__dirname, "lab.js"), "utf8");
  const page0 = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${style}
<style>body{margin:0} #box{width:380px;padding:16px;box-sizing:border-box}</style></head>
<body data-course="s7"><div id="box"></div>
<script>
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function injectCss(id, css) { if (document.getElementById(id)) return; const s = document.createElement("style"); s.id = id; s.textContent = css; document.head.appendChild(s); }
</script>
<script>${src}</script>
<script>
window.__mount = (id) => { const box = document.getElementById("box"); if (window.__cleanup) window.__cleanup(); box.innerHTML = ""; const el = document.createElement("div"); box.appendChild(el);
  const lab = LAB.find((x) => x.id === id); const c = lab.render(el); window.__cleanup = typeof c === "function" ? c : null; return true; };
window.__overflow = () => { const box = document.getElementById("box").getBoundingClientRect(); const bad = [];
  document.querySelectorAll("#box *").forEach((e) => { const r = e.getBoundingClientRect(); if (r.width && (r.right > box.right + 0.5 || r.left < box.left - 0.5)) bad.push(e.tagName + "." + (e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className) + "#" + e.id + " " + Math.round(r.left) + ".." + Math.round(r.right)); });
  if (document.documentElement.scrollWidth > window.innerWidth) bad.push("page scrollWidth " + document.documentElement.scrollWidth);
  return bad; };
window.__dupIds = () => { const seen = {}, d = []; document.querySelectorAll("[id]").forEach((e) => { if (seen[e.id]) d.push(e.id); seen[e.id] = 1; }); return d; };
</script></body></html>`;
  const file = path.join(SHOTS, "lab-test.html");
  fs.mkdirSync(SHOTS, { recursive: true });
  fs.writeFileSync(file, page0);
  const browser = await chromium.launch();
  let failures = 0;
  const fail = (m) => { failures++; console.log("FAIL " + m); };
  for (const scheme of ["light", "dark"]) {
    for (const width of [380, 360]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1, colorScheme: scheme, reducedMotion: width === 360 ? "reduce" : "no-preference" });
      const page = await ctx.newPage();
      const errors = [];
      page.on("console", (m) => { if (m.type() === "error" && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
      page.on("pageerror", (e) => errors.push(String(e)));
      await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
      await page.goto("file://" + file);
      if (width === 360) await page.addStyleTag({ content: "#box{width:360px}" });
      for (const lab of L.LAB) {
        const tag = `${lab.id} @${width}/${scheme}`;
        await page.evaluate((id) => window.__mount(id), lab.id);
        const box = page.locator("#box");
        // every input has a label pointing at it
        const unlabeled = await page.evaluate(() => [...document.querySelectorAll("#box input")].filter((i) => !document.querySelector('label[for="' + i.id + '"]')).map((i) => i.id));
        if (unlabeled.length) fail(tag + " unlabeled inputs " + unlabeled);
        const dups = await page.evaluate(() => window.__dupIds()); if (dups.length) fail(tag + " duplicate ids " + dups);
        const badIds = await page.evaluate((id) => [...document.querySelectorAll("#box [id]")].map((e) => e.id).filter((x) => !x.startsWith("lab-" + id + "-")), lab.id);
        if (badIds.length) fail(tag + " ids without prefix " + badIds);
        // drive the controls
        const drive = async () => {
          const ranges = box.locator('input[type="range"]');
          for (let i = 0; i < await ranges.count(); i++) {
            for (const f of [0, 1, 0.5]) {
              await ranges.nth(i).evaluate((inp, f) => { const mn = +inp.min, mx = +inp.max, st = +inp.step || 1; inp.value = String(mn + Math.round((mx - mn) * f / st) * st); inp.dispatchEvent(new Event("input", { bubbles: true })); }, f);
              const o = await page.evaluate(() => window.__overflow()); if (o.length) fail(tag + " overflow after slider: " + o.slice(0, 4).join(" | "));
            }
          }
        };
        await drive();
        if (lab.id === "options") {
          const n = await box.locator('[aria-label="Strategy"] button').count();
          for (let i = 0; i < n; i++) { await box.locator('[aria-label="Strategy"] button').nth(i).click(); await drive(); }
          // readouts must show Unlimited for a short call
          await box.locator('[aria-label="Strategy"] button', { hasText: "Short call" }).click();
          const txt = await box.innerText(); if (!/Max loss\s*Unlimited/i.test(txt)) fail(tag + " short call max loss not Unlimited");
          await box.locator('[aria-label="Strategy"] button', { hasText: "Bull call spread" }).click();
        }
        if (lab.id === "margin") {
          await box.locator("button", { hasText: "Short account" }).click(); await drive();
          await box.locator("button", { hasText: "Long account" }).click();
          await page.evaluate(() => { const i = document.getElementById("lab-margin-mv"); i.value = "70"; i.dispatchEvent(new Event("input", { bubbles: true })); });
        }
        if (lab.id === "bond") {
          await page.evaluate(() => { const set = (id, v) => { const i = document.getElementById(id); i.value = v; i.dispatchEvent(new Event("input", { bubbles: true })); }; set("lab-bond-cpn", "6"); set("lab-bond-mkt", "5"); set("lab-bond-yrs", "10"); });
          const t = await box.innerText(); if (!t.includes("$1,077.95")) fail(tag + " bond price readout");
        }
        if (lab.id === "orders") {
          const set = (id, v) => page.evaluate(([id, v]) => { const i = document.getElementById(id); i.value = v; i.dispatchEvent(new Event("input", { bubbles: true })); }, [id, v]);
          await set("lab-orders-mkt", "50");
          for (const [t, p] of [["Buy limit", "46"], ["Sell stop", "44"], ["Sell limit", "56"], ["Buy stop", "47"]]) { await set("lab-orders-px", p); await box.locator(".lab-place button", { hasText: t }).click(); }
          const t = await box.innerText(); if (!/Wrong side/.test(t)) fail(tag + " wrong-side warning missing for buy stop below market");
          await box.locator("button", { hasText: "Simulate price path" }).click();
          await page.waitForTimeout(width === 360 ? 50 : 4000);
          const o = await page.evaluate(() => window.__overflow()); if (o.length) fail(tag + " overflow after sim: " + o.slice(0, 4).join(" | "));
        }
        if (lab.id === "cycle") {
          for (const p of ["Peak", "Contraction", "Trough", "Expansion"]) { await box.locator('[aria-label="Cycle phase"] button', { hasText: p }).click(); }
          await box.locator('path[data-p="contraction"]').click({ force: true });
          if (!/Easing: buy securities/.test(await box.innerText())) fail(tag + " tapping curve did not select contraction");
          for (const p of ["Coincident", "Lagging", "Leading"]) await box.locator('[aria-label="Indicator type"] button', { hasText: p }).click();
        }
        if (lab.id === "medicare") {
          for (const k of ["B", "C", "D", "G", "A"]) await box.locator(`button[data-k="${k}"]`).click();
          await box.locator('button[data-k="G"]').click();
          const t = await box.innerText();
          for (const s of ["$202.90", "$209.40"]) { await box.locator('button[data-k="B"]').click(); if (!(await box.innerText()).includes(s)) fail(tag + " missing " + s); }
          await box.locator('button[data-k="D"]').click(); if (!(await box.innerText()).includes("$2,100")) fail(tag + " missing $2,100");
          await box.locator('button[data-k="G"]').click();
        }
        if (lab.id === "accounts") {
          const pick = (t) => box.locator(".lab-ans button", { hasText: t }).click();
          await pick("Two or more people"); await pick("No"); await pick("surviving owner");
          if (!/JTWROS/.test(await box.innerText())) fail(tag + " JTWROS path");
          await box.locator("button", { hasText: "Back" }).click(); await pick("estate or heirs");
          if (!/Tenants in Common/.test(await box.innerText())) fail(tag + " TIC path");
          await box.locator("button", { hasText: "Start over" }).click(); await pick("child under 18");
          if (!/UTMA/.test(await box.innerText())) fail(tag + " UTMA path");
          await box.locator("button", { hasText: "Start over" }).click(); await pick("One adult"); await pick("Yes, name");
          if (!/TOD/.test(await box.innerText())) fail(tag + " TOD path");
          await box.locator("button", { hasText: "Start over" }).click(); await pick("Two or more people"); await pick("No"); await pick("surviving owner");
        }
        const o = await page.evaluate(() => window.__overflow()); if (o.length) fail(tag + " overflow: " + o.slice(0, 6).join(" | "));
        // small touch targets
        const small = await page.evaluate(() => [...document.querySelectorAll("#box button, #box input[type=range]")].filter((b) => { const r = b.getBoundingClientRect(); return r.height && r.height < 39.5; }).map((b) => (b.textContent || b.id).trim().slice(0, 20)));
        if (small.length) fail(tag + " targets under 40px: " + small.join(", "));
        if (width === 380) {
          await page.waitForTimeout(500);
          await box.screenshot({ path: path.join(SHOTS, `lab-${lab.id}${scheme === "dark" ? "-dark" : ""}.png`) });
        }
      }
      // cleanup stops any timer
      await page.evaluate(() => { const b = [...document.querySelectorAll("button")].find((x) => /Simulate/.test(x.textContent)); return true; });
      await page.evaluate(() => window.__mount("orders"));
      await page.locator("#box button", { hasText: "Simulate price path" }).click();
      await page.evaluate(() => { window.__cleanup(); window.__cleanup = null; document.getElementById("box").innerHTML = ""; });
      await page.waitForTimeout(200);
      if (errors.length) fail(`${width}/${scheme} console errors: ` + errors.join(" | "));
      await ctx.close();
    }
  }
  await browser.close();
  if (failures) { console.log(`browser: ${failures} failure(s)`); process.exit(1); }
  console.log("browser: all labs rendered at 380/360 px, light and dark, no errors, no overflow");
})().catch((e) => { console.error(e); process.exit(1); });
