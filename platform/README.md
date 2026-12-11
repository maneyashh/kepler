# Kepler — the student platform

Kepler is a student-only CBSE Maths system for **Class 9 and Class 10 (Standard 041)**. It
diagnoses the concept behind a wrong answer, teaches by solving, drives the full worksheet to
independence, then proves retention with a delayed re-check.

The original v1 demo still lives at the repository root. This folder is the real product and runs
on port **3100**.

> Kepler is aligned to the CBSE syllabus. It is not affiliated with or endorsed by CBSE.

---

## What it covers

| | Chapters | Concepts | Practice items |
| --- | --- | --- | --- |
| Class 9 | 12 | 28 | 209 |
| Class 10 (Standard) | 14 | 31 | 238 |
| **Total** | **26** | **59** | **447** |

Every Class 9 and Class 10 Standard chapter is present: number systems, polynomials, coordinate
geometry, linear equations, Euclid, lines and angles, triangles, quadrilaterals, circles, Heron,
mensuration, statistics, real numbers, quadratics, APs, trigonometry, applications of
trigonometry, areas related to circles and probability.

Each concept carries an outcome, a worked example, misconceptions, at least five practice items and
three graded hints. Items are MCQ, numeric, symbolic expression, multi-part or short text. Symbolic
answers are checked with **mathjs** equivalence, never by a language model.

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

That creates `demo@kepler.test` / `kepler-demo-2026`, onboards it as a Class 10 student, clears a
learn worksheet, and seeds one deliberately weak chapter so the diagnosis and repair loop is
visible. Use `RESEED=1 npm run seed` to add another round of evidence.

Data lives in `platform/data/pg` (embedded Postgres). Delete that folder to start clean.

---

## The loop

1. **Diagnose.** A gap check samples one question per concept and ranks the misses. Chapter-level
   checks are available from every chapter card; the whole-grade check is in the nav.
2. **Teach.** The concept intro states the outcome, why it matters, and solves one worked example
   one step at a time.
3. **Practise.** The full worksheet runs in order. Hints are available but reduce credit.
4. **Prove it.** Mastery only becomes “Secure” after repeated unaided evidence; the scheduler then
   brings the concept back for a short retrieval check, sooner when it was shaky.
5. **Re-plan.** Today’s focus is rebuilt from mastery, due reviews and weak evidence — not a fixed
   page count.

A concept is **done** when the worksheet is cleared without hints and a delayed re-check passes.
The product promise is “no gaps”, not “every answer correct”.

---

## Architecture

```
src/
  app/
    (marketing + auth pages)
    app/                     signed-in shell
      page.tsx               today’s plan
      chapters/              full syllabus, per-chapter gap checks
      diagnose/[chapterId]/  diagnostic runner
      learn/[conceptId]/     learn / review / diagnose session
      review/                spaced-retrieval queue
      progress/              evidence and mastery map
    api/
      auth/                  signup, login, logout
      onboarding, settings
      run/start|answer|finish
      health                 content audit + status
  content/                   authored CBSE content
  components/                UI, mascot, meters, runner, access panel
  lib/
    engine.ts                mastery, plan, diagnostics, run lifecycle
    math/verify.ts           deterministic answer equivalence
    db/                      PGlite + Drizzle, lazy singleton
    auth.ts                  scrypt hashing, httpOnly sessions
    content-audit.ts         integrity gate
scripts/
  smoke.mjs                  52 end-to-end API checks
  visual-check.mjs           screenshots, overflow, axe
  seed-demo.mjs              demo account + evidence
```

**Stack:** Next.js 15 App Router, TypeScript, Tailwind, PGlite (embedded Postgres) + Drizzle ORM,
mathjs, Zod. No Python sidecar, no runtime LLM grading.

### Answer checking

`verifyItem` accepts the forms a student actually types: `√3/2`, `2√3`, `20√3/3`, `x²`,
`sin²x`, `30°`, `6 cm`, `Yes.` and equivalent algebra such as `(x-2)(x-3)` for `x^2-5x+6`.
Numeric answers tolerate units; symbolic answers are compared by simplification and
deterministic sampling.

### Mastery, honestly

Mastery is computed from attempts, never hand-set:

- each concept starts at an estimate of 0.15 with zero evidence;
- correct answers move the estimate toward 1, fewer hints move it more;
- wrong answers pull it toward 0 immediately;
- the learning rate shrinks as evidence accumulates;
- confidence is `min(1, evidence/8)`;
- review intervals grow from 1 to 30 days with the estimate and the correct streak;
- “Secure” means an estimate of at least 0.8 **with** real evidence.

The dashboard shows the estimate, confidence, evidence count, hint dependence and next review date.

---

## Accessibility

Real support, not a settings page that only changes a font:

- Atkinson Hyperlegible with extra spacing for dyslexia;
- read-aloud on questions and feedback (browser speech synthesis);
- high-contrast theme;
- reduced motion;
- larger text;
- low-bandwidth mode (removes blur and heavy decoration);
- keyboard-first controls, visible focus, labelled switches;
- Hindi / Hinglish is planned; Spanish was dropped from scope.

`scripts/visual-check.mjs` runs axe across landing, signup, dashboard, a question/feedback state and
the diagnostic; it also fails on horizontal overflow at desktop and mobile widths.

---

## Tests

```bash
npm run typecheck
npm run smoke        # server must be running
npm run visual       # server must be running; writes screenshots to temp
```

`smoke.mjs` covers health/audit, auth, onboarding, a full learn run, wrong-answer repair, run
integrity, all pages, review, chapter and whole-grade diagnostics, typed-maths tolerance, Class 9
gating and logout/login.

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
- No streaks or guilt mechanics.
- No runtime LLM grading or content generation.
- No “officially CBSE” claim.

---

## Next, in priority order

1. More items per concept, especially multi-step and assertion–reason formats.
2. Diagram/step-ordering items for geometry proofs, which symbolic checking cannot cover.
3. Authoring pass for Hindi/Hinglish explanations.
4. Parent-shareable progress summary that still requires no teacher account.
5. Postgres deployment, rate limiting and consent retention before any public cohort.
