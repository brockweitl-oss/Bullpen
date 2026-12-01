# Integrates game, plan, listen, drills and lab modules into bullpen.html. Run once from src/.
p = 'bullpen.html'
s = open(p).read()

def rep(a, b, count=1):
    global s
    n = s.count(a)
    assert n == count, (n, a[:80])
    s = s.replace(a, b)

# speaker icon
rep('<symbol id="i-target"', '<symbol id="i-speaker" viewBox="0 0 24 24"><path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4V9Zm12.5-1.5a6 6 0 0 1 0 9l-1.4-1.4a4 4 0 0 0 0-6.2l1.4-1.4Zm2.8-2.8a10 10 0 0 1 0 14.6l-1.4-1.4a8 8 0 0 0 0-11.8l1.4-1.4Z"/></symbol>\n    <symbol id="i-flask" viewBox="0 0 24 24"><path fill="currentColor" d="M9 2h6v2h-1v5.2l5.6 9.4A2 2 0 0 1 17.9 22H6.1a2 2 0 0 1-1.7-3.4L10 9.2V4H9V2Zm-.9 13h7.8l-2.4-4H10.5l-2.4 4Z"/></symbol>\n    <symbol id="i-trophy" viewBox="0 0 24 24"><path fill="currentColor" d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3V3Zm0 4H6v1a2 2 0 0 0 1 1.7V7Zm10 0v2.7A2 2 0 0 0 18 8V7h-1Z"/></symbol>\n    <symbol id="i-target"')

# state: streak guard + XP hooks + module marker before first rollDay()
rep('''  if (S.hearts.d !== t) S.hearts = { n: 5, d: t };
  if (S.streak.last && dayDiff(S.streak.last, t) > 1) S.streak.n = 0;''', '''  if (S.hearts.d !== t) S.hearts = { n: 5, d: t };
  gameStreakGuard(t);
  if (S.streak.last && dayDiff(S.streak.last, t) > 1) S.streak.n = 0;''')
rep('''function addXP(n) {
  rollDay();
  S.xp += n; S.day.xp += n;''', '''function addXP(n) {
  rollDay();
  const before = S.xp;
  S.xp += n; S.day.xp += n;
  gameOnXP(before, n);''')
rep('''rollDay();

// Sync progress''', '''function injectCss(id, css) { if (document.getElementById(id)) return; const st = document.createElement("style"); st.id = id; st.textContent = css; document.head.appendChild(st); }

/* ---------- feature modules (src/js/*.js, inlined by the build) ---------- */
/*@MODULES@*/

rollDay();

// Sync progress''')

# nav + routing
rep('''${b("learn", "home", "Learn")}${b("practice", "dumbbell", "Practice")}${b("road", "map", "Roadmap")}${b("profile", "user", "Profile")}</nav>`;''',
    '''${b("learn", "home", "Learn")}${b("practice", "dumbbell", "Practice")}${b("lab", "flask", "Lab")}${b("quests", "trophy", "Quests")}${b("plan", "map", "Plan")}</nav>`;''')
rep('''  const body = tab === "learn" ? learnView() : tab === "practice" ? practiceView() : tab === "road" ? roadView() : profileView();
  app.innerHTML = topbar() + `<main class="main"><div class="col">${body}</div></main>` + nav();''',
    '''  const body = tab === "learn" ? learnView() : tab === "practice" ? practiceView() : tab === "lab" ? labView() : tab === "quests" ? questsView() : planView();
  app.innerHTML = topbar() + `<main class="main"><div class="col">${body}</div></main>` + nav();
  setTimeout(gameCelebrate, 300);''')
rep('<button class="chip c-flame" data-go="profile" title="Day streak">', '<button class="chip c-flame" data-go="quests" title="Day streak">')
rep('<button class="chip c-gold" data-go="profile" title="Total XP">', '<button class="chip c-gold" data-go="quests" title="Total XP">')
rep('.nav button { flex: 1; max-width: 140px;', '.nav button { flex: 1; min-width: 0; max-width: 120px;')
rep('font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); cursor: pointer; }',
    'font-size: 10.5px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--muted); cursor: pointer; }')

