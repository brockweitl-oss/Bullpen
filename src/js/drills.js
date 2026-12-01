/* ---------- drills: unlimited randomized calculation practice (pure logic, no DOM) ----------
   Each generator's make(rnd) returns { p, o, a, x, v }: prompt, options (correct first,
   a = 0), worked solution, and v = the raw inputs (used by drills.test.cjs to re-check
   the math). makeDrill() shuffles the options and stamps an id. All numbers are drawn
   so the answers come out clean; any rounding is stated in the prompt. Limits and
   tables are the 2026 figures (IRS Notice 2025-67, Uniform Lifetime Table 2022+). */

const drillInt = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
const drillPick = (r, arr) => arr[Math.floor(r() * arr.length)];
const drillStep = (r, lo, hi, step) => drillR(lo + step * drillInt(r, 0, Math.round((hi - lo) / step)), 6);
function drillR(n, dp = 2) { const f = Math.pow(10, dp); return Math.round(n * f + (n >= 0 ? 1e-7 : -1e-7)) / f; }
function drillComma(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
// $1,234.56 style; whole amounts drop the .00.
function drillMoney(n) {
  const cents = Math.round(Math.abs(n) * 100 + 1e-7), neg = n < 0 && cents > 0;
  const d = Math.floor(cents / 100), c = cents % 100;
  return (neg ? "-$" : "$") + drillComma(d) + (c ? "." + String(c).padStart(2, "0") : "");
}
const drillPct = (n, dp = 2) => drillR(n, dp).toFixed(dp) + "%";
// Short percent for rates given in a prompt (5.5% not 5.50%).
const drillRate = (n) => String(drillR(n, 3)) + "%";
const drillFrac = (q) => { const w = Math.floor(q), f = q - w; const map = { 0: "", 0.125: " 1/8", 0.25: " 1/4", 0.375: " 3/8", 0.5: " 1/2", 0.625: " 5/8", 0.75: " 3/4", 0.875: " 7/8" }; return w + map[drillR(f, 3)]; };
const DRILL_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// Build the 4 options: the answer first, then classic-mistake distractors (numbers are
// formatted with fmt, strings used as-is), deduplicated, topped up with near misses.
function drillChoices(fmt, ans, ds) {
  const A = typeof ans === "string" ? ans : fmt(ans);
  const out = [A];
  const bad = (s) => !s || /NaN|undefined|Infinity/.test(s) || out.includes(s);
  for (const d of ds) {
    if (out.length >= 4) break;
    const s = typeof d === "string" ? d : Number.isFinite(d) && !(d < 0 && typeof ans === "number" && ans >= 0) ? fmt(d) : null;
    if (!bad(s)) out.push(s);
  }
  if (typeof ans === "number") {
    for (let k = 1; out.length < 4 && k < 40; k++) {
      for (const c of [ans * (1 + 0.1 * k), ans * (1 - 0.1 * k), ans + k, ans - k * 0.5]) {
        if (out.length >= 4) break;
        if (c < 0 && ans >= 0) continue;
        const s = fmt(c); if (!bad(s)) out.push(s);
      }
    }
  }
  if (out.length < 4) throw new Error("drill could not build 4 options for " + A);
  return out;
}
const drillQ = (p, fmt, ans, ds, x, v) => ({ p, o: drillChoices(fmt, ans, ds), a: 0, x, v });

const drillShares = (n) => drillComma(n) + " shares";
const drillYears = (n) => (drillR(n, 1) % 1 ? drillR(n, 1).toFixed(1) : String(drillR(n, 1))) + " years";

/* --- options helpers --- */
const DRILL_UNL = "Unlimited";
function drillOptionBasic(kind) {
  const meta = {
    "long-call": { name: "Long call", verb: "buys", type: "call" },
    "long-put": { name: "Long put", verb: "buys", type: "put" },
    "short-call": { name: "Short call", verb: "writes (sells)", type: "call" },
    "short-put": { name: "Short put", verb: "writes (sells)", type: "put" },
  }[kind];
  return {
    id: kind, name: meta.name + ": breakeven, max gain, max loss", courses: ["sie", "s7"], topic: "Options",
    make(r) {
      const K = drillStep(r, 25, 150, 5), P = drillStep(r, 1, 8, 0.5), n = drillInt(r, 1, 3), m = drillPick(r, ["be", "gain", "loss"]);
      const ctr = n === 1 ? "1 " + meta.type + " contract" : n + " " + meta.type + " contracts";
      const p0 = `An investor ${meta.verb} ${ctr} (100 shares each), strike ${drillMoney(K)}, premium ${drillMoney(P)}. `;
      const call = meta.type === "call", long = kind.startsWith("long");
      const mult = 100 * n, sh = drillComma(mult) + " shares";
      if (m === "be") {
        const be = call ? K + P : K - P, wrong = call ? K - P : K + P;
        return drillQ(p0 + "What is the breakeven stock price?", drillMoney, be, [wrong, K, call ? K + 2 * P : K - 2 * P],
          `${call ? "Call" : "Put"} breakeven = strike ${call ? "+" : "−"} premium (same for buyer and seller)\n= ${drillMoney(K)} ${call ? "+" : "−"} ${drillMoney(P)}\n= ${drillMoney(be)}`, { kind, m, K, P, n });
      }
      const premTot = P * mult, intrinsicMax = (K - P) * mult;
      // value for each metric
      let ans, ds, x;
      if ((m === "gain" && kind === "long-call") || (m === "loss" && kind === "short-call")) {
        ans = DRILL_UNL; ds = [drillMoney(premTot), drillMoney(K * mult), drillMoney((K + P) * mult)];
        x = `${kind === "long-call" ? "A call buyer profits" : "A naked call writer loses"} as the stock rises, and a stock price has no ceiling\n= ${DRILL_UNL}`;
      } else if ((m === "loss" && long) || (m === "gain" && !long)) {
        ans = premTot; ds = [P, K * mult, (K - P) * mult, P * 100];
        x = `${long ? "Max loss for a buyer" : "Max gain for a writer"} = premium × 100 × contracts\n= ${drillMoney(P)} × 100 × ${n}\n= ${drillMoney(ans)}`;
      } else {
        // long put max gain, short put max loss: (strike - premium) x shares
        ans = intrinsicMax; ds = [K * mult, P * mult, (K + P) * mult, K - P, DRILL_UNL];
        x = `${long ? "Long put max gain (stock falls to $0)" : "Short put max loss (stock falls to $0)"} = (strike − premium) × 100 × contracts\n= (${drillMoney(K)} − ${drillMoney(P)}) × 100 × ${n}\n= ${drillMoney(ans)}`;
      }
      return drillQ(p0 + `What is the investor's maximum ${m === "gain" ? "gain" : "loss"} (total, ${sh})?`, drillMoney, ans, ds, x, { kind, m, K, P, n });
    },
  };
}

const DRILL_ULT = { 73: 26.5, 74: 25.5, 75: 24.6, 76: 23.7, 77: 22.9, 78: 22.0, 79: 21.1, 80: 20.2, 81: 19.4, 82: 18.5, 83: 17.7, 84: 16.8, 85: 16.0, 86: 15.2, 87: 14.4 };

const DRILLS = [
  /* ===================== Bonds ===================== */
  {
    id: "current-yield", name: "Current yield", courses: ["sie", "s7", "s66"], topic: "Bonds",
    make(r) {
      const c = drillStep(r, 3, 8, 0.5), q = drillStep(r, 85, 115, 0.5);
      const I = c * 10, P = q * 10, cy = (I / P) * 100;
      return drillQ(`A $1,000 par bond with a ${drillRate(c)} coupon is quoted at ${q}. What is its current yield? (Round to two decimals.)`,
        drillPct, cy, [c, (I / 2 / P) * 100, c * (P / 1000), (I / P) * 50],
        `Current yield = annual interest ÷ market price\nAnnual interest = ${drillRate(c)} × $1,000 = ${drillMoney(I)}; price = ${q}% of par = ${drillMoney(P)}\n= ${drillMoney(I)} ÷ ${drillMoney(P)}\n= ${drillPct(cy)}`, { c, q });
    },
  },
  {
    id: "bond-price", name: "Bond price from a quote", courses: ["sie", "s7"], topic: "Bonds",
    make(r) {
      const n = drillPick(r, [1, 5, 10]);
      if (r() < 0.5) {
        const q = drillStep(r, 92, 108, 0.125), P = q * 10 * n;
        return drillQ(`A corporate bond is quoted at ${drillFrac(q)}. What is the dollar price of ${n === 1 ? "one $1,000 par bond" : n + " bonds ($1,000 par each)"}?`,
          drillMoney, P, [q * n, q * 100 * n, (2000 - q * 10) * n, q * 10],
          `Corporate quotes are percent of par\nPrice = quote% × $1,000 × bonds\n= ${drillR(q, 3)}% × $1,000 × ${n}\n= ${drillMoney(P)}`, { kind: "corp", q, n });
      }
      const pts = drillInt(r, 94, 105), th = drillInt(r, 1, 31), pct = pts + th / 32, P = pct * 10 * n;
      const naive = Number(pts + "." + String(th).padStart(2, "0"));
      return drillQ(`A Treasury note is quoted at ${pts}:${String(th).padStart(2, "0")} (points and 32nds). What is the dollar price of ${n === 1 ? "one $1,000 par note" : n + " notes ($1,000 par each)"}? (Round to the nearest cent.)`,
        drillMoney, P, [naive * 10 * n, pct * n, (pts + th / 100) * 10 * n, (pts + th / 64) * 10 * n],
        `Treasury quotes are points + 32nds of a point (not decimals)\n${pts}:${String(th).padStart(2, "0")} = ${pts} + ${th}/32 = ${drillR(pct, 5)}% of par\nPrice = ${drillR(pct, 5)}% × $1,000 × ${n}\n= ${drillMoney(P)}`, { kind: "tsy", pts, th, n });
    },
  },
  {
    id: "yield-order", name: "Premium/discount yield ordering", courses: ["sie", "s7", "s66"], topic: "Bonds",
    make(r) {
      const c = drillStep(r, 3, 8, 0.5), prem = r() < 0.5, q = prem ? drillStep(r, 102, 112, 0.5) : drillStep(r, 88, 98, 0.5);
      const names = ["nominal yield", "current yield", "yield to maturity"];
      const order = prem ? [0, 1, 2] : [2, 1, 0];
      const fmt = (o) => o.map((i) => names[i]).join(" > ").replace(/^./, (s) => s.toUpperCase());
      const all = [[0, 1, 2], [2, 1, 0], [1, 0, 2], [0, 2, 1], [1, 2, 0], [2, 0, 1]].filter((o) => o.join() !== order.join());
      // classic mistakes: the reverse first (premium/discount mixed up), then two others
      const ds = [fmt(prem ? [2, 1, 0] : [0, 1, 2]), "All three are equal", ...all.slice(2).map(fmt)];
      return drillQ(`A ${drillRate(c)} coupon bond (non-callable) trades at ${q}, a ${prem ? "premium" : "discount"}. Which ranks its yields correctly?`,
        (s) => s, fmt(order), ds,
        `Price ${prem ? "above" : "below"} par → ${prem ? "premium" : "discount"}\nNominal yield (coupon) is fixed at ${drillRate(c)}; current yield = ${drillMoney(c * 10)} ÷ ${drillMoney(q * 10)} = ${drillPct((c * 1000) / (q * 10))}\nYTM also counts the ${prem ? "loss of the premium" : "gain of the discount"} at maturity, so it is ${prem ? "lowest" : "highest"}\n= ${fmt(order)}`, { prem, c, q });
    },
  },
  {
    id: "tax-equivalent-yield", name: "Tax-equivalent yield", courses: ["sie", "s7", "s66"], topic: "Bonds",
    make(r) {
      const y = drillStep(r, 2.5, 5, 0.25), t = drillPick(r, [22, 24, 32, 35, 37]), tey = y / (1 - t / 100);
      return drillQ(`An investor in the ${t}% federal bracket owns a municipal bond yielding ${drillRate(y)} (federally tax-free). What is the tax-equivalent yield? (Round to two decimals.)`,
        drillPct, tey, [y * (1 - t / 100), y * (1 + t / 100), y / (t / 100), y + t / 10],
        `Tax-equivalent yield = muni yield ÷ (1 − tax rate)\n= ${drillRate(y)} ÷ (1 − ${t / 100})\n= ${drillRate(y)} ÷ ${drillR(1 - t / 100, 2)}\n= ${drillPct(tey)}`, { y, t });
    },
  },
  {
    id: "after-tax-yield", name: "After-tax yield", courses: ["sie", "s7", "s66"], topic: "Bonds",
    make(r) {
      const y = drillStep(r, 4, 8, 0.25), t = drillPick(r, [22, 24, 32, 35, 37]), at = y * (1 - t / 100);
      return drillQ(`An investor in the ${t}% bracket buys a corporate bond yielding ${drillRate(y)} (fully taxable). What is the after-tax yield? (Round to two decimals.)`,
        drillPct, at, [y / (1 - t / 100), y * (t / 100), y * (1 + t / 100), y - t / 10],
        `After-tax yield = taxable yield × (1 − tax rate)\n= ${drillRate(y)} × (1 − ${t / 100})\n= ${drillRate(y)} × ${drillR(1 - t / 100, 2)}\n= ${drillPct(at)}`, { y, t });
    },
  },
  {
    id: "accrued-corporate", name: "Accrued interest (30/360)", courses: ["s7"], topic: "Bonds",
    make(r) {
      const sched = drillPick(r, [[0, 1], [1, 15], [2, 1], [3, 15], [4, 1], [5, 15]]); // first coupon month (0=Jan), day
      const m1 = sched[0] + (r() < 0.5 ? 0 : 6), d1 = sched[1];
      let k, d2, days;
      do { k = drillInt(r, 0, 5); d2 = drillInt(r, 1, 28); days = 30 * k + (d2 - d1); } while (days < 5 || days > 175);
      const c = drillStep(r, 3, 8, 0.5), n = drillPick(r, [1, 5, 10]);
      const ai = 1000 * n * (c / 100) * (days / 360);
      const m2 = (m1 + k) % 12, pay2 = (m1 + 6) % 12;
      const p = `A ${drillRate(c)} corporate bond pays interest on ${DRILL_MONTHS[m1 % 12].slice(0, 3)} ${d1} and ${DRILL_MONTHS[pay2].slice(0, 3)} ${d1}. A purchase of ${n === 1 ? "one $1,000 bond" : n + " bonds ($1,000 par each)"} settles on ${DRILL_MONTHS[m2]} ${d2}. Using 30/360, how much accrued interest does the buyer pay? (Interest accrues from the last coupon date up to, not including, settlement. Round to the nearest cent.)`;
      return drillQ(p, drillMoney, ai, [1000 * n * (c / 100) * ((days + 1) / 360), 1000 * n * (c / 100) * (days / 365), 1000 * n * (c / 200) * (days / 360), 1000 * n * (c / 200)],
        `Days (30/360) = 30 × whole months + extra days\n= 30 × ${k} + (${d2} − ${d1}) = ${days} days\nAccrued = par × coupon × days ÷ 360\n= ${drillMoney(1000 * n)} × ${drillRate(c)} × ${days}/360\n= ${drillMoney(ai)}`, { c, n, days });
    },
  },
  {
    id: "accrued-treasury", name: "Accrued interest (actual/actual Treasury)", courses: ["s7"], topic: "Bonds",
    make(r) {
      const periods = [[0, 1, 6, 1, 0], [6, 1, 0, 1, 1], [1, 15, 7, 15, 0], [4, 15, 10, 15, 0], [7, 15, 1, 15, 1], [10, 15, 4, 15, 1]];
      const [ma, da, mb, db, wrap] = drillPick(r, periods);
      const t0 = Date.UTC(2027, ma, da), t1 = Date.UTC(2027 + wrap, mb, db), period = Math.round((t1 - t0) / 864e5);
      const days = drillInt(r, 10, period - 10), ts = new Date(t0 + days * 864e5);
      const c = drillStep(r, 3, 5, 0.25), half = 1000 * (c / 100) / 2, ai = half * days / period;
      const sm = ts.getUTCMonth(), sd = ts.getUTCDate(), sy = ts.getUTCFullYear();
      const d30 = 30 * (((sm - ma) + 12) % 12) + (Math.min(sd, 30) - da);
      const fmtD = (m, d) => DRILL_MONTHS[m].slice(0, 3) + " " + d;
      return drillQ(`A ${drillRate(c)} Treasury note ($1,000 par) last paid interest on ${fmtD(ma, da)}, 2027; the next coupon is ${fmtD(mb, db)}, ${2027 + wrap} (a ${period}-day period). A purchase settles on ${fmtD(sm, sd)}, ${sy}, which is ${days} days after the last coupon. Using actual/actual, what is the accrued interest? (Round to the nearest cent.)`,
        drillMoney, ai, [1000 * (c / 100) * d30 / 360, 1000 * (c / 100) * days / 365, half * (days + 1) / period, 1000 * (c / 100) * days / period],
        `Accrued (actual/actual) = semiannual coupon × days held ÷ days in period\nSemiannual coupon = ${drillRate(c)} × $1,000 ÷ 2 = ${drillMoney(half)}\n= ${drillMoney(half)} × ${days}/${period}\n= ${drillMoney(ai)}`, { c, days, period });
    },
  },
  {
    id: "conversion-parity", name: "Conversion parity", courses: ["sie", "s7"], topic: "Bonds",
    make(r) {
      const cp = drillPick(r, [20, 25, 40, 50, 100, 125]), ratio = 1000 / cp;
      if (r() < 0.5) {
        const B = drillStep(r, 900, 1250, 5), par = B / ratio;
        return drillQ(`A convertible bond ($1,000 par) is convertible at ${drillMoney(cp)} and trades at ${drillMoney(B)}. What is the parity price of the common stock? (Round to the nearest cent.)`,
          drillMoney, par, [cp, B / 100, B / cp, (B / 1000) * cp + 1],
          `Conversion ratio = par ÷ conversion price = $1,000 ÷ ${drillMoney(cp)} = ${drillComma(ratio)} shares\nParity stock price = bond market price ÷ conversion ratio\n= ${drillMoney(B)} ÷ ${ratio}\n= ${drillMoney(par)}`, { kind: "stock", cp, B });
      }
      const S = drillStep(r, cp * 0.7, cp * 1.4, 0.25), par = S * ratio;
      return drillQ(`A convertible bond ($1,000 par) is convertible at ${drillMoney(cp)}. The common stock trades at ${drillMoney(S)}. What is the parity price of the bond?`,
        drillMoney, par, [1000, S * cp, 1000 + (S - cp), (S / cp) * 100],
        `Conversion ratio = $1,000 ÷ ${drillMoney(cp)} = ${drillComma(ratio)} shares\nParity bond price = conversion ratio × stock price\n= ${ratio} × ${drillMoney(S)}\n= ${drillMoney(par)}`, { kind: "bond", cp, S });
    },
  },
  {
    id: "conversion-ratio", name: "Conversion ratio", courses: ["sie", "s7"], topic: "Bonds",
    make(r) {
      const cp = drillPick(r, [10, 16, 20, 25, 40, 50, 80, 100, 125, 200, 250]), ratio = 1000 / cp, n = drillPick(r, [1, 5, 10]);
      const tot = ratio * n;
      return drillQ(`An investor owns ${n === 1 ? "one $1,000 par convertible bond" : n + " convertible bonds ($1,000 par each)"} with a conversion price of ${drillMoney(cp)}. How many shares are received on conversion?`,
        drillShares, tot, [cp * n, (1000 * n) / (cp * 10), ratio, cp * 10 * n],
        `Conversion ratio = par ÷ conversion price\n= $1,000 ÷ ${drillMoney(cp)} = ${ratio} shares per bond\n× ${n} bond${n > 1 ? "s" : ""}\n= ${drillShares(tot)}`, { cp, n });
    },
  },
  /* ===================== Funds ===================== */
  {
    id: "nav", name: "Net asset value per share", courses: ["sie", "s7"], topic: "Investment companies",
    make(r) {
      const sh = drillPick(r, [2, 4, 5, 8, 10, 20]) * 1e6, nav = drillStep(r, 8, 40, 0.01), L = drillStep(r, 1, 20, 0.5) * 1e6;
      const A = drillR(nav * sh + L, 0);
      return drillQ(`A mutual fund has total assets of ${drillMoney(A)}, liabilities of ${drillMoney(L)}, and ${drillComma(sh)} shares outstanding. What is the NAV per share? (Round to the nearest cent.)`,
        drillMoney, (A - L) / sh, [A / sh, (A + L) / sh, ((A - L) / sh) / (1 - 0.0575)],
        `NAV per share = (total assets − liabilities) ÷ shares outstanding\n= (${drillMoney(A)} − ${drillMoney(L)}) ÷ ${drillComma(sh)}\n= ${drillMoney((A - L) / sh)}`, { A, L, sh });
    },
  },
  {
    id: "pop", name: "Public offering price", courses: ["sie", "s7"], topic: "Investment companies",
    make(r) {
      const nav = drillStep(r, 8, 40, 0.01), sc = drillPick(r, [2.5, 3.5, 4, 4.5, 5, 5.5, 5.75]), pop = nav / (1 - sc / 100);
      return drillQ(`A Class A fund share has a NAV of ${drillMoney(nav)} and a ${drillRate(sc)} sales charge. What is the public offering price? (Round to the nearest cent.)`,
        drillMoney, pop, [nav * (1 + sc / 100), nav * (1 - sc / 100), nav, nav + sc],
        `POP = NAV ÷ (1 − sales charge %)\nThe sales charge is a percent of POP, not of NAV\n= ${drillMoney(nav)} ÷ (1 − ${drillR(sc / 100, 4)})\n= ${drillMoney(nav)} ÷ ${drillR(1 - sc / 100, 4)}\n= ${drillMoney(pop)}`, { nav, sc });
    },
  },
  {
    id: "sales-charge-pct", name: "Sales charge % from NAV and POP", courses: ["sie", "s7"], topic: "Investment companies",
    make(r) {
      const nav = drillStep(r, 8, 40, 0.01), sc0 = drillPick(r, [2.5, 3.5, 4, 4.5, 5, 5.5, 5.75]), pop = drillR(nav / (1 - sc0 / 100), 2);
      const sc = ((pop - nav) / pop) * 100;
      return drillQ(`A fund's NAV is ${drillMoney(nav)} and its public offering price is ${drillMoney(pop)}. What is the sales charge percentage? (Round to two decimals.)`,
        drillPct, sc, [((pop - nav) / nav) * 100, (nav / pop) * 100, (pop - nav) * 10],
        `Sales charge % = (POP − NAV) ÷ POP\n= (${drillMoney(pop)} − ${drillMoney(nav)}) ÷ ${drillMoney(pop)}\n= ${drillMoney(pop - nav)} ÷ ${drillMoney(pop)}\n= ${drillPct(sc)}`, { nav, pop });
    },
  },
  {
    id: "breakpoint", name: "Breakpoint savings", courses: ["sie", "s7"], topic: "Investment companies",
    make(r) {
      const tiers = [[0, 5.75], [25000, 5], [50000, 4.5], [100000, 3.5], [250000, 2.5]];
      const i = drillInt(r, 1, 4), [th, rate] = tiers[i], prev = tiers[i - 1][1];
      const A = th + drillStep(r, 1000, i === 4 ? 40000 : (tiers[i + 1][0] - th) / 2, 1000);
      const save = A * (prev - rate) / 100;
      const table = tiers.map(([t, s], j) => (j < 4 ? `${drillMoney(t)}–${drillMoney(tiers[j + 1][0] - 1)}: ${s}%` : `${drillMoney(t)}+: ${s}%`)).join("; ");
      return drillQ(`Sales charge schedule: ${table}. An investor puts in ${drillMoney(A)} and qualifies for the ${rate}% breakpoint. Compared with the next-higher charge (${prev}%), how much does the breakpoint save?`,
        drillMoney, save, [A * rate / 100, A * prev / 100, (A - th) * (prev - rate) / 100, (prev - rate) * 1000],
        `Savings = amount invested × (higher rate − breakpoint rate)\n= ${drillMoney(A)} × (${prev}% − ${rate}%)\n= ${drillMoney(A)} × ${drillR(prev - rate, 2)}%\n= ${drillMoney(save)}`, { A, prev, rate });
    },
  },
  /* ===================== Equity ===================== */
  {
    id: "dividend-yield", name: "Dividend yield", courses: ["sie", "s7", "s66"], topic: "Equity",
    make(r) {
      const P = drillStep(r, 20, 150, 0.5), q = drillStep(r, 0.1, 1.5, 0.05), eps = drillR(4 * q * drillStep(r, 1.5, 4, 0.5), 2);
      const dy = (4 * q / P) * 100;
      return drillQ(`A stock trades at ${drillMoney(P)}, earns ${drillMoney(eps)} per share, and pays a quarterly dividend of ${drillMoney(q)}. What is its dividend yield? (Round to two decimals.)`,
        drillPct, dy, [(q / P) * 100, (4 * q / eps) * 100, (eps / P) * 100, (4 * q / P) * 50],
        `Dividend yield = annual dividends ÷ market price\nAnnual dividend = ${drillMoney(q)} × 4 = ${drillMoney(4 * q)}\n= ${drillMoney(4 * q)} ÷ ${drillMoney(P)}\n= ${drillPct(dy)}`, { P, q });
    },
  },
  {
    id: "eps", name: "Earnings per share", courses: ["sie", "s7", "s66"], topic: "Equity",
    make(r) {
      const sh = drillPick(r, [1, 2, 4, 5, 8, 10, 20]) * 1e6, NI = drillStep(r, 2, 60, 0.5) * 1e6, pd = drillStep(r, 0.25, Math.min(5, NI / 2e6), 0.25) * 1e6;
      const eps = (NI - pd) / sh;
      return drillQ(`A company reports net income of ${drillMoney(NI)}, pays ${drillMoney(pd)} in preferred dividends, and has ${drillComma(sh)} common shares outstanding. What is EPS? (Round to the nearest cent.)`,
        drillMoney, eps, [NI / sh, (NI + pd) / sh, pd / sh],
        `EPS = (net income − preferred dividends) ÷ common shares outstanding\n= (${drillMoney(NI)} − ${drillMoney(pd)}) ÷ ${drillComma(sh)}\n= ${drillMoney(NI - pd)} ÷ ${drillComma(sh)}\n= ${drillMoney(eps)}`, { NI, pd, sh });
    },
  },
  {
    id: "pe-ratio", name: "Price-to-earnings ratio", courses: ["sie", "s7", "s66"], topic: "Equity",
    make(r) {
      const eps = drillStep(r, 1, 8, 0.25), pe0 = drillStep(r, 8, 35, 0.5), P = drillR(eps * pe0, 2), div = drillR(eps * drillStep(r, 0.2, 0.6, 0.1), 2);
      const pe = P / eps;
      return drillQ(`A stock trades at ${drillMoney(P)}. EPS is ${drillMoney(eps)} and the annual dividend is ${drillMoney(div)}. What is the P/E ratio? (Round to one decimal.)`,
        (n) => drillR(n, 1).toFixed(1), pe, [(eps / P) * 100, P / div, P * eps / 100],
        `P/E = market price ÷ earnings per share\n= ${drillMoney(P)} ÷ ${drillMoney(eps)}\n= ${drillR(pe, 1).toFixed(1)}`, { P, eps });
    },
  },
  /* ===================== Options ===================== */
  {
    id: "option-intrinsic", name: "Call/put intrinsic value", courses: ["sie", "s7"], topic: "Options",
    make(r) {
      const call = r() < 0.5, K = drillStep(r, 25, 150, 5), S = drillR(K + drillStep(r, -12, 12, 0.5), 2);
      const iv = Math.max(0, call ? S - K : K - S), tv = drillStep(r, 0.5, 4, 0.25), prem = iv + tv;
      return drillQ(`An XYZ ${K} ${call ? "call" : "put"} is trading at a premium of ${drillMoney(prem)}. XYZ stock is at ${drillMoney(S)}. What is the option's intrinsic value per share?`,
        drillMoney, iv, [Math.abs(S - K) === iv ? tv : Math.abs(S - K), prem, iv * 100, iv + prem],
        `${call ? "Call intrinsic = stock price − strike" : "Put intrinsic = strike − stock price"} (never below $0)\n= ${call ? `${drillMoney(S)} − ${drillMoney(K)}` : `${drillMoney(K)} − ${drillMoney(S)}`}${iv === 0 ? " → not positive, so the option is out of (or at) the money" : ""}\n${iv === 0 ? `All of the ${drillMoney(prem)} premium is time value` : `The other ${drillMoney(tv)} of the ${drillMoney(prem)} premium is time value`}\nIntrinsic value = ${drillMoney(iv)}`, { call, K, S });
    },
  },
  drillOptionBasic("long-call"),
  drillOptionBasic("long-put"),
  drillOptionBasic("short-call"),
  drillOptionBasic("short-put"),
  {
    id: "covered-call", name: "Covered call", courses: ["sie", "s7"], topic: "Options",
    make(r) {
      const S0 = drillStep(r, 25, 120, 1), K = Math.ceil(S0 / 5) * 5 + drillPick(r, [0, 5, 10]), P = drillStep(r, 1, 6, 0.5), m = drillPick(r, ["be", "gain", "loss"]);
      const p0 = `An investor buys 100 shares of XYZ at ${drillMoney(S0)} and writes 1 XYZ ${K} call for a premium of ${drillMoney(P)}. `;
      if (m === "be") return drillQ(p0 + "What is the breakeven stock price?", drillMoney, S0 - P, [S0 + P, K + P, K - P],
        `Covered call breakeven = stock cost − premium\n= ${drillMoney(S0)} − ${drillMoney(P)}\n= ${drillMoney(S0 - P)}`, { m, S0, K, P });
      if (m === "gain") { const g = (K - S0 + P) * 100; return drillQ(p0 + "What is the maximum gain?", drillMoney, g, [P * 100, (K + P) * 100, DRILL_UNL, (K - S0) * 100],
        `Max gain = (strike − stock cost + premium) × 100 (stock is called away at the strike)\n= (${drillMoney(K)} − ${drillMoney(S0)} + ${drillMoney(P)}) × 100\n= ${drillMoney(g)}`, { m, S0, K, P }); }
      const L = (S0 - P) * 100;
      return drillQ(p0 + "What is the maximum loss?", drillMoney, L, [S0 * 100, DRILL_UNL, (K - P) * 100, P * 100],
        `Max loss = (stock cost − premium) × 100 (stock falls to $0)\n= (${drillMoney(S0)} − ${drillMoney(P)}) × 100\n= ${drillMoney(L)}`, { m, S0, K, P });
    },
  },
  {
    id: "protective-put", name: "Protective put", courses: ["sie", "s7"], topic: "Options",
    make(r) {
      const S0 = drillStep(r, 25, 120, 1), K = Math.floor(S0 / 5) * 5 - drillPick(r, [0, 5]), P = drillStep(r, 1, 6, 0.5), m = drillPick(r, ["be", "gain", "loss"]);
      const p0 = `An investor buys 100 shares of XYZ at ${drillMoney(S0)} and buys 1 XYZ ${K} put for a premium of ${drillMoney(P)}. `;
      if (m === "be") return drillQ(p0 + "What is the breakeven stock price?", drillMoney, S0 + P, [S0 - P, K - P, K + P],
        `Long stock + long put breakeven = stock cost + premium\n= ${drillMoney(S0)} + ${drillMoney(P)}\n= ${drillMoney(S0 + P)}`, { m, S0, K, P });
      if (m === "gain") return drillQ(p0 + "What is the maximum gain?", (s) => s, DRILL_UNL, [drillMoney((K - P) * 100), drillMoney(P * 100), drillMoney((S0 + P) * 100)],
        `The investor owns the stock, which can rise without limit; the put only costs the premium\n= ${DRILL_UNL}`, { m, S0, K, P });
      const L = (S0 - K + P) * 100;
      return drillQ(p0 + "What is the maximum loss?", drillMoney, L, [P * 100, (S0 - K) * 100, (S0 + P) * 100, (S0 - P) * 100],
        `Max loss = (stock cost − put strike + premium) × 100 (the put floors the sale price at the strike)\n= (${drillMoney(S0)} − ${drillMoney(K)} + ${drillMoney(P)}) × 100\n= ${drillMoney(L)}`, { m, S0, K, P });
    },
  },
  {
    id: "long-straddle", name: "Long straddle", courses: ["s7"], topic: "Options",
    make(r) {
      const K = drillStep(r, 30, 150, 5), Pc = drillStep(r, 1, 7, 0.5), Pp = drillStep(r, 1, 7, 0.5), T = Pc + Pp;
      const pair = (a, b) => `${drillMoney(a)} and ${drillMoney(b)}`;
      const p0 = `An investor buys 1 XYZ ${K} call for ${drillMoney(Pc)} and 1 XYZ ${K} put for ${drillMoney(Pp)} (same stock and expiration). `;
      if (r() < 0.6) return drillQ(p0 + "What are the two breakeven prices?", (s) => s, pair(K - T, K + T), [pair(K - Pc, K + Pc), pair(K - Pp, K + Pp), pair(K - T / 2, K + T / 2), pair(K - 2 * T, K + 2 * T), pair(K, K + T), pair(K - T, K)],
        `Total premium = ${drillMoney(Pc)} + ${drillMoney(Pp)} = ${drillMoney(T)}\nBreakevens = strike ± total premium\n= ${drillMoney(K)} − ${drillMoney(T)} and ${drillMoney(K)} + ${drillMoney(T)}\n= ${pair(K - T, K + T)}`, { m: "be", K, Pc, Pp });
      return drillQ(p0 + "What is the maximum loss?", drillMoney, T * 100, [Pc * 100, T, DRILL_UNL, Math.abs(Pc - Pp) * 100],
        `Max loss = total premium × 100 (stock sits exactly at the strike at expiration)\n= (${drillMoney(Pc)} + ${drillMoney(Pp)}) × 100\n= ${drillMoney(T * 100)}`, { m: "loss", K, Pc, Pp });
    },
  },
  {
    id: "option-spread", name: "Debit/credit spreads", courses: ["s7"], topic: "Options",
    make(r) {
      const type = drillPick(r, ["bull-call", "bear-put", "bear-call", "bull-put"]), w = drillPick(r, [5, 10]);
      const K1 = drillStep(r, 30, 140, 5), K2 = K1 + w, net = drillStep(r, 0.5, w - 1, 0.5), cheap = drillStep(r, 0.5, 4, 0.5), dear = cheap + net;
      const call = type.endsWith("call"), debit = type === "bull-call" || type === "bear-put";
      // calls: lower strike is dearer; puts: higher strike is dearer
      const pLow = call ? dear : cheap, pHigh = call ? cheap : dear;
      const legs = type === "bull-call" ? `buys 1 XYZ ${K1} call at ${drillMoney(pLow)} and sells 1 XYZ ${K2} call at ${drillMoney(pHigh)}`
        : type === "bear-put" ? `buys 1 XYZ ${K2} put at ${drillMoney(pHigh)} and sells 1 XYZ ${K1} put at ${drillMoney(pLow)}`
        : type === "bear-call" ? `sells 1 XYZ ${K1} call at ${drillMoney(pLow)} and buys 1 XYZ ${K2} call at ${drillMoney(pHigh)}`
        : `sells 1 XYZ ${K2} put at ${drillMoney(pHigh)} and buys 1 XYZ ${K1} put at ${drillMoney(pLow)}`;
      const m = drillPick(r, ["be", "gain", "loss"]);
      const p0 = `An investor ${legs} (same stock and expiration). `;
      const label = `Net ${debit ? "debit" : "credit"} = ${drillMoney(dear)} − ${drillMoney(cheap)} = ${drillMoney(net)}`;
      if (m === "be") {
        const be = call ? K1 + net : K2 - net;
        return drillQ(p0 + "What is the breakeven stock price?", drillMoney, be, [call ? K2 + net : K1 - net, call ? K1 - net : K2 + net, call ? K2 - net : K1 + net, call ? K1 : K2],
          `${label}\nCall spread breakeven = lower strike + net premium; put spread breakeven = higher strike − net premium\n= ${drillMoney(call ? K1 : K2)} ${call ? "+" : "−"} ${drillMoney(net)}\n= ${drillMoney(be)}`, { type, m, K1, K2, net });
      }
      const small = net * 100, big = (w - net) * 100;
      const ans = (m === "gain") === debit ? big : small;
      return drillQ(p0 + `What is the maximum ${m}?`, drillMoney, ans, [ans === big ? small : big, w * 100, ans / 100, DRILL_UNL],
        `${label}\n${debit ? "Debit spread: max loss = net debit; max gain = strike difference − net debit" : "Credit spread: max gain = net credit; max loss = strike difference − net credit"}\n${ans === small ? `= ${drillMoney(net)} × 100` : `= (${drillMoney(w)} − ${drillMoney(net)}) × 100`}\n= ${drillMoney(ans)}`, { type, m, K1, K2, net });
    },
  },
  /* ===================== Margin ===================== */
  {
    id: "regt-deposit", name: "Reg T initial deposit", courses: ["sie", "s7"], topic: "Margin",
    make(r) {
      let N, p; do { N = drillStep(r, 100, 1000, 100); p = drillStep(r, 20, 120, 0.5); } while (N * p < 4000);
      const X = N * p, dep = X * 0.5;
      return drillQ(`A customer buys ${drillComma(N)} shares at ${drillMoney(p)} in a new margin account. What is the Regulation T deposit required?`,
        drillMoney, dep, [X * 0.25, X, X * 0.3, X * 0.75],
        `Reg T requirement = 50% of the purchase price (here well above the $2,000 minimum)\nPurchase = ${drillComma(N)} × ${drillMoney(p)} = ${drillMoney(X)}\n= 50% × ${drillMoney(X)}\n= ${drillMoney(dep)}`, { N, p });
    },
  },
  {
    id: "margin-equity", name: "Margin account equity", courses: ["s7"], topic: "Margin",
    make(r) {
      const N = drillStep(r, 100, 1000, 100), p = drillStep(r, 20, 100, 1), p2 = drillR(p * drillStep(r, 0.8, 1.3, 0.05), 2);
      const X = N * p, DR = X / 2, Y = N * p2, eq = Y - DR;
      return drillQ(`A customer buys ${drillComma(N)} shares at ${drillMoney(p)} in a margin account, depositing the 50% Reg T requirement. The stock moves to ${drillMoney(p2)}. What is the account's equity?`,
        drillMoney, eq, [Y - X, X / 2, Y / 2, Y],
        `Debit balance = purchase − deposit = ${drillMoney(X)} − ${drillMoney(X / 2)} = ${drillMoney(DR)}\nEquity = long market value − debit balance\n= ${drillMoney(Y)} − ${drillMoney(DR)}\n= ${drillMoney(eq)}`, { N, p, p2 });
    },
  },
  {
    id: "maint-call-long", name: "Maintenance call price (long)", courses: ["s7"], topic: "Margin",
    make(r) {
      const N = drillStep(r, 100, 1000, 100), p = drillStep(r, 20, 120, 1), DR = N * p / 2, cp = DR / 0.75 / N;
      return drillQ(`A customer buys ${drillComma(N)} shares at ${drillMoney(p)} on margin, depositing the 50% Reg T requirement. With 25% minimum maintenance, at what share price will a maintenance call be issued? (Round to the nearest cent.)`,
        drillMoney, cp, [DR / 0.25 / N, (DR * 1.3) / N, p * 0.75, (DR / 1.3) / N],
        `Debit balance = ${drillMoney(N * p)} × 50% = ${drillMoney(DR)}\nLong call point (market value) = debit ÷ 0.75\n= ${drillMoney(DR)} ÷ 0.75 = ${drillMoney(DR / 0.75)}\nPer share = ${drillMoney(DR / 0.75)} ÷ ${drillComma(N)}\n= ${drillMoney(cp)}`, { N, p });
    },
  },
  {
    id: "maint-call-short", name: "Maintenance call price (short)", courses: ["s7"], topic: "Margin",
    make(r) {
      const N = drillStep(r, 100, 1000, 100), p = drillStep(r, 20, 120, 1), CR = N * p * 1.5, cp = CR / 1.3 / N;
      return drillQ(`A customer sells short ${drillComma(N)} shares at ${drillMoney(p)}, depositing the 50% Reg T requirement. With 30% minimum maintenance, at what share price will a maintenance call be issued? (Round to the nearest cent.)`,
        drillMoney, cp, [p / 1.3, CR / 0.75 / N, (CR * 0.7) / N, p * 1.3],
        `Credit balance = short proceeds + 50% deposit = ${drillMoney(N * p)} + ${drillMoney(N * p / 2)} = ${drillMoney(CR)}\nShort call point (market value) = credit ÷ 1.30\n= ${drillMoney(CR)} ÷ 1.30 = ${drillMoney(CR / 1.3)}\nPer share = ${drillMoney(CR / 1.3)} ÷ ${drillComma(N)}\n= ${drillMoney(cp)}`, { N, p });
    },
  },
  {
    id: "sma", name: "SMA / excess equity", courses: ["s7"], topic: "Margin",
    make(r) {
      const N = drillStep(r, 100, 1000, 100), p = drillStep(r, 20, 100, 1), p2 = p + drillStep(r, 2, 30, 1);
      const X = N * p, DR = X / 2, Y = N * p2, sma = Y / 2 - DR, bp = sma * 2, askBp = r() < 0.4;
      const base = `Excess equity (SMA) = equity − 50% Reg T on current value\nEquity = ${drillMoney(Y)} − ${drillMoney(DR)} = ${drillMoney(Y - DR)}\n= ${drillMoney(Y - DR)} − ${drillMoney(Y / 2)}\n= ${drillMoney(sma)}`;
      const p0 = `A customer buys ${drillComma(N)} shares at ${drillMoney(p)} on margin (50% Reg T, no other activity). The stock rises to ${drillMoney(p2)}. `;
      if (askBp) return drillQ(p0 + "What is the account's buying power?", drillMoney, bp, [sma, Y - X, (Y - DR) * 2], `${base}\nBuying power = SMA ÷ 50% = 2 × SMA\n= 2 × ${drillMoney(sma)}\n= ${drillMoney(bp)}`, { m: "bp", N, p, p2 });
      return drillQ(p0 + "How much SMA (excess equity) does the account have?", drillMoney, sma, [Y - X, Y - DR, bp], base, { m: "sma", N, p, p2 });
    },
  },
  /* ===================== Portfolio / time value ===================== */
  {
    id: "rule-of-72", name: "Rule of 72", courses: ["s66"], topic: "Time value of money",
    make(r) {
      if (r() < 0.5) {
        const rate = drillPick(r, [2, 3, 4, 6, 8, 9, 12]), y = 72 / rate;
        return drillQ(`Using the Rule of 72, about how long does money take to double at ${rate}% a year?`, drillYears, y, [100 / rate, 70 / rate === y ? 50 / rate : 70 / rate, rate * 7.2, 72 / (rate * 2)],
          `Years to double ≈ 72 ÷ annual rate\n= 72 ÷ ${rate}\n= ${drillYears(y)}`, { m: "years", rate });
      }
      const y = drillPick(r, [6, 8, 9, 12, 18, 24]), rate = 72 / y;
      return drillQ(`Using the Rule of 72, what annual return doubles an investment in ${y} years?`, (n) => drillR(n, 2) + "%", rate, [100 / y, 72 / y / 2, y / 72 * 100, 70 / y],
        `Rate ≈ 72 ÷ years to double\n= 72 ÷ ${y}\n= ${rate}%`, { m: "rate", y });
    },
  },
  {
    id: "real-return", name: "Real (inflation-adjusted) return", courses: ["sie", "s7", "s66"], topic: "Time value of money",
    make(r) {
      const n = drillStep(r, 3, 12, 0.5), i = drillStep(r, 1, 5, 0.5), rr = n - i;
      return drillQ(`An investment returns ${drillRate(n)} while inflation is ${drillRate(i)}. What is the approximate real return (nominal minus inflation)?`,
        drillPct, rr, [n + i, n, n / i, i - n, n * (1 - i / 100)],
        `Real return ≈ nominal return − inflation\n= ${drillRate(n)} − ${drillRate(i)}\n= ${drillPct(rr)}`, { n, i });
    },
  },
  {
    id: "future-value", name: "Future value (lump sum)", courses: ["s66"], topic: "Time value of money",
    make(r) {
      const PV = drillStep(r, 1000, 50000, 1000), rate = drillInt(r, 2, 10), n = drillInt(r, 2, 5), fv = PV * Math.pow(1 + rate / 100, n);
      return drillQ(`A client invests ${drillMoney(PV)} at ${rate}% compounded annually for ${n} years. What is the future value? (Round to the nearest dollar.)`,
        (v) => drillMoney(Math.round(v)), fv, [PV * (1 + rate / 100 * n), PV * Math.pow(1 + rate / 100, n - 1), PV * Math.pow(1 + rate / 100, n + 1), PV / Math.pow(1 + rate / 100, n)],
        `FV = PV × (1 + r)^n\n= ${drillMoney(PV)} × (1 + ${rate / 100})^${n}\n= ${drillMoney(PV)} × ${drillR(Math.pow(1 + rate / 100, n), 6)}\n= ${drillMoney(Math.round(fv))}`, { PV, rate, n });
    },
  },
  {
    id: "present-value", name: "Present value (lump sum)", courses: ["s66"], topic: "Time value of money",
    make(r) {
      const FV = drillStep(r, 10000, 200000, 5000), rate = drillInt(r, 2, 10), n = drillInt(r, 2, 5), pv = FV / Math.pow(1 + rate / 100, n);
      return drillQ(`A client needs ${drillMoney(FV)} in ${n} years and can earn ${rate}% compounded annually. How much must be invested today? (Round to the nearest dollar.)`,
        (v) => drillMoney(Math.round(v)), pv, [FV / (1 + rate / 100 * n), FV * (1 - rate / 100 * n), FV / Math.pow(1 + rate / 100, n - 1), FV * Math.pow(1 - rate / 100, n)],
        `PV = FV ÷ (1 + r)^n\n= ${drillMoney(FV)} ÷ (1 + ${rate / 100})^${n}\n= ${drillMoney(FV)} ÷ ${drillR(Math.pow(1 + rate / 100, n), 6)}\n= ${drillMoney(Math.round(pv))}`, { FV, rate, n });
    },
  },
  {
    id: "capm", name: "CAPM expected return", courses: ["s66"], topic: "Portfolio theory",
    make(r) {
      const rf = drillStep(r, 2, 5, 0.5), rm = drillStep(r, 7, 12, 0.5), b = drillStep(r, 0.5, 1.8, 0.1), er = rf + b * (rm - rf);
      return drillQ(`The risk-free rate is ${drillRate(rf)}, the expected market return is ${drillRate(rm)}, and a stock's beta is ${b}. What is the stock's expected return under CAPM? (Round to two decimals.)`,
        drillPct, er, [b * rm, rf + b * rm, rm + b * (rm - rf), b * (rm - rf)],
        `CAPM: E(R) = Rf + β × (Rm − Rf)\n= ${drillRate(rf)} + ${b} × (${drillRate(rm)} − ${drillRate(rf)})\n= ${drillRate(rf)} + ${b} × ${drillR(rm - rf, 2)}%\n= ${drillPct(er)}`, { rf, rm, b });
    },
  },
  {
    id: "sharpe", name: "Sharpe ratio", courses: ["s66"], topic: "Portfolio theory",
    make(r) {
      const rp = drillStep(r, 6, 16, 0.5), rf = drillStep(r, 2, 5, 0.5), sd = drillStep(r, 8, 25, 1), b = drillStep(r, 0.6, 1.6, 0.1), s = (rp - rf) / sd;
      const f = (n) => drillR(n, 2).toFixed(2);
      return drillQ(`A portfolio returned ${drillRate(rp)} with a standard deviation of ${sd}% and a beta of ${b}. The risk-free rate is ${drillRate(rf)}. What is the Sharpe ratio? (Round to two decimals.)`,
        f, s, [rp / sd, (rp - rf) / b, sd / (rp - rf), (rp + rf) / sd],
        `Sharpe = (portfolio return − risk-free rate) ÷ standard deviation\n= (${drillRate(rp)} − ${drillRate(rf)}) ÷ ${sd}%\n= ${drillR(rp - rf, 2)} ÷ ${sd}\n= ${f(s)}`, { rp, rf, sd });
    },
  },
  /* ===================== Tax ===================== */
  {
    id: "capital-loss", name: "Capital loss offset and carryforward", courses: ["sie", "s7", "s66"], topic: "Taxation",
    make(r) {
      const G = drillStep(r, 1000, 20000, 500), N = drillStep(r, 500, 15000, 500), L = G + N;
      const ded = Math.min(3000, N), cf = N - ded, askCf = N > 3000 && r() < 0.5;
      const p0 = `A single filer has ${drillMoney(G)} of capital gains and ${drillMoney(L)} of capital losses this year, plus ample ordinary income. `;
      const x = `Net capital loss = losses − gains = ${drillMoney(L)} − ${drillMoney(G)} = ${drillMoney(N)}\nDeduct against ordinary income: up to $3,000 a year ($1,500 married filing separately)\nDeduction = smaller of $3,000 and ${drillMoney(N)}\n= ${drillMoney(ded)}`;
      if (askCf) return drillQ(p0 + "How much loss carries forward to next year?", drillMoney, cf, [L - 3000, N, 0, L - G - 1500],
        `${x}\nCarryforward = net loss − amount deducted\n= ${drillMoney(N)} − ${drillMoney(ded)}\n= ${drillMoney(cf)}`, { m: "cf", G, L });
      return drillQ(p0 + "How much can be deducted against ordinary income this year?", drillMoney, ded, [N === ded ? 3000 : N, L, 0, 1500, L - 3000],
        x, { m: "ded", G, L });
    },
  },
  {
    id: "wash-sale", name: "Wash sale adjusted basis", courses: ["sie", "s7", "s66"], topic: "Taxation",
    make(r) {
      const N = drillStep(r, 100, 500, 50), b1 = drillStep(r, 20, 120, 1), s = drillR(b1 - drillStep(r, 2, 15, 1), 2), b2 = drillR(s + drillStep(r, -3, 3, 0.5), 2);
      const loss = b1 - s, adj = b2 + loss;
      return drillQ(`An investor buys ${N} shares at ${drillMoney(b1)}, sells them at ${drillMoney(s)} (a loss), and 20 days later buys ${N} shares of the same stock at ${drillMoney(b2)}. What is the cost basis per share of the new shares?`,
        drillMoney, adj, [b2, b2 - loss, b1, s],
        `The rebuy within 30 days makes this a wash sale: the loss is disallowed and added to the new basis\nDisallowed loss per share = ${drillMoney(b1)} − ${drillMoney(s)} = ${drillMoney(loss)}\nAdjusted basis = new purchase price + disallowed loss\n= ${drillMoney(b2)} + ${drillMoney(loss)}\n= ${drillMoney(adj)}`, { b1, s, b2 });
    },
  },
  {
    id: "reinvest-basis", name: "Cost basis with reinvested dividends", courses: ["sie", "s7", "s66"], topic: "Taxation",
    make(r) {
      const X = drillStep(r, 5000, 50000, 500), Y = drillR(X * drillStep(r, 1.1, 1.8, 0.05), 0), D = drillStep(r, 250, Math.min(5000, (Y - X) / 2), 50);
      const g = Y - X - D;
      return drillQ(`An investor put ${drillMoney(X)} into a mutual fund and reinvested ${drillMoney(D)} of taxable dividends over the years. The whole position is sold for ${drillMoney(Y)}. What is the capital gain?`,
        drillMoney, g, [Y - X, Y - X + D, Y - D, Y],
        `Reinvested dividends were taxed when paid, so they add to basis\nCost basis = original investment + reinvested dividends = ${drillMoney(X)} + ${drillMoney(D)} = ${drillMoney(X + D)}\nGain = sale proceeds − cost basis\n= ${drillMoney(Y)} − ${drillMoney(X + D)}\n= ${drillMoney(g)}`, { X, D, Y });
    },
  },
  /* ===================== Retirement ===================== */
  {
    id: "rmd", name: "Required minimum distribution", courses: ["s7", "s66"], topic: "Retirement plans",
    make(r) {
      const age = drillInt(r, 74, 86), div = DRILL_ULT[age], bal = drillStep(r, 100000, 2000000, 5000), rmd = bal / div;
      const nxt = DRILL_ULT[age + 1], prv = DRILL_ULT[age - 1];
      return drillQ(`An IRA owner turns ${age} this year. The account was worth ${drillMoney(bal)} on December 31 of last year. The IRS Uniform Lifetime Table distribution period for age ${age} is ${div.toFixed(1)}. What is this year's RMD? (Round to the nearest dollar.)`,
        (v) => drillMoney(Math.round(v)), rmd, [bal / prv, bal / nxt, bal * div / 1000, bal * 0.04],
        `RMD = prior year-end balance ÷ distribution period (Uniform Lifetime Table)\n= ${drillMoney(bal)} ÷ ${div.toFixed(1)}\n= ${drillMoney(Math.round(rmd))}`, { age, bal, div });
    },
  },
  {
    id: "ira-room", name: "IRA contribution room (2026)", courses: ["sie", "s7", "s66"], topic: "Retirement plans",
    make(r) {
      const age = drillPick(r, [drillInt(r, 22, 49), drillInt(r, 50, 75), 49, 50]), Y = drillStep(r, 0, 5000, 250);
      const lim = age >= 50 ? 8600 : 7500, room = lim - Y;
      return drillQ(`For 2026, a client who will be ${age} by December 31 has ample earned income and has already put ${drillMoney(Y)} into a traditional IRA. How much more can go into IRAs for 2026? (2026 limit: $7,500, plus a $1,100 catch-up at 50+.)`,
        drillMoney, room, [age >= 50 ? 7500 - Y : 8600 - Y, 7000 - Y, lim, age >= 50 ? 8000 - Y : 8500 - Y],
        `Limit = $7,500${age >= 50 ? " + $1,100 catch-up (age 50+) = $8,600" : " (under 50, no catch-up)"}\nRoom = limit − already contributed\n= ${drillMoney(lim)} − ${drillMoney(Y)}\n= ${drillMoney(room)}`, { age, Y });
    },
  },
  {
    id: "401k-room", name: "401(k) deferral room (2026)", courses: ["s7", "s66"], topic: "Retirement plans",
    make(r) {
      const age = drillPick(r, [drillInt(r, 25, 49), drillInt(r, 50, 59), drillInt(r, 60, 63), drillInt(r, 64, 70)]), Y = drillStep(r, 0, 20000, 500);
      const cu = age >= 60 && age <= 63 ? 11250 : age >= 50 ? 8000 : 0, lim = 24500 + cu, room = lim - Y;
      const alt = [24500, 32500, 35750].filter((l) => l !== lim).map((l) => l - Y);
      return drillQ(`An employee who will be ${age} by December 31, 2026 has deferred ${drillMoney(Y)} of salary into the company 401(k) so far this year. How much more can the employee defer for 2026? (2026: $24,500 base; catch-up $8,000 at 50+, or $11,250 at ages 60–63.)`,
        drillMoney, room, [...alt, 7500 - Y, lim],
        `Limit = $24,500${cu ? ` + ${drillMoney(cu)} catch-up (age ${age}${cu === 11250 ? ", in the 60–63 window" : ""}) = ${drillMoney(lim)}` : " (under 50, no catch-up)"}\nRoom = limit − deferred so far\n= ${drillMoney(lim)} − ${drillMoney(Y)}\n= ${drillMoney(room)}`, { age, Y });
    },
  },
  /* ===================== Insurance ===================== */
  {
    id: "exclusion-ratio", name: "Annuity exclusion ratio", courses: ["lh", "s66"], topic: "Annuities",
    make(r) {
      const pay = drillStep(r, 500, 3000, 100), yrs = drillInt(r, 10, 25), ratio = drillPick(r, [0.4, 0.5, 0.6, 0.75, 0.8]);
      const exp = pay * 12 * yrs, inv = exp * ratio, excl = pay * ratio, tax = pay - excl, askTax = r() < 0.5;
      const x0 = `Expected return = ${drillMoney(pay)} × 12 × ${yrs} = ${drillMoney(exp)}\nExclusion ratio = investment in the contract ÷ expected return\n= ${drillMoney(inv)} ÷ ${drillMoney(exp)} = ${ratio * 100}%\nExcluded (tax-free) part = ${drillMoney(pay)} × ${ratio * 100}% = ${drillMoney(excl)}`;
      return drillQ(`A client annuitizes a nonqualified annuity with a cost basis of ${drillMoney(inv)}. Payments are ${drillMoney(pay)} a month for life, and the client's life expectancy is ${yrs} years. How much of each payment is ${askTax ? "taxable" : "excluded from tax"}?`,
        drillMoney, askTax ? tax : excl, [askTax ? excl : tax, pay, inv / yrs, 0],
        askTax ? `${x0}\nTaxable part = payment − excluded part\n= ${drillMoney(pay)} − ${drillMoney(excl)}\n= ${drillMoney(tax)}` : x0, { pay, yrs, inv, askTax });
    },
  },
  {
    id: "human-life-value", name: "Human life value", courses: ["lh"], topic: "Life insurance",
    make(r) {
      const I = drillStep(r, 40000, 150000, 5000), M = drillR(I * drillStep(r, 0.2, 0.35, 0.05), -2), Y = drillInt(r, 10, 35), hlv = (I - M) * Y;
      return drillQ(`A ${65 - Y}-year-old earns ${drillMoney(I)} a year and spends ${drillMoney(M)} a year on personal maintenance. Retirement is at 65. Ignoring taxes, inflation and interest, what is the human life value?`,
        drillMoney, hlv, [I * Y, M * Y, I - M, (I + M) * Y],
        `Human life value = (annual income − personal maintenance) × years to retirement\n= (${drillMoney(I)} − ${drillMoney(M)}) × ${Y}\n= ${drillMoney(I - M)} × ${Y}\n= ${drillMoney(hlv)}`, { I, M, Y });
    },
  },
  {
    id: "coverage-gap", name: "Needs-based coverage gap", courses: ["lh"], topic: "Life insurance",
    make(r) {
      const fe = drillStep(r, 10000, 25000, 1000), mort = drillStep(r, 100000, 400000, 5000), edu = drillStep(r, 0, 150000, 10000), inc = drillStep(r, 200000, 800000, 10000);
      const grp = drillStep(r, 50000, 200000, 10000), sav = drillStep(r, 10000, 150000, 5000);
      const need = fe + mort + edu + inc, have = grp + sav, gap = need - have;
      return drillQ(`Needs analysis: final expenses ${drillMoney(fe)}, mortgage payoff ${drillMoney(mort)}, college fund ${drillMoney(edu)}, income fund ${drillMoney(inc)}. Existing resources: group life ${drillMoney(grp)}, savings ${drillMoney(sav)}. How much additional life insurance is needed?`,
        drillMoney, gap, [need, need + have, need - grp, need - sav],
        `Coverage gap = total needs − existing resources\nNeeds = ${drillMoney(fe)} + ${drillMoney(mort)} + ${drillMoney(edu)} + ${drillMoney(inc)} = ${drillMoney(need)}\nResources = ${drillMoney(grp)} + ${drillMoney(sav)} = ${drillMoney(have)}\n= ${drillMoney(need)} − ${drillMoney(have)}\n= ${drillMoney(gap)}`, { fe, mort, edu, inc, grp, sav });
    },
  },
  {
    id: "health-claim", name: "Deductible, coinsurance, out-of-pocket max", courses: ["lh"], topic: "Health insurance",
    make(r) {
      const D = drillPick(r, [500, 1000, 1500, 2000, 2500, 3000]), co = drillPick(r, [10, 20, 30]), M = drillStep(r, 4000, 9000, 500);
      const C = drillStep(r, D + 1000, 60000, 500), raw = D + (co / 100) * (C - D), ins = Math.min(raw, M), carrier = C - ins, askCarrier = r() < 0.4;
      const p = `A plan has a ${drillMoney(D)} deductible, ${100 - co}/${co} coinsurance, and a ${drillMoney(M)} out-of-pocket maximum (deductible counts toward it). The insured has a ${drillMoney(C)} covered claim, the first of the year. How much does ${askCarrier ? "the insurer" : "the insured"} pay?`;
      const x = `Insured pays deductible + ${co}% of the rest, capped at the out-of-pocket max\n= ${drillMoney(D)} + ${co}% × (${drillMoney(C)} − ${drillMoney(D)}) = ${drillMoney(raw)}${raw > M ? `\nThat exceeds the ${drillMoney(M)} cap, so the insured pays ${drillMoney(M)}` : ""}\nInsured = ${drillMoney(ins)}`;
      if (askCarrier) return drillQ(p, drillMoney, carrier, [(1 - co / 100) * (C - D), (1 - co / 100) * C, C - D, C - raw],
        `${x}\nInsurer = claim − insured share\n= ${drillMoney(C)} − ${drillMoney(ins)}\n= ${drillMoney(carrier)}`, { D, co, M, C, askCarrier });
      return drillQ(p, drillMoney, ins, [raw > M ? raw : M, (co / 100) * C, D + (co / 100) * C, (co / 100) * (C - D)], x, { D, co, M, C, askCarrier });
    },
  },
  {
    id: "disability-benefit", name: "Disability income replacement", courses: ["lh"], topic: "Disability insurance",
    make(r) {
      const S = drillStep(r, 36000, 180000, 1200), pct = drillPick(r, [50, 60, 66.67, 70]), cap = drillPick(r, [5000, 7500, 10000, 15000]);
      const f = pct === 66.67 ? 2 / 3 : pct / 100, mo = S / 12, raw = mo * f, ben = Math.min(raw, cap);
      const pl = pct === 66.67 ? "66 2/3%" : pct + "%";
      return drillQ(`A group long-term disability plan replaces ${pl} of monthly salary, up to a ${drillMoney(cap)} monthly maximum. An employee earning ${drillMoney(S)} a year becomes disabled. What is the monthly benefit? (Round to the nearest cent.)`,
        drillMoney, ben, [raw > cap ? raw : cap, S * f, mo * (1 - f), mo],
        `Monthly salary = ${drillMoney(S)} ÷ 12 = ${drillMoney(mo)}\nBenefit = monthly salary × ${pl}, capped at ${drillMoney(cap)}\n= ${drillMoney(mo)} × ${pl} = ${drillMoney(raw)}${raw > cap ? `\nAbove the cap, so the benefit is ${drillMoney(cap)}` : ""}\n= ${drillMoney(ben)}`, { S, pct, cap });
    },
  },
];

function drillsFor(courseId) { return DRILLS.filter((g) => g.courses.includes(courseId)); }

const drillState = { n: 0 };
function makeDrill(gen, rnd = Math.random) {
  const q = gen.make(rnd);
  const order = q.o.map((t, i) => ({ t, i }));
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  drillState.n++;
  return { id: "drill." + gen.id + "." + drillState.n, k: "mc", p: q.p, o: order.map((e) => e.t), a: order.findIndex((e) => e.i === q.a), x: q.x, drill: gen.id };
}

if (typeof module === "object" && module.exports) module.exports = { DRILLS, drillsFor, makeDrill, drillMoney, drillPct };
