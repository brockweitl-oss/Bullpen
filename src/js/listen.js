/* ---------- listen mode: the phone reads lessons aloud (Web Speech API, free, on-device) ---------- */
const canListen = () => typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
let listenOn = null; // { onEnd }
function plainText(t) {
  return String(t).replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1").replace(/^• /gm, "").replace(/÷/g, " divided by ").replace(/×/g, " times ")
    .replace(/\bP\/E\b/g, "P E").replace(/\bT\+1\b/g, "T plus 1").replace(/\bCO\b/g, "Colorado").replace(/(\d)%/g, "$1 percent").replace(/\n+/g, ". ");
}
function pickVoice() {
  const vs = speechSynthesis.getVoices();
  return vs.find((v) => /en-US/i.test(v.lang) && /natural|premium|enhanced|samantha|google us/i.test(v.name)) || vs.find((v) => /en-US/i.test(v.lang)) || vs.find((v) => /^en/i.test(v.lang)) || null;
}
// Speak a list of chunks in order. Splitting keeps iOS from cutting off long text.
function listenStart(chunks, onEnd) {
  if (!canListen()) { toast("This browser can't read aloud"); return false; }
  listenStop();
  const parts = chunks.flatMap((c) => plainText(c).match(/[^.!?]+[.!?]*/g) || []).map((s) => s.trim()).filter(Boolean);
  const v = pickVoice(), rate = S.settings.rate || 1;
  listenOn = { onEnd };
  parts.forEach((p, i) => {
    const u = new SpeechSynthesisUtterance(p);
    if (v) u.voice = v; u.rate = rate; u.lang = (v && v.lang) || "en-US";
    if (i === parts.length - 1) u.onend = () => { const o = listenOn; listenOn = null; o && o.onEnd && o.onEnd(); };
    speechSynthesis.speak(u);
  });
  return true;
}
function listenStop() { if (!canListen()) return; const o = listenOn; listenOn = null; speechSynthesis.cancel(); o && o.onEnd && o.onEnd(); }
// Toggle button helper: btn gets "Listen" / "Stop" labels.
function listenToggle(btn, chunks, countIt) {
  if (listenOn) { listenStop(); return; }
  const set = (on) => { btn.innerHTML = `${ico(on ? "x" : "speaker")}<span>${on ? "Stop" : btn.dataset.label || "Listen"}</span>`; btn.setAttribute("aria-pressed", String(on)); };
  if (listenStart(chunks, () => set(false))) { set(true); if (countIt) { gameCount("listens"); gameCheck(); save(); } }
}
if (canListen()) try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => {}; } catch (e) {}

const LISTEN_CSS = `
.listenbtn { display: inline-flex; align-items: center; gap: 6px; border: 2px solid var(--line); background: var(--surface); color: var(--c); border-radius: 12px; padding: 8px 12px; font-weight: 700; font-size: 13px; letter-spacing: .04em; cursor: pointer; min-height: 40px; }
.listenbtn svg { width: 18px; height: 18px; }
.listenbtn[aria-pressed="true"] { border-color: var(--c); background: var(--c-lt); }
`;

if (typeof module === "object" && module.exports) module.exports = { plainText };