# learn home: level strip + today card
rep('''  const due = dueIds(c).length;
  if (due) html +=''', '''  { const L = levelOf(S.xp); html += `<button class="lvlstrip" data-go="quests"><span class="lvlnum">${L.n}</span><span style="min-width:0;flex:1;text-align:left"><b>${esc(L.title)}</b><span class="bar gold"><i style="width:${Math.round(((S.xp - L.from) / (L.to - L.from)) * 100)}%"></i></span></span><span class="small">${(S.g?.quests?.d === today() ? S.g.quests.done.length : 0)}/3 quests</span></button>`; }
  html += todayCard();
  const due = dueIds(c).length;
  if (due) html +=''')

# profile -> settings (stats moved to Quests)
rep('''function profileView() {
  const lessons = Object.keys(S.done).length;
  const tried = Object.values(S.seen).reduce((a, s) => a + s.c + s.w, 0), right = Object.values(S.seen).reduce((a, s) => a + s.c, 0);
  const goals = [10, 20, 30, 50];
  return `<div class="section"><h2>Profile</h2>
  <div class="grid2">
    <div class="stat c-flame">${ico("flame")}<div><b>${S.streak.n}</b><span>Day streak</span></div></div>
    <div class="stat c-gold">${ico("bolt")}<div><b>${S.xp}</b><span>Total XP</span></div></div>
    <div class="stat" style="color:var(--c)">${ico("star")}<div><b>${lessons}</b><span>Lessons done</span></div></div>
    <div class="stat" style="color:var(--good)">${ico("target")}<div><b>${tried ? Math.round((right / tried) * 100) + "%" : "–"}</b><span>Accuracy</span></div></div>
  </div>''', '''function settingsView() {
  const goals = [10, 20, 30, 50];
  return `<div class="section"><h2>Settings</h2>''')
rep('''    <label class="toggle" for="set-unlock"><span>Unlock every lesson<br><span class="small">Jump around instead of going in order.</span></span><input type="checkbox" id="set-unlock" ${S.settings.unlockAll ? "checked" : ""}></label>
  </div>''', '''    <label class="toggle" for="set-unlock"><span>Unlock every lesson<br><span class="small">Jump around instead of going in order.</span></span><input type="checkbox" id="set-unlock" ${S.settings.unlockAll ? "checked" : ""}></label>
    <label class="toggle" for="set-rate"><span>Listening speed<br><span class="small">How fast lessons are read aloud.</span></span>
      <select id="set-rate">${[[0.85, "Slower"], [1, "Normal"], [1.15, "Faster"], [1.3, "Fast"]].map(([v, l]) => `<option value="${v}" ${Number(S.settings.rate || 1) === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
  </div>''')
rep('Out of hearts. Do a Practice review to refill.', 'Out of hearts. Do a Practice review to refill.')
rep("switch hearts off in Profile if you'd rather study without limits.", "switch hearts off in Plan → Settings if you'd rather study without limits.")

# notes sheet: listen to the unit
rep('''<h2 style="font-size:26px">${esc(u.t)}</h2></div><button class="xbtn" data-close aria-label="Close">${ico("x")}</button></div>''',
    '''<h2 style="font-size:26px">${esc(u.t)}</h2></div><button class="xbtn" data-close aria-label="Close">${ico("x")}</button></div>
    ${canListen() ? `<div><button class="listenbtn" id="listen-unit" data-label="Listen to this unit" aria-pressed="false">${ico("speaker")}<span>Listen to this unit</span></button></div>` : ""}''')
rep('''  el.addEventListener("click", (e) => { if (e.target === el || e.target.closest("[data-close]")) el.remove(); });
  document.body.appendChild(el);
  $("[data-close]", el).focus();''', '''  el.addEventListener("click", (e) => { if (e.target === el || e.target.closest("[data-close]")) { listenStop(); el.remove(); } });
  const lb = $("#listen-unit", el);
  if (lb) lb.onclick = () => listenToggle(lb, u.lessons.flatMap((l) => l.teach.flatMap((t) => [t.h + ".", t.b])), true);
  document.body.appendChild(el);
  $("[data-close]", el).focus();''')
rep('''document.addEventListener("keydown", (e) => { if (e.key === "Escape") { const s = $(".sheet"); if (s) s.remove(); } });''',
    '''document.addEventListener("keydown", (e) => { if (e.key === "Escape") { const s = $(".sheet"); if (s) { listenStop(); if (s._cleanup) s._cleanup(); s.remove(); } } });''')

