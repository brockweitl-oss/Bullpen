# Bullpen feature modules

The app is one page: `src/bullpen.html`. Its main `<script>` is a single IIFE.
Feature modules live in `src/js/*.js` and are inlined by the build at the marker
`/*@MODULES@*/` inside that IIFE, so they share its scope. Read
`src/bullpen.html` first to see the style, tokens and helpers.

Helpers available in scope (don't redefine): `$`, `esc(str)`, `ico(name)`,
`shuffle(arr)`, `today()`, `toast(msg)`, `S` (state), `save()`, `render()`,
`course()` (current course object), `md(text)` (tiny markdown).

Rules for every module:
- Plain browser JavaScript (ES2020), no imports, no libraries, no network.
- Top-level declarations only with `const`/`function`, names prefixed as given.
- Colors ONLY through CSS tokens already defined in bullpen.html:
  `--bg --surface --sunk --line --ink --muted --gold --flame --heart --good
  --good-bg --bad --bad-bg --c --c-dk --c-lt` (the --c family is the current
  course color). Fonts: `var(--display)`, `var(--body)`, `var(--mono)`.
  Never a literal hex/rgb color (both light and dark themes must work).
- Module CSS goes in a string constant and is injected once with
  `injectCss(id, cssText)` (provided). No backticks inside CSS/HTML comments.
- Must work at 360 px wide (phone) and on desktop. Touch-friendly controls
  (min 40 px targets). Every input has a `<label for>` and a unique id.
- Accurate finance. Every formula and rule must be correct as of Nov 2026.
- End the file with
  `if (typeof module === "object" && module.exports) module.exports = { ...your exports };`
  so it can be unit-tested in node (`node -e "require('./src/js/x.js')"`).
