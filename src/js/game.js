/* ---------- game: levels, daily quests, weekly challenge, achievements ---------- */
// Lifetime stats live in S.g, today's counters in S.day.c. Everything else derives from those.

const LEVEL_TITLES = [[1, "Intern"], [3, "Trainee"], [5, "Rookie Rep"], [8, "Registered Rep"], [12, "Senior Advisor"], [16, "Branch Leader"], [20, "Managing Partner"], [25, "Legend of the Bullpen"]];
// XP needed to reach level n: 40 * (n-1) * n / 2 + 10 * (n-1)  (gentle early, steeper later)
function levelXP(n) { return 20 * (n - 1) * n + 10 * (n - 1); }
function levelOf(xp) {
  let n = 1; while (levelXP(n + 1) <= xp) n++;
  let title = LEVEL_TITLES[0][1]; for (const [lv, t] of LEVEL_TITLES) if (n >= lv) title = t;
  return { n, title, from: levelXP(n), to: levelXP(n + 1) };
}

function gameState() {
  if (!S.g) S.g = {};
  const g = S.g;
  g.c = g.c || {}; g.badges = g.badges || {}; g.labs = g.labs || {}; g.freezes = g.freezes || 0;
  g.quests = g.quests || { d: null, done: [] }; g.week = g.week || { k: null, xp: 0, done: false };
  g.questsDone = g.questsDone || 0; g.sweeps = g.sweeps || 0;
  if (!S.day.c) S.day.c = {};
  return g;
}
function weekKey(d = new Date()) { const x = new Date(d); x.setHours(12); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return ymd(x); } // Monday of this week

/* daily quests: three per day, picked from the pool by the date so they're stable all day */
const QUEST_POOL = [
  { id: "lessons2", t: "Finish 2 lessons", key: "lessons", goal: 2 },
  { id: "lessons3", t: "Finish 3 lessons", key: "lessons", goal: 3 },
  { id: "right20", t: "Answer 20 questions right", key: "right", goal: 20 },
  { id: "right35", t: "Answer 35 questions right", key: "right", goal: 35 },
  { id: "drills8", t: "Solve 8 math drills", key: "drills", goal: 8 },
  { id: "drills15", t: "Solve 15 math drills", key: "drills", goal: 15 },
  { id: "reviews10", t: "Answer 10 spaced-review cards", key: "reviews", goal: 10 },
  { id: "combo5", t: "Hit a 5-answer combo", key: "combo", goal: 5 },
  { id: "combo10", t: "Hit a 10-answer combo", key: "combo", goal: 10 },
  { id: "labs2", t: "Explore 2 Lab diagrams", key: "labs", goal: 2 },
  { id: "perfect1", t: "Finish a lesson with no mistakes", key: "perfect", goal: 1 },
  { id: "exam80", t: "Score 80% or better on an exam sim", key: "exam80", goal: 1 },
  { id: "listen1", t: "Listen to a lesson's notes", key: "listens", goal: 1 },
  { id: "weak1", t: "Train your weak spots once", key: "weak", goal: 1 },
];
function hashStr(t) { let x = 2166136261; for (const ch of t) { x ^= ch.codePointAt(0); x = Math.imul(x, 16777619) >>> 0; } return x; }
function todaysQuests() {
  const seed = hashStr(today() + "bullpen"), keys = new Set(), out = [];
  const pool = QUEST_POOL.slice().sort((a, b) => hashStr(a.id + seed) - hashStr(b.id + seed));
  for (const q of pool) { if (keys.has(q.key)) continue; keys.add(q.key); out.push(q); if (out.length === 3) break; }
  return out;
}
const WEEKLY = { t: "Earn 300 XP this week", goal: 300, reward: "a streak freeze" };

