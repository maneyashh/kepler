# Kepler — the student platform

Kepler is a student-only CBSE Maths and Science workspace for **Class 9 and Class 10** (Maths
Standard 041, Science 086). It gives you chapter notes, a mind map, a formula sheet, labelled
Science diagrams and an auto-marked concept check, then lets you practise the chapter and sit a
full timed sample paper at CBSE / Exemplar / school-prelim difficulty.

The original v1 demo still lives at the repository root. This folder is the real product and runs
on port **3100**.

> Kepler is aligned to the CBSE syllabus. It is not affiliated with or endorsed by CBSE.

---

## What it covers

| Class | Subject | Chapters | Concepts | Items | Practice |
| --- | --- | --- | --- | --- | --- |
| Class 9 | Maths | 12 | 28 | 1,677 | 1,400 |
| Class 9 | Science | 12 | 36 | 780 | 600 |
| Class 10 | Maths | 14 | 31 | 1,926 | 1,600 |
| Class 10 | Science | 13 | 39 | 890 | 695 |
| **Total** | | **51** | **134** | **5,273** | **4,295** |

Every Class 9 and Class 10 Maths chapter is present: number systems, polynomials, coordinate
geometry, linear equations, Euclid, lines and angles, triangles, quadrilaterals, circles, Heron,
mensuration, statistics, real numbers, quadratics, APs, trigonometry, applications of
trigonometry, areas related to circles and probability.

Every Class 9 and Class 10 Science chapter is present too. Class 9 covers matter, pure substances,
atoms and molecules, atomic structure, the fundamental unit of life, tissues, motion, force laws,
gravitation, work and energy, sound and food resources. Class 10 covers chemical reactions, acids
and bases, metals and non-metals, carbon compounds, life processes, control and coordination,
reproduction, heredity, light, the human eye, electricity, magnetism and the environment.

Maths concepts carry an outcome, a worked example, misconceptions and graded hints. Science
chapters add **last-minute short notes**, key ideas, formula/relation sheets, exam-room tips and
**38 labelled diagrams** — digestive system, heart, neuron, reflex arc, nephron, ray diagrams,
electric circuits, magnetic fields, covalent and ionic bonding, and more. Lesson and concept-check
items are MCQ, numeric, symbolic expression, multi-part or short text. Symbolic maths answers are
checked with **mathjs** equivalence, never by a language model.

Maths practice is deliberately hard-only. Most chapters have **100 original written-answer
questions**; eight high-weightage chapters carry **150**. Each chapter combines hand-authored
challenge questions with deterministic drill families. They are calibrated to RD Sharma, RS
Aggarwal, NCERT, Exemplar, CBSE board papers and hard school prelims, carry 3, 4 or 5 marks, and
may include an SVG diagram or a data table. Science practice follows the subject policy: Biology
is **MCQ only**, Chemistry mixes objective and written questions, and Physics is **numerical and
quantitative written work**. A session deals 10 questions at random, and successive sets keep
serving questions you have not seen yet until the chapter bank is exhausted, then restart from the
oldest. Every item is original and labelled honestly as “Board pattern · original”,
“Exemplar-level · original” or “School prelim · original” — nothing is reproduced verbatim from a
copyrighted book or paper.

---

## The study loop

1. **Read.** Each chapter opens with the big picture, the ideas you must know and a formula sheet.
   Science chapters also carry last-minute short notes and labelled diagrams you must be able to
   draw.
2. **See the shape.** The mind map puts every branch of the chapter on one screen.
3. **Check.** A short multiple-choice concept check is marked by the maths engine. Wrong answers
   still explain the idea, and every response updates mastery.
4. **Practise.** Pick a chapter and press one **Practice** button. Maths chapters hold 100 hard
   written-answer questions — eight high-weightage chapters hold 150 — at 3, 4 or 5 marks, never
   warm-up MCQs. Biology practice is auto-marked MCQ, Chemistry mixes objective and written work,
   and Physics is numerical. Each session deals 10 at random. New sets keep serving unseen
   questions until the chapter bank is exhausted, then restart from the oldest. Questions can carry
   diagrams or data tables, and a per-question timer resets to 0 on each new question and records
   your solve time. Solve on paper, then claim the question or reveal the full worked solution.
