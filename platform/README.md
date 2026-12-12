# Kepler — the student platform

Kepler is a student-only CBSE Maths workspace for **Class 9 and Class 10 (Standard 041)**. It
gives you the chapter notes, a mind map, a formula sheet and an auto-marked concept check, then
lets you practise the chapter with hard written-answer questions and sit a full timed sample paper
at CBSE / Exemplar / school-prelim difficulty.

The original v1 demo still lives at the repository root. This folder is the real product and runs
on port **3100**.

> Kepler is aligned to the CBSE syllabus. It is not affiliated with or endorsed by CBSE.

---

## What it covers

| | Chapters | Concepts | Verified items | Hard practice | Paper-only |
| --- | --- | --- | --- | --- | --- |
| Class 9 | 12 | 28 | 1,477 | 1,200 | 68 |
| Class 10 (Standard) | 14 | 31 | 1,726 | 1,400 | 68 |
| **Total** | **26** | **59** | **3,203** | **2,600** | **136** |

Every Class 9 and Class 10 Standard chapter is present: number systems, polynomials, coordinate
geometry, linear equations, Euclid, lines and angles, triangles, quadrilaterals, circles, Heron,
mensuration, statistics, real numbers, quadratics, APs, trigonometry, applications of
trigonometry, areas related to circles and probability.

Each concept carries an outcome, a worked example, misconceptions and graded hints. Lesson and
concept-check items are MCQ, numeric, symbolic expression, multi-part or short text. Symbolic
answers are checked with **mathjs** equivalence, never by a language model.

Practice is deliberately hard-only. Each chapter has **100 original written-answer questions**:
five hand-authored challenge questions plus 95 deterministic drill questions across five problem
families. They are calibrated to RD Sharma, RS Aggarwal, NCERT, Exemplar, CBSE board papers and hard
school prelims, carry 3, 4 or 5 marks, and may include an SVG diagram or a data table. A session
deals 10 questions at random, and successive sets keep serving questions you have not seen yet
until the chapter bank is exhausted, then restart from the oldest. The items are original and
labelled honestly as “Board pattern · original”, “Exemplar-level · original” or “School prelim ·
original” — nothing is reproduced verbatim from a copyrighted book or paper.

---

## The study loop

1. **Read.** Each chapter opens with the big picture, the ideas you must know and a formula sheet.
2. **See the shape.** The mind map puts every branch of the chapter on one screen.
3. **Check.** A short multiple-choice concept check is marked by the maths engine. Wrong answers
   still explain the idea, and every response updates mastery.
4. **Practise.** Pick a chapter and press one **Practice** button. Every chapter holds 100 hard
   written-answer questions at 3, 4 or 5 marks — never warm-up MCQs — and each session deals 10 at
   random. New sets keep serving unseen questions until the chapter bank is exhausted, then restart
   from the oldest. Questions can carry diagrams or data tables, and a per-question timer resets to
   0 on each new question and records your solve time. Solve on paper, then claim the question or
   reveal the full worked solution.
5. **Sit a paper.** Full 80-mark papers follow the CBSE blueprint: 20 hard MCQs drawn from a
   32-question pool, a 12-question 2-mark pool, and 6×3, 4×5 and 3×4-mark questions drawn from 24
   hand-authored long-form board problems per grade. Those problems carry sub-parts, internal
   reasoning, diagrams and data tables. Reading time is 15 minutes, writing is 3 hours. Answers
   autosave, the clock is server-timed, and at the deadline the paper is collected and no longer
   shown. Diagrams and data tables appear in both the paper and the marking scheme. The **Kepler
   Master Paper** is a separate 80-mark paper of ten 8-mark grand problems, deliberately beyond
   board difficulty, with full worked solutions and marking notes.

Today is deliberately quiet: a rotating motivational quote, one calm study reminder and no links
out to other sections. Progress uses what you actually did: chapters touched, auto-marked accuracy,
practice volume, consistency, recent answers, weighted readiness and **average solve time per
chapter**. Mastery is never hand-set, and revealing a solution never raises it.

---

## Quick start

```bash
cd platform
npm install
npm run dev          # http://localhost:3100
```

Production build:

```bash
npm run build
npm start
```

### Demo account

With the server running:

