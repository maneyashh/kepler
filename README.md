# Kepler

> Every mind has its own orbit.

Kepler is a **student-only CBSE Maths and Science platform for Class 9 and Class 10** (Maths
Standard 041, Science 086). It pairs chapter notes, mind maps, formula sheets and labelled Science
diagrams with auto-marked concept checks, hard chapter practice, and full timed sample papers at
board level or above.

The real product lives in [`platform/`](platform/README.md) and runs on port **3100**. The original
hackathon demo is kept intact at the repository root and runs on port **3000**.

---

## Run the platform

```bash
cd platform
npm install
npm run dev          # http://localhost:3100
```

Production:

```bash
npm run build
npm start
```

Seed a demo student (server must be running):

```bash
npm run seed         # demo@kepler.test / kepler-demo-2026
```

What is inside:

- **51 chapters** — 26 Maths and 25 Science — **134 concepts** and **5,273 verified items**. Every
  Class 9 and Class 10 Maths chapter plus every Class 9 and Class 10 Science chapter.
- **4,295 original practice questions**: 3,000 Maths written-answer questions and 1,295 Science
  questions split by subject policy. Biology is MCQ-only, Chemistry mixes MCQs and written work,
  and Physics is quantitative numericals. Eight high-weightage Maths chapters carry 150 questions;
  the remaining Maths chapters carry 100.
- Science notes include last-minute short notes, **38 labelled diagrams** students must be able to
  draw, formula/relation sheets and auto-marked concept checks.
- Deterministic maths checking with mathjs; no runtime LLM grading and no generated content.
- Notes → mind map → formula sheet → auto-marked concept check, then chapter practice and timed
  papers. Science chapters use the same loop with subject-specific study material.
- Practice is board-level only, with diagrams, data tables, hints, worked solutions and a
  per-question timer. Each session deals 10, and new sets keep serving unseen questions until the
  chapter bank cycles.
- Full 80-mark sample papers: Maths papers have 38 questions, Science papers have 39, both with 15
  minutes of reading time, 3 hours of writing, autosave and automatic collection at the deadline.
  The **Kepler Master Paper** adds ten 8-mark grand problems far beyond board difficulty, with full
  worked solutions.
- A quote-led Today page that still gives students real next actions: notes, a practice set, a
  formula revision, a concept check, a paper and a diagram of the day.
- Dark, calm study cockpit with Pip, a contextual study companion.
- Real accessibility: dyslexia font, read-aloud, high contrast, reduced motion, larger text and
  low-bandwidth mode.
- No teacher dashboard. Student-facing only.

Full details, architecture and deployment caveats: [`platform/README.md`](platform/README.md).

---

## The v1 demo

The root app is the original hackathon prototype: a single-student “living twin” experience with a
landing page, orbit, sky map, rhythm, Ground Control and session completion. It is preserved for
reference and still runs:

```bash
npm install
npm run dev          # http://localhost:3000
```

Screenshots and a walkthrough live in [`docs/`](docs/). The v1 demo is not the product direction:
the student-only platform in `platform/` replaces it, while the demo stays runnable.

---

## Repository layout

| Path | What it is |
| --- | --- |
| `platform/` | The v2 student platform (Next.js 15, PGlite locally / Neon Postgres in production, Drizzle, mathjs) |
| `src/`, `docs/`, `scripts/` | The v1 demo, its assets and its audits |
| `PITCH.md` | The original product thesis |

---

## Tests

Platform (with the server running on 3100):

```bash
cd platform
npm run typecheck
npm run smoke        # 121 end-to-end checks
npm run visual       # screenshots + axe + overflow checks
```

Demo (root):

```bash
npm run audit:e2e
```