5. **Sit a paper.** Full 80-mark papers follow the CBSE blueprint. Maths papers have 38 questions:
   20 hard MCQs drawn from a 32-question pool, a 12-question 2-mark pool, and 6×3, 4×5 and 3×4-mark
   questions drawn from hand-authored long-form board problems. Science papers have 39 questions:
   20×1, 6×2, 7×3, 3×5 and 3×4, with Biology kept to Section A and written sections drawn from
   Physics and Chemistry. Reading time is 15 minutes, writing is 3 hours. Answers autosave, the
   clock is server-timed, and at the deadline the paper is collected and no longer shown. Diagrams
   and data tables appear in both the paper and the marking scheme. The **Kepler Master Paper** is
   a separate 80-mark paper of ten 8-mark grand problems, deliberately beyond board difficulty,
   with full worked solutions and marking notes.

Today is deliberately quote-led and calm, but it is not a dead end: it offers a next-chapter note
guide, a practice set, a formula revision, a concept check, a full paper and a diagram of the day.
Progress uses what you actually did: chapters touched, auto-marked accuracy, practice volume,
consistency, recent answers, weighted readiness and **average solve time per chapter**. Mastery is
never hand-set, and revealing a solution never raises it.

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

Locally, data lives in `platform/data/pg` (embedded PGlite) unless `DATABASE_URL` is set. Delete that folder to start clean.

### Hosted database (Neon)

For a deployed pilot, set `DATABASE_URL` to a hosted Postgres URL such as Neon's pooled TLS connection string, using a scoped read/write role rather than the database owner. `src/lib/db` switches to Neon's HTTP driver automatically; without `DATABASE_URL` it keeps using local PGlite. Copy `.env.example` to `.env.local` for local commands, or add `DATABASE_URL` in Vercel's project environment variables.