# lesson teach card: listen button
rep('''      <div class="foot"><div class="col"><span class="small">Read it, then try the questions.</span><button class="btn" data-next>Continue</button></div></div>`;
    bindCommon(sess);''', '''      <div class="foot"><div class="col">${canListen() ? `<button class="listenbtn" id="listen-card" aria-pressed="false">${ico("speaker")}<span>Listen</span></button>` : `<span class="small">Read it, then try the questions.</span>`}<button class="btn" data-next>Continue</button></div></div>`;
    bindCommon(sess);
    const lc = $("#listen-card", el); if (lc) lc.onclick = () => listenToggle(lc, [it.teach.h + ".", it.teach.b], false);''')
rep('''document.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); sess.pos++; showItem(sess); } };
    $("[data-next]", el).onclick = () => { sess.pos++; showItem(sess); };''', '''document.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); listenStop(); sess.pos++; showItem(sess); } };
    $("[data-next]", el).onclick = () => { listenStop(); sess.pos++; showItem(sess); };''')
rep('function closeSession(sess) { clearInterval(sess.tick);', 'function closeSession(sess) { listenStop(); clearInterval(sess.tick);')

# drills don't enter spaced review or the mistakes list
rep('''function record(q, ok) {
  const s = S.seen[q.id]''', '''function record(q, ok) {
  if (q.drill) { if (ok) gameCount("drills"); return; }
  const s = S.seen[q.id]''')

# feedback: combos + counters, multi-line worked solutions
rep('''  const q = it.q;
  const firstTry = !it.retry;
  record(q, ok);
  if (ok) { if (firstTry) sess.correct++; sess.correctOnce = (sess.correctOnce || 0) + 1; beep("good"); }
  else {
    beep("bad");''', '''  const q = it.q;
  const firstTry = !it.retry;
  const wasMistake = !!S.mistakes[q.id];
  record(q, ok);
  let comboNote = "";
  if (ok) {
    if (firstTry) sess.correct++; sess.correctOnce = (sess.correctOnce || 0) + 1; beep("good");
    sess.combo = (sess.combo || 0) + 1; gameMax("combo", sess.combo); gameCount("right");
    if (sess.title === "Spaced review") gameCount("reviews");
    if (wasMistake) gameCount("fixes");
    if (sess.combo >= 3) comboNote = `<span class="combo">${ico("flame")}${sess.combo} in a row${sess.combo % 5 === 0 ? " · +3 XP" : ""}</span>`;
    if (sess.combo % 5 === 0) addXP(3);
  } else {
    sess.combo = 0;
    beep("bad");''')
rep('''<h3>${ico(ok ? "check" : "x")}${ok ? praise[Math.floor(Math.random() * praise.length)] : "Not quite"}</h3>''',
    '''<h3>${ico(ok ? "check" : "x")}${ok ? praise[Math.floor(Math.random() * praise.length)] : "Not quite"}</h3>${comboNote}''')
rep('.feedback p { margin: 0; font-size: 15px; }', '.feedback p { margin: 0; font-size: 15px; white-space: pre-line; }')
rep('    if (S.settings.hearts && sess.mode !== "review") S.hearts.n = Math.max(0, S.hearts.n - 1);',
    '    if (S.settings.hearts && sess.mode !== "review" && sess.mode !== "drill") S.hearts.n = Math.max(0, S.hearts.n - 1);')
rep('''    if (S.settings.hearts && S.hearts.n <= 0 && sess.mode !== "review") return outOfHearts(sess);''',
    '''    if (S.settings.hearts && S.hearts.n <= 0 && sess.mode !== "review" && sess.mode !== "drill") return outOfHearts(sess);''')
# drills don't re-queue misses (every drill is new) -- keep the retry for everything else
rep('''    sess.items.push({ q, retry: true });''', '''    if (sess.mode !== "drill") sess.items.push({ q, retry: true });''')
rep('''  const bar = $(".head .bar > i", sess.el); if (bar) bar.style.width = Math.min(100, Math.round(((sess.correctOnce || 0) / sess.total) * 100)) + "%";''',
    '''  const bar = $(".head .bar > i", sess.el); if (bar) bar.style.width = Math.min(100, Math.round(((sess.mode === "drill" ? sess.pos + 1 : sess.correctOnce || 0) / sess.total) * 100)) + "%";''')
rep("const kickerTxt = it.retry ? \"Previous mistake\"", "const kickerTxt = q.drill ? \"Math gym\" : it.retry ? \"Previous mistake\"")