/* achievements */
const BADGES = [
  { id: "first", name: "First steps", d: "Finish your first lesson", icon: "star", test: (g) => (g.c.lessons || 0) >= 1 },
  { id: "perfect", name: "Flawless", d: "Finish a lesson with no mistakes", icon: "check", test: (g) => (g.c.perfect || 0) >= 1 },
  { id: "perfect10", name: "Clean sheet", d: "10 lessons with no mistakes", icon: "check", test: (g) => (g.c.perfect || 0) >= 10 },
  { id: "lessons25", name: "Bookworm", d: "Finish 25 lessons", icon: "book", test: (g) => (g.c.lessons || 0) >= 25 },
  { id: "lessons100", name: "Scholar", d: "Finish 100 lessons", icon: "book", test: (g) => (g.c.lessons || 0) >= 100 },
  { id: "streak3", name: "Warming up", d: "3-day streak", icon: "flame", test: () => S.streak.n >= 3 },
  { id: "streak7", name: "On fire", d: "7-day streak", icon: "flame", test: () => S.streak.n >= 7 },
  { id: "streak30", name: "Unstoppable", d: "30-day streak", icon: "flame", test: () => S.streak.n >= 30 },
  { id: "xp1000", name: "Bull market", d: "Earn 1,000 XP", icon: "bolt", test: () => S.xp >= 1000 },
  { id: "xp5000", name: "All-time high", d: "Earn 5,000 XP", icon: "bolt", test: () => S.xp >= 5000 },
  { id: "combo10", name: "Hot hand", d: "10 right answers in a row", icon: "target", test: (g) => (g.c.combo || 0) >= 10 },
  { id: "combo25", name: "In the zone", d: "25 right answers in a row", icon: "target", test: (g) => (g.c.combo || 0) >= 25 },
  { id: "drills25", name: "Number cruncher", d: "Solve 25 math drills", icon: "dumbbell", test: (g) => (g.c.drills || 0) >= 25 },
  { id: "drills150", name: "Human calculator", d: "Solve 150 math drills", icon: "dumbbell", test: (g) => (g.c.drills || 0) >= 150 },
  { id: "lab1", name: "Curious", d: "Explore a Lab diagram", icon: "bulb", test: (g) => Object.keys(g.labs).length >= 1 },
  { id: "laball", name: "Lab rat", d: "Explore every Lab diagram", icon: "bulb", test: (g) => typeof LAB !== "undefined" && LAB.length && LAB.every((l) => g.labs[l.id]) },
  { id: "listen5", name: "Commuter", d: "Listen to 5 lessons' notes", icon: "book", test: (g) => (g.c.listens || 0) >= 5 },
  { id: "review100", name: "Memory palace", d: "Answer 100 spaced-review cards", icon: "clock", test: (g) => (g.c.reviews || 0) >= 100 },
  { id: "fixes25", name: "Comeback kid", d: "Fix 25 questions you'd missed", icon: "target", test: (g) => (g.c.fixes || 0) >= 25 },
  { id: "quests10", name: "Quest taker", d: "Complete 10 daily quests", icon: "star", test: (g) => g.questsDone >= 10 },
  { id: "sweep7", name: "Clean sweep", d: "Finish all 3 daily quests on 7 days", icon: "star", test: (g) => g.sweeps >= 7 },
  { id: "weekly", name: "Strong week", d: "Win a weekly challenge", icon: "chest", test: (g) => (g.c.weeklies || 0) >= 1 },
  { id: "planner", name: "Game plan", d: "Set an exam date", icon: "map", test: () => !!(S.plan && Object.values(S.plan.dates || {}).some(Boolean)) },
  { id: "simpass", name: "Dress rehearsal", d: "Pass any exam sim", icon: "clock", test: (g) => (g.c.simpass || 0) >= 1 },
  { id: "full-sie", name: "SIE ready", d: "Pass a full-length SIE sim", icon: "chest", test: (g) => !!g.full_sie },
  { id: "full-s7", name: "Series 7 ready", d: "Pass a full-length Series 7 sim", icon: "chest", test: (g) => !!g.full_s7 },
  { id: "full-s66", name: "Series 66 ready", d: "Pass a full-length Series 66 sim", icon: "chest", test: (g) => !!g.full_s66 },
  { id: "full-lh", name: "Producer ready", d: "Pass a full-length Life & Health sim", icon: "chest", test: (g) => !!g.full_lh },
  { id: "colorado", name: "Rocky Mountain rules", d: "Finish every Colorado lesson", icon: "map", test: () => C.courses.every((c) => c.units.every((u) => !u.co || u.lessons.every((l) => S.done[l.key]))) },
  { id: "fulldeck", name: "Full deck", d: "Start all four courses", icon: "star", test: () => C.courses.every((c) => c.units.some((u) => u.lessons.some((l) => S.done[l.key]))) },
  { id: "owl", name: "Night owl", d: "Study after 10 p.m.", icon: "clock", test: (g) => !!g.owl },
  { id: "lark", name: "Early bird", d: "Study before 7 a.m.", icon: "clock", test: (g) => !!g.lark },
].concat(["sie", "s7", "s66", "lh"].map((cid) => ({ id: "course-" + cid, name: { sie: "SIE", s7: "Series 7", s66: "Series 66", lh: "Life & Health" }[cid] + " complete", d: "Finish every lesson in the course", icon: "chest",
  test: () => { const c = C.courses.find((x) => x.id === cid); return !!c && c.units.every((u) => u.lessons.every((l) => S.done[l.key])); } })));