```bash
npm run seed
```

That creates `demo@kepler.test` / `kepler-demo-2026`, onboards it as a Class 10 student and seeds a
believable trail across several chapters, including real practice timings and one deliberately weak
chapter. Use `RESEED=1 npm run seed` to add another round of evidence.

Data lives in `platform/data/pg` (embedded Postgres). Delete that folder to start clean.

---

## Routes

| Route | Purpose |
| --- | --- |
| `/app` | Today: rotating quote, one calm study reminder, no links or scores |
| `/app/chapters` | Every chapter and its notes → map → formulas → check loop |
| `/app/chapters/[id]/notes` | Notes, formula sheet, worked examples and auto-marked concept check |
| `/app/chapters/[id]/map` | Server-rendered chapter mind map |
| `/app/chapters/[id]/test` | Full-chapter MCQ check |
| `/app/practice` | Chapter-first practice with one Practice action and hard-question counts |
| `/app/practice/run?chapter=…` | Hard written-answer runner: timer, diagrams, hint, reveal, claim solved |
| `/app/practice/paper` | Paper catalogue and timer explainer |
| `/app/practice/paper/[paperId]` | Timed paper: reading lock, writing countdown, autosave, marking scheme |
| `/app/progress` | Coverage, accuracy, practice pace, consistency, heatmap and per-chapter insight |

---

## Architecture

```
src/
  app/
    app/                     signed-in shell
      page.tsx               Today
      chapters/              chapter hub, notes, mind map, full check
      practice/              chapter practice + timed papers
      progress/              activity, readiness, heatmap
    api/
      auth/                  signup, login, logout
      onboarding, settings
      practice               random chapter set selection
      quiz/answer            auto-marked MCQ attempt
      study/event            notes, formula, solved, revealed, paper events
      paper                  catalogue, start, state, save, submit
      health                 content audit + status
  content/
    study.ts                 authored overview, key ideas, formulas, mind-map branches, tips
    practice-bank.ts         concept-check and lesson items
    challenge-9.ts           five hand-authored hard practice items per Class 9 chapter
    challenge-10.ts          five hand-authored hard practice items per Class 10 chapter
    hard-drill-9*.ts         95 deterministic hard drill items per Class 9 chapter
    hard-drill-10*.ts        95 deterministic hard drill items per Class 10 chapter
    drill-utils.ts           shared hard-drill builders and number helpers
    master-paper.ts          the ten-problem Kepler Master Paper
    paper-bank.ts            32 hard MCQs and 12 two-mark questions per grade
    paper-problems.ts        24 long-form 3/4/5-mark board problems per grade
    (concept banks)          lesson items merged into one verified bank
  components/                UI, Pip dock, runners, meters, access panel, maths diagrams
  lib/
    engine.ts                mastery, attempts, events
    activity.ts              readiness, streaks, heatmap, chapter activity and pace
    study.ts                 weightage, hard practice selection, quiz selection, formula of the day
    papers.ts                paper blueprint, hard deterministic builder, marking scheme
    math/verify.ts           deterministic answer equivalence
    db/                      PGlite + Drizzle, lazy singleton
    auth.ts                  scrypt hashing, httpOnly sessions
    content-audit.ts         integrity gate
scripts/
  smoke.mjs                  99 end-to-end API checks
  visual-check.mjs           screenshots, overflow, axe
  seed-demo.mjs              demo account + evidence
```

**Stack:** Next.js 15 App Router, TypeScript, Tailwind, PGlite (embedded Postgres) + Drizzle ORM,
mathjs, Zod. No Python sidecar, no runtime LLM grading.

### Answer checking

`verifyItem` accepts the forms a student actually types: `√3/2`, `2√3`, `20√3/3`, `x²`, `sin²x`,
`30°`, `6 cm`, `Yes.`, fractions such as `4/11` and equivalent algebra such as `(x-2)(x-3)` for
`x^2-5x+6`. Numeric answers tolerate units; symbolic answers are compared by simplification and
deterministic sampling.

### Mastery and readiness

Mastery is computed from attempts, never hand-set:

