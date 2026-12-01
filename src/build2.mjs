import fs from "fs";
const ids = ["sie", "s7", "s66", "lh"];
const courses = [];
// FNV-1a: stable short ids from text, so editing one question doesn't shift the others.
const h = (t) => { let x = 0x811c9dc5; for (const ch of t) { x ^= ch.codePointAt(0); x = Math.imul(x, 0x01000193) >>> 0; } return x.toString(36); };
const seenIds = new Set();
let n = 0;
for (const id of ids) {
  const c = structuredClone((await import(`./courses/${id}.mjs?${Date.now()}`)).default);
  c.units.forEach((u, ui) => { u.rkey = `${c.id}.${h(u.t)}.review`; u.lessons.forEach((l, li) => {
    l.key = `${c.id}.${h(u.t + "|" + l.t)}`;
    l.teach = l.teach.map(([h, b]) => ({ h, b }));
    l.q = l.q.map((q, qi) => {
      n++; const qid = `${c.id}.${h(q[1])}`, k = q[0];
      if (seenIds.has(qid)) throw new Error("duplicate question id " + qid + ": " + q[1]); seenIds.add(qid);
      if (k === "mc" || k === "fill") return { id: qid, k, p: q[1], o: q[2], a: q[3], x: q[4] };
      if (k === "tf") return { id: qid, k, p: q[1], a: q[2], x: q[3] };
      return { id: qid, k, p: q[1], pairs: q[2] };
    });
  }); });
  c.exam.items = { sie: 80, s7: 130, s66: 110, lh: 90 }[c.id];
  courses.push(c);
}
const version = "v3-" + n;
fs.writeFileSync("content.json", JSON.stringify({ version, checked: process.env.CHECKED || new Date().toISOString().slice(0, 10), courses }));
console.log(version, fs.statSync("content.json").size, "bytes");

// Assemble the page: inline feature modules into the main script at the marker.
const mods = ["game", "plan", "listen", "drills", "lab"].map((m) => fs.readFileSync(`js/${m}.js`, "utf8"));
const page = fs.readFileSync("bullpen.html", "utf8");
if (!page.includes("/*@MODULES@*/")) throw new Error("module marker missing");
fs.writeFileSync("app.html", page.replace("/*@MODULES@*/", () => mods.join("\n\n")));
console.log("app.html", fs.statSync("app.html").size, "bytes");