let unlockQueue = [];
// Count something that happened. key: lessons, perfect, right, drills, reviews, labs, listens, weak, exam80, fixes, simpass.
function gameCount(key, n = 1) {
  const g = gameState();
  S.day.c[key] = (S.day.c[key] || 0) + n;
  g.c[key] = (g.c[key] || 0) + n;
  const h = new Date().getHours(); if (h >= 22) g.owl = 1; if (h < 7) g.lark = 1;
}
function gameMax(key, v) { const g = gameState(); S.day.c[key] = Math.max(S.day.c[key] || 0, v); g.c[key] = Math.max(g.c[key] || 0, v); }

// Check quests, weekly challenge and badges; award XP and queue celebrations. Safe to call often.
function gameCheck() {
  if (!C) return;
  const g = gameState();
  if (g.quests.d !== today()) g.quests = { d: today(), done: [] };
  const qs = todaysQuests();
  let gained = 0;
  for (const q of qs) if (!g.quests.done.includes(q.id) && (S.day.c[q.key] || 0) >= q.goal) {
    g.quests.done.push(q.id); g.questsDone++; gained += 15;
    unlockQueue.push({ kind: "quest", name: q.t, d: "+15 XP" });
  }
  if (qs.every((q) => g.quests.done.includes(q.id)) && !g.quests.swept) { g.quests.swept = true; g.sweeps++; gained += 25; unlockQueue.push({ kind: "quest", name: "Daily sweep", d: "All three quests done. +25 XP" }); }
  if (gained) addXP(gained, true);
  const wk = weekKey();
  if (g.week.k !== wk) g.week = { k: wk, xp: 0, done: false };
  if (!g.week.done && g.week.xp >= WEEKLY.goal) {
    g.week.done = true; g.c.weeklies = (g.c.weeklies || 0) + 1;
    if (g.freezes < 2) g.freezes++;
    unlockQueue.push({ kind: "quest", name: "Weekly challenge won", d: "You earned a streak freeze. It saves your streak if you miss a day." });
  }
  for (const b of BADGES) if (!g.badges[b.id]) { let ok = false; try { ok = b.test(g); } catch (e) {} if (ok) { g.badges[b.id] = today(); unlockQueue.push({ kind: "badge", name: b.name, d: b.d, icon: b.icon }); } }
  save();
}
// Called by addXP so the weekly challenge and level-ups track every point.
function gameOnXP(before, n) {
  const g = gameState();
  const wk = weekKey(); if (g.week.k !== wk) g.week = { k: wk, xp: 0, done: false };
  g.week.xp += n;
  const a = levelOf(before), b = levelOf(S.xp);
  if (b.n > a.n) unlockQueue.push({ kind: "level", name: `Level ${b.n}`, d: b.title === a.title ? "Keep going." : `New title: ${b.title}` });
}
// Streak freeze: missing exactly one day spends a freeze instead of the streak.
function gameStreakGuard(t) {
  const g = gameState();
  if (S.streak.last && dayDiff(S.streak.last, t) === 2 && g.freezes > 0 && S.streak.n > 0) {
    g.freezes--; S.streak.last = addDays(t, -1);
    unlockQueue.push({ kind: "quest", name: "Streak freeze used", d: `Your ${S.streak.n}-day streak is safe.` });
  }
}

