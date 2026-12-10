# Kepler

> Every mind has its own orbit.

Kepler is a **student-only CBSE Maths platform for Class 9 and Class 10 (Standard 041)**. It
diagnoses the concept behind a wrong answer, teaches by solving, drives the full worksheet to
independence, then proves retention with a delayed re-check.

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

- **26 chapters**, **45 concepts**, **344 authored practice items** — every Class 9 and Class 10
  Standard chapter.
- Deterministic maths checking with mathjs; no runtime LLM grading and no generated content.
- Diagnosis → teaching → worksheet → spaced re-check, with mastery computed from evidence.
- Dark, calm study cockpit with an evolving mascot (Pip for Class 9, Orbit for Class 10).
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
npm run smoke        # 49 end-to-end checks
npm run visual       # screenshots + axe + overflow checks
```

Demo (root):

```bash
npm run audit:e2e
```
