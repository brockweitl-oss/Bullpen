// node src/js/drills.test.cjs : structural + math checks for every drill generator.
"use strict";
const assert = require("assert");
const path = require("path");
const { DRILLS, drillsFor, makeDrill, drillMoney } = require(path.join(__dirname, "drills.js"));

const RUNS = 500;
const COURSES = ["sie", "s7", "s66", "lh"];
let checks = 0;
const fail = [];

// Seeded RNG so make() and makeDrill() can be replayed on the same draw.
function mulberry32(a) { return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// Parse an answer string back into a number (independent of the module's formatter).
function num(s) {
  const m = String(s).replace(/,/g, "").match(/^(-?)\$?(-?\d+(?:\.\d+)?)(%| shares| years)?$/);
  if (!m) return NaN;
  return (m[1] ? -1 : 1) * Number(m[2]);
}
const near = (got, want, tol) => Math.abs(got - want) <= tol;

const MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
// The IRS Uniform Lifetime Table (2022+), typed in separately from the module.
const ULT = { 73: 26.5, 74: 25.5, 75: 24.6, 76: 23.7, 77: 22.9, 78: 22.0, 79: 21.1, 80: 20.2, 81: 19.4, 82: 18.5, 83: 17.7, 84: 16.8, 85: 16.0, 86: 15.2 };

// Independent recomputation of the correct answer from the prompt inputs (v) and/or prompt text.
// Returns { n: number, tol } or { s: exactString }.
function expected(id, v, p) {
  const C = (n) => ({ n, tol: 0.0051 });
  switch (id) {
    case "current-yield": return C((v.c * 10) / (v.q * 10) * 100);
    case "bond-price": return C(v.kind === "corp" ? v.q * 10 * v.n : (v.pts + v.th / 32) * 10 * v.n);
    case "yield-order": return { s: v.prem ? "Nominal yield > current yield > yield to maturity" : "Yield to maturity > current yield > nominal yield" };
    case "tax-equivalent-yield": return C(v.y / (1 - v.t / 100));
    case "after-tax-yield": return C(v.y * (1 - v.t / 100));
    case "accrued-corporate": {
      const m = p.match(/(\d+(?:\.\d+)?)% corporate bond pays interest on (\w{3}) (\d+) and (\w{3}) (\d+)\. A purchase of (one|\d+) .*settles on (\w{3})\w* (\d+)\./);
      const c = +m[1], d1 = +m[3], n = m[6] === "one" ? 1 : +m[6], ms = MON[m[7]], ds = +m[8];
      const cand = [MON[m[2]], MON[m[4]]].map((mc) => 30 * ((ms - mc + 12) % 12) + (ds - d1)).filter((d) => d >= 0 && d < 180);
      assert.strictEqual(cand.length, 1, "one last-coupon candidate");
      return C(1000 * n * (c / 100) * cand[0] / 360);
    }
    case "accrued-treasury": {
      const m = p.match(/(\d+(?:\.\d+)?)% Treasury.*last paid interest on (\w{3}) (\d+), (\d{4}); the next coupon is (\w{3}) (\d+), (\d{4}) \(a (\d+)-day period\)\. A purchase settles on (\w{3}) (\d+), (\d{4}), which is (\d+) days/);
      const t0 = Date.UTC(+m[4], MON[m[2]], +m[3]), t1 = Date.UTC(+m[7], MON[m[5]], +m[6]), ts = Date.UTC(+m[11], MON[m[9]], +m[10]);
      const period = Math.round((t1 - t0) / 864e5), days = Math.round((ts - t0) / 864e5);
      assert.strictEqual(period, +m[8], "period days stated correctly");
      assert.strictEqual(days, +m[12], "elapsed days stated correctly");
      return C((1000 * (+m[1] / 100) / 2) * days / period);
    }
    case "conversion-parity": return C(v.kind === "stock" ? v.B / (1000 / v.cp) : v.S * (1000 / v.cp));
    case "conversion-ratio": return C((1000 / v.cp) * v.n);
    case "nav": return C((v.A - v.L) / v.sh);
    case "pop": return C(v.nav / (1 - v.sc / 100));
    case "sales-charge-pct": return C((v.pop - v.nav) / v.pop * 100);
    case "breakpoint": return C(v.A * (v.prev - v.rate) / 100);
    case "dividend-yield": return C((4 * v.q) / v.P * 100);
    case "eps": return C((v.NI - v.pd) / v.sh);
    case "pe-ratio": return { n: v.P / v.eps, tol: 0.051 };
    case "option-intrinsic": return C(Math.max(0, v.call ? v.S - v.K : v.K - v.S));
    case "long-call": case "long-put": case "short-call": case "short-put": {
      const call = id.endsWith("call"), long = id.startsWith("long"), sh = 100 * v.n;
      if (v.m === "be") return C(call ? v.K + v.P : v.K - v.P);
      const gain = v.m === "gain";
      if (call) return long ? (gain ? { s: "Unlimited" } : C(v.P * sh)) : (gain ? C(v.P * sh) : { s: "Unlimited" });
      return long ? (gain ? C((v.K - v.P) * sh) : C(v.P * sh)) : (gain ? C(v.P * sh) : C((v.K - v.P) * sh));
    }
    case "covered-call": return C(v.m === "be" ? v.S0 - v.P : v.m === "gain" ? (v.K - v.S0 + v.P) * 100 : (v.S0 - v.P) * 100);
    case "protective-put": return v.m === "gain" ? { s: "Unlimited" } : C(v.m === "be" ? v.S0 + v.P : (v.S0 - v.K + v.P) * 100);
    case "long-straddle": {
      const T = v.Pc + v.Pp;
      return v.m === "be" ? { pair: [v.K - T, v.K + T] } : C(T * 100);
    }
    case "option-spread": {
      const call = v.type.endsWith("call"), debit = v.type === "bull-call" || v.type === "bear-put", w = v.K2 - v.K1;
      if (v.m === "be") return C(call ? v.K1 + v.net : v.K2 - v.net);
      const netLeg = v.net * 100, rest = (w - v.net) * 100;
      if (debit) return C(v.m === "loss" ? netLeg : rest);
      return C(v.m === "gain" ? netLeg : rest);
    }
    case "regt-deposit": return C(v.N * v.p * 0.5);
    case "margin-equity": return C(v.N * v.p2 - v.N * v.p * 0.5);
    case "maint-call-long": return C((v.N * v.p * 0.5) / 0.75 / v.N);
    case "maint-call-short": return C((v.N * v.p * 1.5) / 1.3 / v.N);
    case "sma": { const sma = 0.5 * v.N * v.p2 - 0.5 * v.N * v.p; return C(v.m === "bp" ? 2 * sma : sma); }
    case "rule-of-72": return { n: v.m === "years" ? 72 / v.rate : 72 / v.y, tol: 0.051 };
    case "real-return": return C(v.n - v.i);
    case "future-value": return { n: v.PV * Math.pow(1 + v.rate / 100, v.n), tol: 0.501 };
    case "present-value": return { n: v.FV / Math.pow(1 + v.rate / 100, v.n), tol: 0.501 };
    case "capm": return C(v.rf + v.b * (v.rm - v.rf));
    case "sharpe": return C((v.rp - v.rf) / v.sd);
    case "capital-loss": { const N = v.L - v.G, ded = Math.min(3000, N); return C(v.m === "cf" ? N - ded : ded); }
    case "wash-sale": return C(v.b2 + (v.b1 - v.s));
    case "reinvest-basis": return C(v.Y - (v.X + v.D));
    case "rmd": assert.strictEqual(v.div, ULT[v.age], "Uniform Lifetime Table divisor"); return { n: v.bal / ULT[v.age], tol: 0.501 };
    case "ira-room": return C((v.age >= 50 ? 7500 + 1100 : 7500) - v.Y);
    case "401k-room": return C(24500 + (v.age >= 60 && v.age <= 63 ? 11250 : v.age >= 50 ? 8000 : 0) - v.Y);
    case "exclusion-ratio": { const ratio = v.inv / (v.pay * 12 * v.yrs); return C(v.askTax ? v.pay * (1 - ratio) : v.pay * ratio); }
    case "human-life-value": return C((v.I - v.M) * v.Y);
    case "coverage-gap": return C(v.fe + v.mort + v.edu + v.inc - v.grp - v.sav);
    case "health-claim": { const ins = Math.min(v.M, v.D + (v.co / 100) * (v.C - v.D)); return C(v.askCarrier ? v.C - ins : ins); }
    case "disability-benefit": { const f = v.pct === 66.67 ? 2 / 3 : v.pct / 100; return C(Math.min(v.cap, (v.S / 12) * f)); }
    default: return null;
  }
}

// ---- catalogue-level checks
assert.ok(DRILLS.length >= 24, "at least 24 generators");
const ids = new Set();
for (const g of DRILLS) {
  assert.ok(/^[a-z0-9-]+$/.test(g.id), "id format " + g.id);
  assert.ok(!ids.has(g.id), "duplicate id " + g.id); ids.add(g.id);
  assert.ok(g.name && g.topic && typeof g.make === "function", "fields " + g.id);
  assert.ok(Array.isArray(g.courses) && g.courses.length && g.courses.every((c) => COURSES.includes(c)), "courses " + g.id);
}
for (const c of COURSES) {
  const list = drillsFor(c);
  assert.ok(list.length > 0, "drills for " + c);
  assert.deepStrictEqual(list.map((g) => g.id), DRILLS.filter((g) => g.courses.includes(c)).map((g) => g.id));
}
assert.deepStrictEqual(drillsFor("nope"), []);
assert.strictEqual(drillMoney(1234.5), "$1,234.50");
assert.strictEqual(drillMoney(1234), "$1,234");
assert.strictEqual(drillMoney(0.07), "$0.07");
assert.strictEqual(drillMoney(-1500), "-$1,500");
assert.strictEqual(drillMoney(1234567.891), "$1,234,567.89");

const BAD = /NaN|undefined|Infinity|null|\[object/;
const unchecked = new Set();
const seen = new Set();
for (const g of DRILLS) {
  for (let i = 0; i < RUNS; i++) {
    const seed = Math.floor(Math.random() * 2 ** 31);
    try {
      // 1. the drill as the app gets it (default Math.random)
      const live = makeDrill(g);
      for (const q of [live]) {
        assert.strictEqual(q.k, "mc");
        assert.strictEqual(q.drill, g.id);
        assert.ok(q.id.startsWith("drill." + g.id + ".") && !seen.has(q.id), "unique id " + q.id); seen.add(q.id);
        assert.ok(Array.isArray(q.o) && q.o.length === 4, "4 options");
        assert.strictEqual(new Set(q.o).size, 4, "distinct options: " + q.o.join(" | "));
        assert.ok(Number.isInteger(q.a) && q.a >= 0 && q.a < 4, "a in range");
        for (const t of [q.p, q.x, ...q.o]) { assert.strictEqual(typeof t, "string"); assert.ok(t.trim().length, "empty text"); assert.ok(!BAD.test(t), "bad text: " + t); }
        assert.ok(q.x.includes("\n") && q.x.includes("="), "worked solution has steps");
        assert.ok(!q.o.some((o) => /^-\$/.test(o)), "no negative-money option: " + q.o.join(" | "));
      }
      // 2. replay: make() and makeDrill() on the same seed must agree on the correct text
      const raw = g.make(mulberry32(seed));
      const d = makeDrill(g, mulberry32(seed));
      assert.strictEqual(raw.a, 0);
      assert.strictEqual(d.o[d.a], raw.o[raw.a], "shuffle keeps the answer");
      assert.deepStrictEqual([...d.o].sort(), [...raw.o].sort(), "shuffle keeps the options");
      // 3. independent math
      const e = expected(g.id, raw.v, raw.p);
      const ans = raw.o[raw.a];
      if (!e) { unchecked.add(g.id); continue; }
      if (e.s) assert.strictEqual(ans, e.s, "string answer");
      else if (e.pair) {
        const m = ans.match(/^(.+) and (.+)$/);
        assert.ok(m && near(num(m[1]), e.pair[0], 0.0051) && near(num(m[2]), e.pair[1], 0.0051), `pair ${ans} vs ${e.pair}`);
      } else assert.ok(near(num(ans), e.n, e.tol), `answer ${ans} vs recomputed ${e.n}`);
      // the answer must also appear as the final line of the worked solution
      assert.ok(raw.x.trim().endsWith(ans) || g.id === "yield-order", "x ends with the answer: " + ans + " / " + raw.x.split("\n").pop());
      checks++;
    } catch (err) {
      fail.push(`${g.id} (seed ${seed}): ${err.message}`);
      if (fail.length > 25) break;
    }
  }
}

console.log(`${DRILLS.length} generators x ${RUNS} runs; ${checks} answers recomputed independently.`);
for (const c of COURSES) console.log(`  ${c}: ${drillsFor(c).length} — ${drillsFor(c).map((g) => g.id).join(", ")}`);
if (unchecked.size) console.log("no math spot-check for: " + [...unchecked].join(", "));
if (fail.length) { console.error(`FAIL (${fail.length})\n` + fail.slice(0, 25).join("\n")); process.exit(1); }
console.log("PASS");