// Show queued celebrations one at a time.
function gameCelebrate() {
  if (!unlockQueue.length || document.querySelector(".unlock")) return;
  const u = unlockQueue.shift();
  const el = document.createElement("div");
  el.className = "unlock"; el.setAttribute("role", "status");
  const icon = u.kind === "level" ? "bolt" : u.kind === "quest" ? "star" : u.icon || "star";
  el.innerHTML = `<div class="unlock-medal k-${u.kind}">${ico(icon)}</div><div style="min-width:0"><div class="unlock-k">${u.kind === "badge" ? "Achievement unlocked" : u.kind === "level" ? "Level up" : "Challenge"}</div><b>${esc(u.name)}</b><div class="small">${esc(u.d)}</div></div>`;
  document.body.appendChild(el);
  if (u.kind !== "quest") { beep("win"); confetti(); } else beep("good");
  const close = () => { el.classList.add("out"); setTimeout(() => { el.remove(); gameCelebrate(); }, 250); };
  el.addEventListener("click", close);
  setTimeout(close, 3200);
}

function levelCard() {
  const L = levelOf(S.xp), p = Math.round(((S.xp - L.from) / (L.to - L.from)) * 100);
  return `<div class="card levelcard"><div class="row" style="flex-wrap:nowrap"><div class="lvl">${L.n}</div><div style="flex:1;min-width:0;display:grid;gap:6px">
    <div class="row"><h3>${esc(L.title)}</h3><span class="small mono">${S.xp - L.from}/${L.to - L.from} XP</span></div>
    <div class="bar gold"><i style="width:${p}%"></i></div><span class="small">${L.to - S.xp} XP to level ${L.n + 1}</span></div></div></div>`;
}

function questsView() {
  const g = gameState(); gameCheck();
  const qs = todaysQuests(), wk = g.week;
  const qrow = (q) => { const v = Math.min(q.goal, S.day.c[q.key] || 0), done = g.quests.done.includes(q.id);
    return `<div class="quest ${done ? "done" : ""}"><div class="qicon">${ico(done ? "check" : "target")}</div><div style="flex:1;min-width:0;display:grid;gap:5px"><div class="row"><b>${esc(q.t)}</b><span class="small mono">${v}/${q.goal}</span></div><div class="bar gold"><i style="width:${Math.round((v / q.goal) * 100)}%"></i></div></div><span class="qxp mono">+15</span></div>`; };
  const got = BADGES.filter((b) => g.badges[b.id]).length;
  const tried = Object.values(S.seen).reduce((a, s) => a + s.c + s.w, 0), right = Object.values(S.seen).reduce((a, s) => a + s.c, 0);
  return `<div class="section"><h2>Quests</h2>
  ${levelCard()}
  <div class="card"><div class="row"><h3>Today's quests</h3><span class="small">New ones every day</span></div>${qs.map(qrow).join("")}
    <p class="small">Finish all three for a 25 XP sweep bonus.</p></div>
  <div class="card"><div class="row"><h3>Weekly challenge</h3><span class="small">${g.freezes} streak freeze${g.freezes === 1 ? "" : "s"} saved</span></div>
    <div class="quest ${wk.done ? "done" : ""}"><div class="qicon">${ico(wk.done ? "check" : "chest")}</div><div style="flex:1;min-width:0;display:grid;gap:5px"><div class="row"><b>${WEEKLY.t}</b><span class="small mono">${Math.min(wk.xp, WEEKLY.goal)}/${WEEKLY.goal}</span></div><div class="bar gold"><i style="width:${Math.min(100, Math.round((wk.xp / WEEKLY.goal) * 100))}%"></i></div></div></div>
    <p class="small">Reward: ${WEEKLY.reward}. A freeze protects your streak if you miss one day (you can hold 2).</p></div>
  <div class="grid2">
    <div class="stat c-flame">${ico("flame")}<div><b>${S.streak.n}</b><span>Day streak</span></div></div>
    <div class="stat c-gold">${ico("bolt")}<div><b>${S.xp}</b><span>Total XP</span></div></div>
    <div class="stat" style="color:var(--c)">${ico("star")}<div><b>${g.c.lessons || 0}</b><span>Lessons done</span></div></div>
    <div class="stat" style="color:var(--good)">${ico("target")}<div><b>${tried ? Math.round((right / tried) * 100) + "%" : "–"}</b><span>Accuracy</span></div></div>
  </div>
  <div class="card"><div class="row"><h3>Achievements</h3><span class="small mono">${got}/${BADGES.length}</span></div>
    <div class="badges">${BADGES.map((b) => { const on = !!g.badges[b.id]; return `<div class="badge ${on ? "on" : ""}" title="${esc(b.d)}"><div class="medal">${ico(on ? b.icon : "lock")}</div><b>${esc(b.name)}</b><span>${esc(b.d)}</span></div>`; }).join("")}</div></div>
  </div>`;
}