- each concept starts at an estimate of 0.15 with zero evidence;
- correct answers move the estimate toward 1, fewer hints move it more;
- wrong answers pull it toward 0 immediately;
- the learning rate shrinks as evidence accumulates;
- confidence is `min(1, evidence/8)`;
- “Secure” means an estimate of at least 0.8 **with** real evidence.

Readiness blends coverage (34%), auto-marked accuracy (26%), practice volume (24%) and consistency
over the last 14 days (16%). Practice claimed and solutions revealed are reported honestly, but
only auto-marked answers feed accuracy and mastery.

### Timed papers

`src/lib/papers.ts` defines the 80-mark blueprint: Section A 20×1, B 5×2, C 6×3, D 4×5 and E 3×4.
The builder draws Section A from the 32 hard paper-only MCQs, Section B from the 12-question
two-mark bank, and Sections C–E from 24 hand-authored long-form board problems per grade. Each
paper has its own seeded selection, so the written sections differ between the CBSE, Exemplar and
Prelim sets. Written problems carry sub-parts, worked marking notes, diagrams and data tables. The
Kepler Master Paper is a separate blueprint: ten 8-mark grand problems with full worked solutions.
Every paper is original, labelled as a Kepler practice paper, and never presented as an official
CBSE release. Public payloads and marking schemes carry the diagram and table data. Attempts persist
`startedAt`, `readingEndsAt`, `writingEndsAt`, answers and state server-side. Expired attempts return
no paper content to the client.

---

## Accessibility

Real support, not a settings page that only changes a font:

- Atkinson Hyperlegible with extra spacing for dyslexia;
- read-aloud on questions, feedback and Pip tips (browser speech synthesis);
- high-contrast theme;
- reduced motion;
- larger text;
- low-bandwidth mode (removes blur and heavy decoration);
- keyboard-first controls, visible focus, labelled switches;
- Hindi / Hinglish is planned; Spanish was dropped from scope.

`scripts/visual-check.mjs` runs axe across landing, signup, Today, chapters, notes, mind map,
practice, the practice solution state, paper catalogue, paper reading, progress and the access
panel. It also fails on horizontal overflow at desktop and mobile widths.

---

## Tests

```bash
npm run typecheck
npm run smoke        # server must be running
npm run visual       # server must be running; writes screenshots to temp
```

`smoke.mjs` covers health/audit, auth, onboarding, the calm Today page, the 100-question hard-only
practice bank and its 10-question sessions (including diagrams and data tables), single-action
chapter rows, timed reveal/claim events, auto-marked concept checks, cross-grade rejection, every
core page, notes content, the paper catalogue, the full paper lifecycle (reading window, writing
window, autosave, submit, hidden after submission), long-form paper quality checks (multi-part stems
and board-problem provenance), the Kepler Master Paper lifecycle, the marking scheme and progress
pace analytics.

`/api/health` returns the content audit: duplicates, missing hints or solutions, canonical answers
that do not verify, bad chapter/concept links and unknown prerequisites. A red audit is a failing
product.

---

## Deployment notes (read before shipping)

- PGlite is **single-process and file-persisted**. Run exactly one instance and mount
  `platform/data` on a persistent volume. It is not safe behind a multi-instance serverless
  deployment.
- For a real multi-user launch, swap the Drizzle driver to hosted Postgres. The schema and engine
  are already driver-agnostic; only `lib/db` changes.
- Sessions are scrypt-hashed passwords plus httpOnly cookies. Before public launch add rate
  limiting, email verification, password reset, guardian-consent records and audit logging.
- Content is authored in-repo and reviewed. Do not generate items at runtime; add them to
  `src/content/*.ts` and let the audit prove every canonical answer.

---

## What is deliberately absent

- No teacher or admin dashboard. This is student-facing only.
- No diagnose or review sections.
- No easy warm-up drills in practice: every item is board level or above.
- No runtime LLM grading or content generation.
- No “officially CBSE” claim.
- No guilt mechanics. Consistency is shown, not used to shame.

---

## Next, in priority order

1. Add construction- and proof-step practice items that symbolic checking cannot cover, plus more
   multi-chapter synthesis problems in the Master Paper register.
2. Authoring pass for Hindi/Hinglish explanations.
3. Parent-shareable progress summary that still requires no teacher account.
4. Postgres deployment, rate limiting and consent retention before any public cohort.