# finish: exam counters
rep('''    addXP(right * 2); save();
    if (pass) { beep("win"); confetti(); }''', '''    addXP(right * 2);
    const full = sess.examLog.length >= examSizes(c)[2][1];
    if (pct >= 80) gameCount("exam80");
    if (pass) { gameCount("simpass"); if (full) gameState()["full_" + c.id] = 1; }
    if (full) gameCount("sims");
    gameCheck(); save();
    if (pass) { beep("win"); confetti(); }''')
rep('''    bindCommon(sess);
    return;
  }
  const xp = (sess.mode === "lesson" ? 10 : sess.mode === "review" ? 8 : 6) + (sess.wrongIds.size === 0 ? 5 : 0);''', '''    bindCommon(sess);
    setTimeout(gameCelebrate, 600);
    return;
  }
  const xp = (sess.mode === "lesson" ? 10 : sess.mode === "review" || sess.mode === "drill" ? 8 : 6) + (sess.wrongIds.size === 0 ? 5 : 0);''')
rep('''  if (sess.mode === "review") S.hearts.n = 5;
  save(); beep("win"); confetti();''', '''  if (sess.mode === "review") S.hearts.n = 5;
  if (sess.mode === "lesson" && !(sess.key || "").endsWith(".review")) { gameCount("lessons"); if (!sess.wrongIds.size) gameCount("perfect"); }
  if (sess.title === "Weak spots") gameCount("weak");
  gameCheck();
  save(); beep("win"); confetti();''')
rep('''sess.mode === "review" ? `${esc(sess.title || "Review")} complete!` : "Mistakes practiced!"}</h1>''',
    '''sess.mode === "review" || sess.mode === "drill" ? `${esc(sess.title || "Review")} complete!` : "Mistakes practiced!"}</h1>''')
rep('''  bindCommon(sess);
  $("[data-quit]", el).focus();''', '''  bindCommon(sess);
  setTimeout(gameCelebrate, 600);
  $("[data-quit]", el).focus();''')

# practice: math gym card
rep('''  <div class="card"><div class="row"><div style="min-width:0"><h3>Spaced review</h3>''', '''  ${gymCard(c)}
  <div class="card"><div class="row"><div style="min-width:0"><h3>Spaced review</h3>''')
rep('function profileView', 'function profileView_unused') if 'function profileView' in s else None

# helpers: gym, lab view, drill sessions
rep('/* ---------- notes sheet ---------- */', r'''/* ---------- math gym ---------- */
function gymCard(c) {
  const gens = drillsFor(c.id);
  if (!gens.length) return "";
  const topics = [...new Set(gens.map((g) => g.topic))];
  return `<div class="card gym"><div class="row"><div style="min-width:0"><h3>Math gym</h3><p class="small">Endless fresh calculation problems with the steps worked out. Every set is new, so you learn the method, not the answer.</p></div><button class="btn" data-gym="">10 mixed drills</button></div>
    <div class="goalpick">${topics.map((t) => `<button data-gym="${esc(t)}">${esc(t)}</button>`).join("")}</div></div>`;
}
function startGym(topic) {
  const gens = drillsFor(course().id).filter((g) => !topic || g.topic === topic);
  const qs = Array.from({ length: 10 }, (_, i) => makeDrill(gens[(Math.floor(Math.random() * gens.length) + i) % gens.length]));
  startSession({ mode: "drill", title: topic ? "Math gym: " + topic : "Math gym", qs });
}

/* ---------- lab ---------- */
function labView() {
  const c = course(), g = gameState();
  const mine = LAB.filter((l) => l.courses.includes(c.id)), other = LAB.filter((l) => !l.courses.includes(c.id));
  const card = (l) => `<button class="labcard" data-lab="${l.id}"><span class="labicon">${ico(g.labs[l.id] ? "check" : "flask")}</span><span style="min-width:0;text-align:left;display:grid;gap:2px"><b>${esc(l.title)}</b><span class="small">${esc(l.blurb)}</span></span></button>`;
  return `<div class="section"><h2>Lab</h2><p class="small">Interactive diagrams for the topics that are easier to see than to read. Drag the sliders and watch what changes.</p>
    ${mine.length ? `<div class="labgrid">${mine.map(card).join("")}</div>` : `<p class="small">No diagrams for ${esc(c.name)} yet.</p>`}
    ${other.length ? `<h3 style="margin-top:8px">From other courses</h3><div class="labgrid">${other.map(card).join("")}</div>` : ""}</div>`;
}
function openLab(id) {
  const l = LAB.find((x) => x.id === id); if (!l) return;
  const el = document.createElement("div");
  el.className = "sheet labsheet"; el.dataset.course = S.course;
  el.innerHTML = `<div class="panel" role="dialog" aria-label="${esc(l.title)}"><div class="row"><div style="min-width:0"><div class="kicker">${ico("flask")}Lab</div><h2 style="font-size:24px">${esc(l.title)}</h2></div><button class="xbtn" data-close aria-label="Close">${ico("x")}</button></div><div class="labbody"></div></div>`;
  document.body.appendChild(el);
  let cleanup = null;
  try { cleanup = l.render($(".labbody", el)); } catch (e) { $(".labbody", el).innerHTML = `<p class="small">This diagram couldn't load.</p>`; }
  el._cleanup = () => { try { typeof cleanup === "function" && cleanup(); } catch (e) {} };
  el.addEventListener("click", (e) => { if (e.target === el || e.target.closest("[data-close]")) { el._cleanup(); el.remove(); render(); } });
  const g = gameState(); if (!g.labs[id]) { g.labs[id] = today(); } gameCount("labs"); gameCheck(); save();
  $("[data-close]", el).focus();
  setTimeout(gameCelebrate, 400);
}

/* ---------- notes sheet ---------- */''')