Keep an admin connection string in `DATABASE_URL_ADMIN` (or Neon's `DATABASE_URL_UNPOOLED`) for schema changes only. `npm run db:migrate` prefers `DATABASE_URL_ADMIN`, then `DATABASE_URL_UNPOOLED`, then `DATABASE_URL`.

Apply schema migrations once before the first deploy (and after adding a new file in `drizzle/`):

```bash
npm run db:migrate
```

Migrations are plain SQL split with `--> statement-breakpoint`, tracked in `schema_migrations`. Production requests never run DDL; local PGlite applies pending migrations on first use.

---

## Routes

| Route | Purpose |
| --- | --- |
| `/app` | Today: quote, calm reminder and real next actions across notes, practice, papers and progress |
| `/app/chapters` | Every Maths and Science chapter, grouped by subject, with the notes → map → formulas → check loop |
| `/app/chapters/[id]/notes` | Notes, short notes, labelled diagrams, formula/relations, worked examples and auto-marked concept check |
| `/app/chapters/[id]/map` | Server-rendered chapter mind map |
| `/app/chapters/[id]/test` | Full-chapter MCQ check |
| `/app/practice` | Subject tabs and chapter-first practice with one Practice action and subject-aware counts |
| `/app/practice/run?chapter=…` | Practice runner: timer, diagrams, MCQ checking or written reveal, hint, claim solved |
| `/app/practice/paper` | Maths and Science paper catalogue with the timer explainer |
| `/app/practice/paper/[paperId]` | Timed paper: reading lock, writing countdown, autosave, marking scheme |
| `/app/progress` | Coverage, accuracy, practice pace, consistency, heatmap and per-chapter insight |
| `/app/account` | Profile, guardian consent status, password change, JSON data export and permanent account deletion |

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
      auth/                  signup, login, logout (Postgres-backed rate limits)
      account/               data export, password change and permanent deletion
      onboarding, settings
      practice               random chapter set selection
      quiz/answer            auto-marked MCQ attempt
      study/event            notes, formula, solved, revealed, paper events
      paper                  catalogue, start, state, save, submit
      health                 content audit + status
  content/
    study.ts                 authored overview, key ideas, formulas, mind-map branches, tips,
                             short notes and diagrams (Maths + Science)
    practice-bank.ts         concept-check and lesson items
    challenge-9.ts           five hand-authored hard practice items per Class 9 maths chapter
    challenge-10.ts          five hand-authored hard practice items per Class 10 maths chapter
    hard-drill-9*.ts         95–145 deterministic hard drill items per Class 9 maths chapter
    hard-drill-10*.ts        95–145 deterministic hard drill items per Class 10 maths chapter
    drill-utils.ts           shared hard-drill builders and number helpers
    science-9*.ts            authored Class 9 Science chapters, notes, short notes and diagrams
    science-10*.ts           authored Class 10 Science chapters, notes, short notes and diagrams
    science-bank-*.ts        subject-aware Science practice banks (MCQ / written / numerical)
    science-utils.ts         Science bank builder, MCQ option rotation and diagram wiring
    science-paper.ts         authored Science case studies and paper support
    master-paper.ts          the ten-problem Kepler Master Paper
    paper-bank.ts            32 hard MCQs and 12 two-mark questions per grade
    paper-problems.ts        long-form 3/4/5-mark board problems per grade
    (concept banks)          lesson items merged into one verified bank
  components/                UI, Pip dock, runners, meters, access panel, maths and Science diagrams
  lib/
    engine.ts                mastery, attempts, events
    activity.ts              readiness, streaks, heatmap, chapter activity and pace
    study.ts                 subject-aware practice selection, weightage, quiz selection, formula of the day
    papers.ts                Maths and Science paper blueprints, deterministic builders, marking scheme
    math/verify.ts           deterministic maths answer equivalence
    db/                      PGlite (local) / Neon Postgres (production) + Drizzle, lazy singleton
    auth.ts                  scrypt hashing, httpOnly sessions
    rate-limit.ts            Postgres-backed, hashed per-IP and per-account buckets
    content-audit.ts         subject-aware integrity gate
scripts/
  smoke.mjs                  143 end-to-end API checks
  backup.mjs                 encrypted off-platform backup + verification
  restore-backup.mjs         conflict-safe restore into a migrated database
  visual-check.mjs           screenshots, overflow, axe (Maths and Science pages)
  seed-demo.mjs              demo account + evidence
```

**Stack:** Next.js 15 App Router, TypeScript, Tailwind, PGlite locally / Neon Postgres in production
+ Drizzle ORM, mathjs, Zod. No Python sidecar, no runtime LLM grading.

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

`src/lib/papers.ts` defines the Maths blueprint: Section A 20×1, B 5×2, C 6×3, D 4×5 and E 3×4 —
38 questions, 80 marks. The builder draws Section A from the 32 hard paper-only MCQs, Section B
from the 12-question two-mark bank, and Sections C–E from hand-authored long-form board problems
per grade. Each paper has its own seeded selection, so the written sections differ between the
CBSE, Exemplar and Prelim sets. Written problems carry sub-parts, worked marking notes, diagrams
and data tables.

The Science blueprint is 20×1 + 6×2 + 7×3 + 3×5 + 3×4 — 39 questions, 80 marks. Section A draws
MCQs from all three sciences; Sections B–E draw written and numerical work from Physics and
Chemistry only, which keeps Biology MCQ-only. Science paper questions carry labelled diagrams, and
the seven authored case studies give the case-based section real data and multi-part stems.

The Kepler Master Paper is a separate Maths blueprint: ten 8-mark grand problems with full worked
solutions. Every paper is original, labelled as a Kepler practice paper, and never presented as an
official CBSE release. Public payloads and marking schemes carry the diagram and table data.
Attempts persist `startedAt`, `readingEndsAt`, `writingEndsAt`, answers and state server-side.
Expired attempts return no paper content to the client.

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

`scripts/visual-check.mjs` runs axe across landing, signup, Today, chapters, Maths notes, Science
notes, mind map, practice, the practice solution state, Biology MCQ feedback, paper catalogue,
Maths paper reading, Science paper reading, progress and the access panel. It also fails on
horizontal overflow at desktop and mobile widths.

---

## Tests

```bash
npm run typecheck
npx --yes tsx scripts/check-content.ts   # deep content audit, no server needed
npm run smoke        # server must be running
npm run visual       # server must be running; writes screenshots to temp
```

`smoke.mjs` covers health/audit, auth, onboarding, the calm Today page, the 150-question
high-weightage Maths bank and 10-question sessions (including diagrams and data tables),
subject-aware Science practice (Biology MCQ-only, Chemistry mixed, Physics quantitative),
single-action chapter rows, timed reveal/claim events, auto-marked concept checks, cross-grade
rejection, every core page, Maths and Science notes content, the paper catalogue, both paper
blueprints, the full paper lifecycle (reading window, writing window, autosave, submit, hidden
after submission), long-form paper quality checks (multi-part stems and board-problem provenance),
the Kepler Master Paper lifecycle, the Science paper lifecycle, the marking scheme, progress pace
analytics, account export, login rate limiting, password change with session revocation and
permanent account deletion. The suite removes the account it creates, so it leaves no test student
behind.

`/api/health` returns the content audit: duplicates, missing hints or solutions, maths canonical
answers that do not verify, Science MCQ option integrity, bad chapter/concept links and unknown
prerequisites. A red audit is a failing product.

---

## Data rights, rate limits and backups

`/app/account` gives a signed-in student two controls they should always have:

- **Export** downloads a fresh JSON file containing the profile, settings, guardian consent record,
  mastery estimates, practice runs, answers, paper attempts and activity trail. The route is
  `Cache-Control: no-store`, so a shared browser or proxy cannot serve a stale copy.
- **Delete** verifies the password, rate-limits guesses, then removes the user and their data.
  Sessions, settings, consent, mastery, runs, answers, paper attempts and events cascade from the
  user row; `events` also has a real `ON DELETE CASCADE` foreign key now.
- **Change password** confirms the current password, revokes every existing session and issues a
  fresh cookie to the current device, so a stolen session stops working.

Login, signup, password changes and deletion use Postgres-backed buckets rather than in-memory
counters, so limits survive serverless instances. Bucket keys are SHA-256 hashes of the IP or
email, not raw values, and each action gets its own bucket namespace.
A successful login clears that account's failed-login counter. A missing account still pays the
scrypt cost, so response timing does not reveal which emails exist. The app also sets
`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and
`Cross-Origin-Opener-Policy`; production builds add HSTS.

Encrypted backups are off-platform copies, not replacements for Neon's point-in-time restore:

```bash
# Set KEPLER_BACKUP_KEY in .env.local or the environment first (16+ characters).
npm run db:backup
npm run db:backup:verify -- backups/kepler-YYYYMMDD-HHMMSS.json.enc
node scripts/restore-backup.mjs backups/kepler-YYYYMMDD-HHMMSS.json.enc --confirm
```

Add `--local` to `restore-backup.mjs` (after `npm run db:migrate -- --local`) to rehearse a
restore against the local PGlite database instead of production.

Backups use AES-256-GCM with a scrypt-derived key, are written to the gitignored `backups/`
directory and are never uploaded by the app. The read-only `BACKUP_DATABASE_URL` role is used when
present; it can `SELECT` but cannot insert, update or delete. Restore runs after `npm run
db:migrate`, inserts only missing rows and never overwrites current data.

`.github/workflows/backup.yml` runs the same encrypted backup daily and keeps 30-day artifacts.
Add `KEPLER_BACKUP_DATABASE_URL` (the read-only URL) and `KEPLER_BACKUP_KEY` as repository
secrets. The workflow does not print either value.

---

## Deployment notes (read before shipping)

- Without `DATABASE_URL`, PGlite is **single-process and file-persisted** and only suitable for
  local development or a single self-hosted instance with a mounted persistent volume. It is not
  safe behind a multi-instance serverless deployment.
- With `DATABASE_URL`, `lib/db` uses Neon's serverless HTTP driver (TLS handled by Neon). Set
  `DATABASE_URL` in the host's environment variables — never commit it or prefix it with
  `NEXT_PUBLIC_`. Runtime credentials should be a scoped read/write role; keep the owner URL in
  `DATABASE_URL_ADMIN` or `DATABASE_URL_UNPOOLED` and run `npm run db:migrate` with it before
  deploying. Keep PGlite as the zero-config local fallback.
- The schema and engine stay driver-agnostic; new schema changes go in `drizzle/` as numbered `.sql`
  files using `--> statement-breakpoint` between statements.
- Passwords are scrypt-hashed and sessions are httpOnly cookies. Rate limiting, password change
  with session revocation, account export and deletion, encrypted backups and cascade cleanup are
  implemented. Before a public launch with real minors, still add email verification, password
  reset, verifiable guardian consent and audit logging.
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

1. Email verification, password reset and verifiable guardian consent. These need an email
   provider/domain or a school consent process; the data model already records consent.
2. Deploy the hardened build to Vercel with the scoped runtime URL, then add the backup workflow
   secrets.
3. Authoring pass for Hindi/Hinglish explanations.
4. Parent-shareable progress summary that still requires no teacher account.
5. Add construction- and proof-step practice items that symbolic checking cannot cover, plus more
   multi-chapter synthesis problems in the Master Paper register.
