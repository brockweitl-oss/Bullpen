/* ---------- study plan: exam dates -> a daily target ---------- */
// Leaves the last 7 days before each exam for review and full-length sims.
const PLAN_ORDER = ["sie", "s7", "s66", "lh"];
function planState() { if (!S.plan) S.plan = { dates: {} }; S.plan.dates = S.plan.dates || {}; return S.plan; }
function planFor(c) {
  const date = planState().dates[c.id];
  const lessons = c.units.flatMap((u) => u.lessons), left = lessons.filter((l) => !S.done[l.key]).length;
  if (!date) return { date: null, left, total: lessons.length };
  const days = dayDiff(today(), date);
  if (days < 0) return { date, days, left, total: lessons.length, phase: "past" };
  const learnDays = Math.max(1, days - 7);
  const phase = days <= 7 ? "final" : "learn";
  return { date, days, left, total: lessons.length, phase, perDay: left ? Math.ceil(left / learnDays) : 0 };
}
function nextExam() {
  let best = null;
  for (const id of PLAN_ORDER) { const c = C.courses.find((x) => x.id === id), p = planFor(c); if (p.date && p.days >= 0 && (!best || p.days < best.p.days)) best = { c, p }; }
  return best;
}
const fmtDate = (d) => new Date(d + "T12:00").toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });

// The "Today" card on the Learn screen.
function todayCard() {
  const c = course(), p = planFor(c), dc = S.day.c || {};
  const due = dueIds(c).length;
  const tasks = [];
  if (p.date && p.phase === "final") {
    tasks.push(["Take a full-length exam sim", (dc.sims || 0) >= 1, (dc.sims || 0) + "/1"]);
    tasks.push(["Train your weak spots", (dc.weak || 0) >= 1, (dc.weak || 0) + "/1"]);
  } else {
    const goal = p.date ? Math.max(1, p.perDay || 1) : 2;
    tasks.push([`Finish ${goal} lesson${goal === 1 ? "" : "s"}`, (dc.lessons || 0) >= goal, Math.min(goal, dc.lessons || 0) + "/" + goal]);
  }
  tasks.push([due ? `Clear ${Math.min(due, 15)} review cards` : "Review cards: all caught up", !due, due ? `${due} due` : ""]);
  tasks.push(["Solve 8 math drills", (dc.drills || 0) >= 8, Math.min(8, dc.drills || 0) + "/8"]);
  const head = p.date ? (p.phase === "past" ? `Your ${esc(c.name)} date (${fmtDate(p.date)}) has passed. Set the next one in Plan.` : p.days === 0 ? `${esc(c.name)} exam is <b>today</b>. You've got this.` : `<b class="mono">${p.days}</b> day${p.days === 1 ? "" : "s"} to the ${esc(c.name)} · ${p.phase === "final" ? "final week: review mode" : `${p.left} lesson${p.left === 1 ? "" : "s"} left`}`)
    : `No exam date yet. <button class="linkbtn" data-go="plan">Set one in Plan</button> and the daily target adjusts to fit.`;
  return `<div class="card today"><div class="row"><h3>Today</h3><span class="small">${head}</span></div>
    <ul class="tasks">${tasks.map(([t, ok, n]) => `<li class="${ok ? "ok" : ""}"><span class="tick">${ok ? ico("check") : ""}</span><span style="flex:1">${t}</span><span class="small mono">${n}</span></li>`).join("")}</ul></div>`;
}

function planView() {
  const st = planState();
  const rows = PLAN_ORDER.map((id) => {
    const c = C.courses.find((x) => x.id === id), p = planFor(c), r = readiness(c).score, need = c.exam.passNum || 70;
    const status = !p.date ? "No date set" : p.phase === "past" ? "Date passed" : p.days === 0 ? "Exam day" : `${p.days} days · ${p.left ? `${p.perDay} lesson${p.perDay === 1 ? "" : "s"}/day` : "all lessons done"}${p.phase === "final" ? " · final week" : ""}`;
    return `<div class="planrow" data-course="${id}"><div class="dot"></div><div style="min-width:0;flex:1;display:grid;gap:4px">
      <div class="row"><b>${esc(c.name)}</b><span class="small mono">readiness ${r}% / ${need}%</span></div>
      <label class="small" for="date-${id}">Exam date</label>
      <input type="date" id="date-${id}" class="dateinput" data-plandate="${id}" value="${esc(p.date || "")}" min="${today()}">
      <span class="small">${status}</span></div></div>`;
  }).join("");
  return `<div class="section"><h2>Study plan</h2>
    <div class="card"><h3>Exam dates</h3><p class="small">Pick a date for each exam. The Today card on Learn turns it into a daily target, and the last week before each exam switches to full-length sims and weak spots.</p>
      ${rows}
      <div class="row" style="justify-content:flex-start"><button class="btn ghost" id="plan10">Fill a 16-week plan</button><button class="skip" id="planclear">Clear dates</button></div>
      <p class="small">The 16-week plan spaces the exams in Edward Jones order: SIE at 4 weeks, Series 7 at 10, Series 66 at 13, Life & Health at 16. Change any date to match your real schedule.</p></div>
  </div>` + roadView() + settingsView();
}
function planFill() {
  const st = planState();
  [["sie", 28], ["s7", 70], ["s66", 91], ["lh", 112]].forEach(([id, d]) => { st.dates[id] = addDays(today(), d); });
  save(); gameCheck(); render();
}

const PLAN_CSS = `
.today { margin-top: 14px; border-color: var(--c); }
.tasks { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.tasks li { display: flex; gap: 10px; align-items: center; font-weight: 600; }
.tasks .tick { flex: none; width: 24px; height: 24px; border-radius: 8px; border: 2px solid var(--line); display: grid; place-items: center; color: var(--surface); }
.tasks .tick svg { width: 16px; height: 16px; }
.tasks li.ok .tick { background: var(--good); border-color: var(--good); }
.tasks li.ok > span:nth-child(2) { color: var(--muted); text-decoration: line-through; }
.linkbtn { border: 0; background: none; padding: 0; color: var(--c); font-weight: 700; cursor: pointer; text-decoration: underline; font-size: inherit; }
.planrow { display: flex; gap: 12px; padding: 10px 0; border-top: 2px solid var(--sunk); }
.planrow .dot { flex: none; width: 12px; height: 12px; margin-top: 6px; border-radius: 4px; background: var(--c); }
.dateinput { font: 600 16px var(--body); padding: 8px 10px; border: 2px solid var(--line); border-radius: 12px; background: var(--bg); color: var(--ink); max-width: 220px; }
`;

if (typeof module === "object" && module.exports) module.exports = { planFor };