# events
rep('''  if (t.dataset.notes !== undefined) return openNotes(+t.dataset.notes);''', '''  if (t.dataset.notes !== undefined) return openNotes(+t.dataset.notes);
  if (t.dataset.gym !== undefined) return startGym(t.dataset.gym);
  if (t.dataset.lab) return openLab(t.dataset.lab);
  if (t.id === "plan10") return planFill();
  if (t.id === "planclear") { planState().dates = {}; save(); return render(); }''')
rep('''  if (id === "set-unlock") S.settings.unlockAll = e.target.checked;
  save(); render();''', '''  if (id === "set-unlock") S.settings.unlockAll = e.target.checked;
  if (id === "set-rate") S.settings.rate = Number(e.target.value) || 1;
  if (e.target.dataset.plandate) { const v = e.target.value; if (v) planState().dates[e.target.dataset.plandate] = v; else delete planState().dates[e.target.dataset.plandate]; gameCheck(); }
  save(); render();''')

# css injection at load
rep('''fetch("content.json").then((r) => r.json()).then((data) => { C = data; indexContent(); render(); })''',
    '''[["css-game", GAME_CSS], ["css-plan", PLAN_CSS], ["css-listen", LISTEN_CSS]].forEach(([i, c]) => injectCss(i, c));
fetch("content.json").then((r) => r.json()).then((data) => { C = data; indexContent(); gameState(); gameCheck(); render(); })''')

# page CSS for new shells
rep('.toast {', '''.lvlstrip { margin-top: 14px; width: 100%; display: flex; gap: 12px; align-items: center; border: 2px solid var(--line); background: var(--surface); border-radius: var(--r); padding: 10px 14px; cursor: pointer; color: var(--ink); }
.lvlstrip .lvlnum { flex: none; width: 40px; height: 40px; border-radius: 12px; background: var(--gold); color: var(--surface); display: grid; place-items: center; font: 800 20px var(--display); }
.lvlstrip b { display: block; font-family: var(--display); font-size: 16px; margin-bottom: 4px; }
.lvlstrip .bar { display: block; height: 8px; }
.labgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 10px; }
.labcard { display: flex; gap: 12px; align-items: center; border: 2px solid var(--line); border-bottom-width: 4px; background: var(--surface); border-radius: var(--r); padding: 14px; cursor: pointer; color: var(--ink); min-width: 0; }
.labcard:hover { background: var(--sunk); }
.labcard b { font-family: var(--display); font-size: 17px; }
.labicon { flex: none; width: 44px; height: 44px; border-radius: 14px; background: var(--c-lt); color: var(--c); display: grid; place-items: center; }
.labicon svg { width: 24px; height: 24px; }
.labsheet .panel { max-width: 860px; }
.labbody { min-width: 0; }
.gym { border-color: var(--c); }
select { font: 600 15px var(--body); padding: 8px 10px; border: 2px solid var(--line); border-radius: 12px; background: var(--bg); color: var(--ink); }
.toast {''')

open(p, 'w').write(s)
print('patched')
