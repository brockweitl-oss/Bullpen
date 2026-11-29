# Bullpen content spec (v2)

Bullpen is a Duolingo-style study app for the licenses an Edward Jones financial
advisor needs (SIE, Series 7, Series 66, Colorado Life & Health). The learner
starts with zero finance knowledge and lives in **Colorado**.

You are writing ONE course file as an ES module, e.g. `courses/sie.mjs`. Look at
`sie.mjs` (v1) in this folder for the exact style; v2 adds `outline`,
`sources`, and `sec` on each unit.

## File shape

```js
export default {
  id: "sie",                 // keep: sie | s7 | s66 | lh
  name: "SIE",
  long: "Securities Industry Essentials",
  exam: {
    questions: "75 scored + 10 unscored",
    time: "1 hr 45 min",
    pass: "70%",
    passNum: 70,              // number used for scoring
    scored: 75,               // number of scored questions on the real exam
    minutes: 105,
    vendor: "FINRA, at Prometric or online",
    note: "One or two plain sentences on what this license is and when you take it.",
  },
  // The OFFICIAL content outline sections with their official weights.
  outline: [
    { id: "k1", name: "Knowledge of Capital Markets", weight: 16 },  // weight = % of exam
    ...
  ],
  sources: [ { title: "FINRA SIE Content Outline", url: "https://..." }, ... ],
  units: [
    {
      t: "Unit title",
      d: "One-line description",
      sec: "k1",              // which outline section this unit trains
      co: false,              // true ONLY for Colorado-specific units
      lessons: [
        {
          t: "Lesson title",
          teach: [ ["Card heading", "Card body. **bold** allowed.\n\n• bullet lines start with '• '"] ],
          q: [ /* questions, shapes below */ ],
        },
      ],
    },
  ],
};
```

## Question shapes (arrays)

- `["mc", prompt, [opt0, opt1, opt2, opt3], correctIndex, explanation]`
  Put the correct answer at ANY index; the app shuffles. 4 options normally.
- `["tf", statement, true|false, explanation]`
- `["fill", "sentence with ___ exactly once", [opt0..opt3], correctIndex, explanation]`
- `["match", prompt, [[term, meaning], ... 4 pairs]]` (right-hand texts may repeat)

## Quality bar

- **Accuracy first.** Every fact must be correct as of late 2026. If a figure
  changes yearly (contribution limits, gift limits, inflation-adjusted
  thresholds) either verify it from an official source or teach it without the
  number. Don't invent rule numbers.
- Cover the official outline proportionally: a section worth 30% of the exam
  should get roughly 30% of the questions.
- Teach cards: 2–4 per lesson, plain language, short paragraphs, define every
  term the first time it appears, include a concrete example with numbers
  where math is involved. Assume a smart beginner.
- Questions: 6–8 per lesson. Mix recall, application ("a customer..."), and
  exam-style scenario questions ("Which is MOST suitable..."). Include the
  calculations the exam actually tests, worked in the explanation.
- Distractors must be plausible. Never "all/none of the above".
- Every mc/tf/fill has a 1–2 sentence explanation of WHY.
- No backticks inside strings. Use straight double quotes for JS strings and
  escape inner double quotes, or use curly quotes in prose.
- No emoji.
- Keep the file valid JS. Run `node -e "import('./v2/<file>.mjs').then(m=>console.log(m.default.units.length))"`
  from the bullpen folder to check it parses before you finish, and run
  `node courses/check.mjs courses/<file>.mjs` (validator) — fix anything it reports.
