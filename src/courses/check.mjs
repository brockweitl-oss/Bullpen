// Validator for a v2 course file. Usage: node v2/check.mjs v2/sie.mjs
import path from "path";
const f = process.argv[2];
const c = (await import(path.resolve(f))).default;
const errs = [], warn = [];
const need = (cond, msg) => { if (!cond) errs.push(msg); };
need(["sie","s7","s66","lh"].includes(c.id), "bad id");
for (const k of ["questions","time","pass","passNum","scored","minutes","note"]) need(c.exam && c.exam[k] !== undefined, "exam." + k + " missing");
need(Array.isArray(c.outline) && c.outline.length, "outline missing");
const secIds = new Set((c.outline||[]).map(s => s.id));
const wsum = (c.outline||[]).reduce((a,s)=>a+s.weight,0);
if (Math.abs(wsum-100) > 1) warn.push("outline weights sum to " + wsum);
need(Array.isArray(c.sources) && c.sources.length, "sources missing");
const perSec = {}; let n = 0; const prompts = new Set();
c.units.forEach((u, ui) => {
  need(u.t && u.d, `unit ${ui} title/desc`);
  need(secIds.has(u.sec), `unit ${ui} sec "${u.sec}" not in outline`);
  u.lessons.forEach((l, li) => {
    const id = `${ui}.${li}`;
    need(l.teach.length >= 1, id + " no teach");
    l.teach.forEach((t, ti) => need(Array.isArray(t) && t.length === 2 && t[0] && t[1], `${id} teach ${ti} shape`));
    if (l.q.length < 4) warn.push(id + " only " + l.q.length + " questions");
    l.q.forEach((q, qi) => {
      const qid = `${id}.${qi}`; n++; perSec[u.sec] = (perSec[u.sec]||0) + 1;
      const k = q[0];
      if (prompts.has(q[1])) errs.push(qid + " duplicate prompt"); prompts.add(q[1]);
      if (k === "mc" || k === "fill") {
        need(Array.isArray(q[2]) && q[2].length >= 3, qid + " options");
        need(Number.isInteger(q[3]) && q[3] >= 0 && q[3] < q[2].length, qid + " answer index");
        need(typeof q[4] === "string" && q[4].length > 10, qid + " explanation");
        if (k === "fill") need((q[1].match(/___/g)||[]).length === 1, qid + " fill needs exactly one ___");
        if (new Set(q[2]).size !== q[2].length) errs.push(qid + " duplicate options");
        if (q[2].some(o => /all of the above|none of the above/i.test(o))) errs.push(qid + " all/none of the above");
      } else if (k === "tf") {
        need(typeof q[2] === "boolean", qid + " tf answer");
        need(typeof q[3] === "string" && q[3].length > 10, qid + " explanation");
      } else if (k === "match") {
        need(Array.isArray(q[2]) && q[2].length >= 3 && q[2].every(p => p.length === 2), qid + " pairs");
        if (new Set(q[2].map(p=>p[0])).size !== q[2].length) errs.push(qid + " duplicate left terms");
      } else errs.push(qid + " unknown kind " + k);
      if (JSON.stringify(q).includes("`")) errs.push(qid + " backtick");
    });
  });
});
const idx = c.units.flatMap(u=>u.lessons.flatMap(l=>l.q.filter(q=>q[0]==="mc").map(q=>q[3])));
const zero = idx.filter(i=>i===0).length;
console.log(`${c.id}: ${c.units.length} units, ${c.units.reduce((a,u)=>a+u.lessons.length,0)} lessons, ${n} questions`);
for (const s of c.outline) console.log(`  ${s.id} ${s.name}: weight ${s.weight}%, questions ${perSec[s.id]||0} (${Math.round((perSec[s.id]||0)/n*100)}%)`);
if (warn.length) console.log("WARN", warn);
if (errs.length) { console.log("ERRORS", errs); process.exit(1); } else console.log("OK");
