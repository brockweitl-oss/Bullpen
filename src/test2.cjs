const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const dir = __dirname;
const C = JSON.parse(fs.readFileSync(path.join(dir, 'content.json')));
const byPrompt = {};
for (const c of C.courses) for (const u of c.units) for (const l of u.lessons) for (const q of l.q) byPrompt[q.p] = q;
const srv = http.createServer((q, r) => {
  const f = q.url === '/' ? '/index.html' : q.url;
  if (f === '/index.html') {
    r.setHeader('content-type', 'text/html');
    return r.end('<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body>' + fs.readFileSync(path.join(dir, 'bullpen.html')) + '</body></html>');
  }
  try { r.end(fs.readFileSync(path.join(dir, f.slice(1)))); } catch (e) { r.statusCode = 404; r.end(); }
}).listen(8766);

async function playLesson(p, name, wrongFirst) {
  let wrongDone = !wrongFirst, shots = {};
  for (let i = 0; i < 120; i++) {
    if (await p.$('.done')) return;
    if (await p.$('[data-next]')) { if (!shots.t) { shots.t = 1; await p.screenshot({ path: `s-${name}-teach.png` }); } await p.click('[data-next]'); continue; }
    if (await p.$('[data-cont]')) { if (!shots.f && await p.$('.foot.bad')) { shots.f = 1; await p.screenshot({ path: `s-${name}-wrong.png` }); } await p.click('[data-cont]'); continue; }
    if (await p.$('.match')) {
      const q = byPrompt[(await p.textContent('.prompt')).trim()];
      for (const [a, b] of q.pairs) {
        const L = await p.$(`.match [data-l]:not([disabled]) >> text="${a}"`); if (!L) continue;
        await L.click();
        const Rs = await p.$$('.match [data-r]:not([disabled])');
        for (const r of Rs) if ((await r.textContent()).trim() === b) { await r.click(); break; }
      }
      continue;
    }
    if (await p.$('.sentence')) {
      const txt = (await p.textContent('.sentence')).replace(/\s+/g, ' ');
      const q = Object.values(byPrompt).find((x) => x.k === 'fill' && txt.startsWith(x.p.split('___')[0].trim()));
      const words = await p.$$('[data-w]');
      for (const w of words) if ((await w.textContent()).trim() === q.o[q.a]) { await w.click(); break; }
      if (!shots.fill) { shots.fill = 1; await p.screenshot({ path: `s-${name}-fill.png` }); }
      await p.click('[data-check]'); continue;
    }
    const q = byPrompt[(await p.textContent('.prompt')).trim()];
    const want = q.k === 'tf' ? (q.a ? 'True' : 'False') : q.o[q.a];
    const btns = await p.$$('[data-o]');
    let picked = false;
    for (const b of btns) {
      const t = (await b.textContent()).replace(/^\d/, '').trim();
      const match = t === want;
      if (!wrongDone ? !match : match) { await b.click(); picked = true; break; }
    }
    wrongDone = true;
    if (!shots.q) { shots.q = 1; await p.screenshot({ path: `s-${name}-mc.png` }); }
    await p.click('[data-check]');
  }
  throw new Error('lesson did not finish');
}

(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [w, h, scheme, name] of [[400, 860, 'light', 'phone'], [1280, 860, 'dark', 'desk']]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, colorScheme: scheme, reducedMotion: 'reduce' });
    p.on('pageerror', e => errs.push(name + ': ' + e.message));
    p.on('console', m => { if (m.type() === 'error') errs.push(name + ' console: ' + m.text()); });
    await p.goto('http://localhost:8766/'); await p.waitForSelector('.unit');
    await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('bullpen.v1') || '{}'); s.settings = { hearts: true, sound: false, unlockAll: false }; localStorage.setItem('bullpen.v1', JSON.stringify(s)); });
    await p.reload(); await p.waitForSelector('.unit');
    await p.screenshot({ path: `s-${name}-home.png` });
    await p.click('.node.current [data-open]');
    await playLesson(p, name, true);
    await p.waitForTimeout(300);
    await p.screenshot({ path: `s-${name}-done.png` });
    await p.click('[data-quit]'); await p.waitForSelector('.unit');
    await p.click('.node.current [data-open]'); await playLesson(p, name + '2', false); await p.click('[data-quit]');
    await p.screenshot({ path: `s-${name}-home2.png` });
    console.log(name, 'scrollWidth', await p.evaluate(() => document.documentElement.scrollWidth));
    await p.click('[data-go="road"]'); await p.screenshot({ path: `s-${name}-road.png`, fullPage: true });
    await p.click('[data-go="practice"]'); await p.screenshot({ path: `s-${name}-practice.png` });
    await p.click('[data-go="profile"]'); await p.screenshot({ path: `s-${name}-profile.png`, fullPage: true });
    await p.click('[data-go="practice"]');
    await p.click('[data-exam]'); await p.screenshot({ path: `s-${name}-exam.png` });
    // answer 3 then quit via X
    for (let i = 0; i < 3; i++) { const o = await p.$('[data-o]'); if (o) { await o.click(); await p.click('[data-check]'); } else { await p.click('[data-skip]'); } }
    await p.click('[data-quit]');
    await p.click('[data-go="learn"]'); await p.click('[data-notes="0"]'); await p.screenshot({ path: `s-${name}-notes.png` });
    await p.keyboard.press('Escape');
    await p.click('#coursechip'); await p.screenshot({ path: `s-${name}-picker.png` });
    await p.click('[data-pick="s7"]'); await p.screenshot({ path: `s-${name}-s7.png` });
  }
  console.log('errors', errs); await b.close(); srv.close();
})();