const GAME_CSS = `
.unlock { position: fixed; z-index: 80; left: 50%; top: calc(14px + env(safe-area-inset-top, 0px)); transform: translateX(-50%); width: min(420px, calc(100% - 32px));
  display: flex; gap: 12px; align-items: center; background: var(--surface); border: 2px solid var(--gold); border-radius: 18px; padding: 12px 14px; box-shadow: 0 12px 30px rgb(0 0 0 / .18); cursor: pointer; animation: drop .35s ease-out; }
.unlock.out { opacity: 0; transform: translate(-50%, -10px); transition: .25s; }
.unlock b { font-family: var(--display); font-size: 18px; display: block; }
.unlock-k { font-size: 11px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--gold); }
.unlock-medal { flex: none; width: 52px; height: 52px; border-radius: 50%; display: grid; place-items: center; background: var(--gold); color: var(--surface); }
.unlock-medal.k-quest { background: var(--c); }
.unlock-medal svg { width: 28px; height: 28px; }
@keyframes drop { from { opacity: 0; transform: translate(-50%, -16px); } }
.levelcard .lvl { flex: none; width: 62px; height: 62px; border-radius: 18px; background: var(--gold); color: var(--surface); display: grid; place-items: center; font: 800 30px var(--display); box-shadow: 0 4px 0 var(--line); }
.quest { display: flex; gap: 12px; align-items: center; padding: 8px 0; }
.quest .qicon { flex: none; width: 38px; height: 38px; border-radius: 12px; background: var(--sunk); color: var(--muted); display: grid; place-items: center; }
.quest .qicon svg { width: 22px; height: 22px; }
.quest.done .qicon { background: var(--good-bg); color: var(--good); }
.quest .qxp { flex: none; color: var(--gold); font-weight: 700; font-size: 13px; }
.quest b { font-size: 15px; }
.badges { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 10px; }
.badge { display: grid; justify-items: center; text-align: center; gap: 4px; padding: 10px 6px; border-radius: 14px; background: var(--sunk); }
.badge .medal { width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; background: var(--line); color: var(--muted); }
.badge .medal svg { width: 24px; height: 24px; }
.badge b { font-size: 13px; line-height: 1.2; color: var(--muted); }
.badge span { font-size: 11px; line-height: 1.25; color: var(--muted); }
.badge.on { background: var(--surface); border: 2px solid var(--gold); }
.badge.on .medal { background: var(--gold); color: var(--surface); }
.badge.on b { color: var(--ink); }
.combo { display: inline-flex; align-items: center; gap: 4px; color: var(--flame); font-weight: 800; font-size: 13px; letter-spacing: .06em; text-transform: uppercase; }
.combo svg { width: 18px; height: 18px; }
`;

if (typeof module === "object" && module.exports) module.exports = { levelOf, levelXP, QUEST_POOL, BADGES };
