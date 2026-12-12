# Kepler

> Every mind has its own orbit.

Kepler is a **student-only CBSE Maths platform for Class 9 and Class 10 (Standard 041)**. It pairs
chapter notes, mind maps and formula sheets with an auto-marked concept check, hard written-answer
chapter practice, and full timed sample papers at board level or above.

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

- **26 chapters**, **59 concepts**, **3,203 verified items** — including **2,600 hard written-answer
  practice questions** (100 per chapter) and **136 paper-only questions**, including 48 long-form
  board problems. Every Class 9 and Class 10 Standard chapter.
- Deterministic maths checking with mathjs; no runtime LLM grading and no generated content.
- Notes → mind map → formula sheet → auto-marked concept check, then hard chapter practice and
  timed papers.
- Practice is board-level only: 100 written-answer questions per chapter at 3, 4 and 5 marks, with
  diagrams, data tables, hints, worked solutions and a per-question timer. Each session deals 10,
  and new sets keep serving unseen questions until the chapter bank cycles.
- Full 80-mark sample papers with 20 hard MCQs drawn from a 32-question pool, long-form 3/4/5-mark
  board problems with sub-parts and case studies, 15 minutes of reading time, 3 hours of writing,
  autosave and automatic collection at the deadline. The **Kepler Master Paper** adds ten 8-mark
  grand problems far beyond board difficulty, with full worked solutions.
- Calm, quote-led Today page with no queues or scores, plus progress analytics that include average
  solve time per chapter.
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
| `platform/` | The v2 student platform (Next.js 15, PGlite, Drizzle, mathjs) |
| `src/`, `docs/`, `scripts/` | The v1 demo, its assets and its audits |
| `PITCH.md` | The original product thesis |

---

## Tests

Platform (with the server running on 3100):

```bash
cd platform
npm run typecheck
npm run smoke        # 99 end-to-end checks
npm run visual       # screenshots + axe + overflow checks
```

Demo (root):

```bash
npm run audit:e2e
```
