# Currency audit brief (late November 2026)

Goal: every fact in the course is correct and current as of **November 29, 2026**,
checked against **official** sources, and the course teaches recent and upcoming
changes a candidate sitting the exam in late 2026 / 2027 must know.

Work in `/home/user/bullpen/src`. Read `SPEC.md` (format and quality bar) and your
course file in `courses/`. Validate with `node courses/check.mjs courses/<id>.mjs`
until it prints OK.

## Official sources only, for facts
FINRA (finra.org: rules, Regulatory Notices, exam pages, content outlines),
SEC (sec.gov: final rules, compliance dates), MSRB (msrb.org), NASAA (nasaa.org),
IRS (irs.gov), SSA (ssa.gov), CMS / Medicare (cms.gov, medicare.gov),
Colorado: securities.colorado.gov, doi.colorado.gov, leg.colorado.gov,
sos.state.co.us (CCR), colorado.public.law is acceptable for statute text,
Pearson VUE (pearsonvue.com). Third-party prep sites can point you to a topic,
but never be the source of a fact. Use WebSearch and WebFetch (load via ToolSearch
if deferred). If an official page can't be fetched, say so in your report.

## What to do
1. **Audit every fact** in the file: numbers, dates, ages, dollar limits, rule
   numbers, deadlines, percentages, exam format. Fix anything outdated or wrong.
   For dollar figures that change yearly, use the 2026 figure and, where the
   2027 figure has already been officially announced, teach both clearly
   ("for 2026 ... ; for 2027 ...").
2. **Check the exam itself**: is the content outline you cite still the current
   one? Any announced outline change, format change (question counts, pretest
   items), fee or retake-policy change taking effect in 2027? Update `exam`,
   `outline` and `sources` accordingly.
3. **Find recent and upcoming changes** relevant to this exam from 2025–2026
   official releases (rule approvals, effective dates, compliance dates). Add a
   unit at the END of `units` titled "What's new in 2026" (keep `sec` pointing to
   the most relevant outline section; set `co: true` only if Colorado-specific)
   with 1–3 lessons covering them, and fold corrections into existing lessons.
   Note in teach text when the exam may still test the older rule.
4. **Fill gaps**: compare your file to the official outline topic list; if an
   outline topic is missing or thin, add questions (append lessons at the END of
   the relevant unit's `lessons` array; don't reorder existing units or lessons).
5. **Keep stable**: don't reword a question unless it's wrong or outdated
   (progress is keyed to the question text). Don't delete good questions.
6. Every changed or new fact gets its official source added to `sources`.

## Final reply (under 350 words)
A changelog: each correction (old -> new, with the official URL), each new topic
added, exam-format news, question count before -> after, and anything you could
not verify from an official source.
