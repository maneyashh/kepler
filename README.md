# Kepler

> Every mind has its own orbit.

Kepler is a learning system built around a living twin of the learner. It is not a chatbot with a curriculum attached, and it is not another dashboard. It is a closed loop: **check in → diagnose → plan → learn → reflect → evolve**.

The twin models four layers of a student:

| Layer | What it holds |
| --- | --- |
| **Knowledge** | Concept graph, mastery, confidence, evidence, prerequisites, active misconceptions |
| **Mind** | Preferred representations, pace, language, attention, access needs |
| **Life** | Energy, stress, available minutes, exams, context |
| **Direction** | Goals and interests, the reason to choose one path over another |

Every surface reads from that one object, and every interaction writes back to it.

---

## A look at the product

| | |
| --- | --- |
| ![Landing page](docs/screenshots/landing.png) | ![Maya's orbit](docs/screenshots/student-orbit.png) |
| **Landing** — the thesis, a live constellation, and the twin. | **Orbit** — a 17-minute day, three missions, and the reasoning behind them. |
| ![Sky map](docs/screenshots/sky-map.png) | ![Insights](docs/screenshots/insights.png) |
| **Sky map** — 18 concepts, mastery as brightness, misconceptions as tricky stars. | **Rhythm** — illumination, calibration, strengths, and honest edges. |
| ![Ground Control](docs/screenshots/ground-control.png) | ![Completion](docs/screenshots/session-complete.png) |
| **Ground Control** — shared misconceptions, the next lesson, no transcripts. | **Completion** — mastery moves, the block weakens, the reflection is kept. |

---

## The problem

Most learning software models the content. It has a scope and sequence, a quiz bank, and a completion bar. The student is a cursor moving through it.

That breaks for the students the system usually forgets:

- A student with dyslexia gets the same wall of text as everyone else, just with a different font setting.
- A student with 20 minutes and low energy gets a 45-minute assignment and a streak warning.
- A wrong answer is marked wrong. The idea that produced it is never named, so it comes back.
- A teacher sees a gradebook, not the misconception spreading through the room.

Kepler starts from the opposite premise: **the learner is the system of record**.

---

## The product

### Student view — Maya Chen

Maya is a Grade 7 student. She is dyslexia-friendly, on a low-bandwidth connection, has low energy today (2/5), high stress (4/5), 25 minutes available, and a fractions check-in in six days. She has an active misconception: **the bigger denominator is the bigger fraction**.

The interface is deliberately child-first: a deep-space sky, large rounded cards, sticker-like buttons, Pip the sky fox, and plain-language labels — *missions*, *tricky stars*, *your light* — instead of analytics jargon. The depth is still there; it lives one tap below the surface.

The home screen shows:

- A constellation of 18 concepts. Brightness is mastery. Dashed rings are active misconceptions. The map is private; there is no leaderboard.
- Today's orbit: 17 minutes, three missions, capped by Maya's real energy and time.
- The twin's reasoning: why this misconception, why this prerequisite, why this length.
- A check-in that replans the day in one interaction.
- A learning rhythm chart and a note from the twin, written as a person would write it.

A mission opens a focused Socratic session:

1. **Diagnose** — one question, no teaching yet.
2. **Notice** — the tutor surfaces the conflict with a visual of the same whole cut into different numbers of pieces.
3. **Model** — a short explanation anchored in Maya's interests, then a say-it-back.
4. **Transfer** — a new pair of fractions, so the idea has to move.
5. **Reflect** — confidence (1–5) plus one sentence. Confidence is compared with evidence, not graded.

When the orbit closes, the twin updates mastery, misconception severity, calibration, and tomorrow's plan. The completion screen shows what moved — and what is still fragile.

### Teacher view — Ground Control

Ms. Rivera teaches Section 7B (8 students). She does not see transcripts. She sees:

- Class illumination and the shared misconceptions ranked by urgency.
- Which students share each block, and the one lesson that could shift the cluster.
- An AI-generated 10-minute mini-lesson with a misconception-first sequence and an exit check.
- A student table with mastery, top block, energy, and last active. The drawer shows the twin summary, not the conversation.
- A demo reset, so the pitch can be run twice.

The privacy line is structural: **Ground Control sees patterns, not private words.**

---

## Why it is different

### 1. Misconception archaeology

A wrong answer is evidence of a model. Kepler names the model, traces it to a prerequisite, and repairs the foundation. Misconceptions are first-class objects with severity, evidence, a root concept, and a repair history.

The demo misconception is `m-whole-number-bias`: *"1/4 is larger than 1/3 because 4 is bigger than 3."* The tutor does not just say "wrong." It shows two identical wholes, one cut into 4 pieces and one into 3, and asks which single piece is bigger.

### 2. Effort-aware planning

The planner maximizes expected learning gain per unit of available effort, subject to real constraints:

```
maximise   Σ (gain × urgency) / minutes
subject to Σ minutes ≤ available_minutes
           minutes ≤ energy_budget
           rendering ∈ access_profile
           load ≤ wellbeing_ceiling
```

A low-energy evening gets a shorter orbit — by design. The constraint is the point, not an afterthought.

### 3. Accessibility as a rendering layer

Accessibility is not a settings tab bolted onto the side. The same concept can be rendered as:

- dyslexia-friendly type (Atkinson Hyperlegible, wider spacing, taller lines)
- read-aloud (speech synthesis, per-message and automatic)
- plain language
- Spanish
- high contrast
- reduced motion
- low bandwidth / text-first
- larger text

The twin picks the rendering that fits the person and the bandwidth. The lesson changes, not the student.

### 4. Teacher pattern, not surveillance

The teacher view aggregates misconception clusters and wellbeing signals. It deliberately does not expose the student's conversation or reflection. The system surfaces the next move, not a ranking.

---

## What is intentionally absent

- No public leaderboard. Illumination is a private map, not a scoreboard.
- No transcript surveillance. Ground Control sees clusters, not conversations.
- No streak guilt. A missed day is data, not a moral failure.
- No fake certainty. The tutor says when it does not know. Confidence is modeled separately from mastery.

---

## Architecture

```
                         ┌──────────────────────────────┐
                         │        The student twin       │
                         │  Knowledge · Mind · Life ·    │
                         │  Direction                    │
                         └──────────────┬───────────────┘
                                        │
        ┌───────────────┬───────────────┼───────────────┬────────────────┐
        │               │               │               │                │
   Check-in         Planner          Tutor          Sky map         Ground Control
   (wellbeing)     (missions)      (Socratic)      (mastery)        (clusters)
        │               │               │               │                │
        └───────────────┴───────────────┴───────────────┴────────────────┘
                                        │
                                 Observation
                         (mastery, misconception, calibration)
                                        │
                                   Twin update
```

### The loop

1. **Check in** — energy, stress, available minutes, optional context.
2. **Diagnose** — a short Socratic exchange; the tutor listens for the model under the answer.
3. **Plan** — missions ranked by expected gain per unit of effort, filtered by access needs.
4. **Learn** — one concept, one visual, one question at a time.
5. **Reflect** — confidence plus one sentence; prediction is compared with evidence.
6. **Evolve** — mastery, severity, calibration, and the next plan update.

### Deterministic core, AI at the edges

The planner, mastery update, misconception clustering, illumination, and calibration are explainable TypeScript. The LLM is used where language matters: diagnosing a student's reasoning, adapting an explanation, and generating a teacher mini-lesson.

That split is deliberate. The system decides what is worth learning; the model helps with how to say it.

### Data model

- `Student` — profile, wellbeing, accessibility, twin, history
- `Concept` — subject, cluster, prerequisites, position, big idea
- `MasteryState` — score, confidence, evidence, last seen, trend
- `Misconception` — label, description, severity, status, root concept
- `DailyPlan` / `Mission` — the day's orbit and its rationale
- `Session` — messages, phase, mission snapshot, mastery before/after, reflection
- `GeneratedLesson` — the teacher's AI mini-lesson

Persistence is a local JSON store at `data/db.json`, seeded on first access. No native database dependency, so the demo is portable.

---

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Product landing page with a live constellation |
| `/student` | Maya's orbit: sky, missions, signals, rhythm, twin note |
| `/student/map` | Full star map, subject filters, concept detail, tricky stars |
| `/student/insights` | Illumination, focus, calibration, strengths, reflections |
| `/student/session/[id]` | Focused Socratic session, visual, reflection, completion |
| `/teacher` | Ground Control: clusters, intervention, students, demo reset |
| `/method` | The system design, loop, twin layers, and design principles |
| `/api/checkin` | Replans the day from a wellbeing check-in |
| `/api/plan` | Returns the current plan |
| `/api/session/start` | Starts a mission session |
| `/api/session/start-concept` | Starts a session from a star map selection |
| `/api/session/[id]/message` | One tutor turn |
| `/api/session/[id]/complete` | Applies the observation and closes the orbit |
| `/api/teacher/lesson` | Generates a class mini-lesson |
| `/api/settings` | Persists accessibility settings |
| `/api/demo/reset` | Resets the seeded demo |

---

## Tech stack

- **Next.js 15.5** (App Router, React 19)
- **TypeScript**
- **Tailwind CSS 3.4** with a small custom design system
- **lucide-react** for icons
- **zod** for API and AI-output validation
- **Fontsource**: Nunito Variable, Fredoka, Atkinson Hyperlegible
- **Canvas** star map (no charting dependency)
- **Groq `openai/gpt-oss-120b`** primary AI, with key rotation
- **Gemini** fallback, with model fallback (`gemini-flash-latest` → `gemini-3.5-flash` → `gemini-3.1-flash-lite`)
- **Curated offline scripts** so the demo still works without keys or network

The visual language is a deep-space sky (`#070814`), moonlit ink (`#f4f1ff`), sunflower yellow (`#ffd166`), coral (`#ff8f7f`), teal (`#45e3c7`), lavender (`#bcaeff`), and soft sky blue (`#68c9ff`). Large rounded panels, sticker-like buttons, and **Pip**, a fluffy white sky fox, keep it child-first without hiding the depth. Pip blinks, listens, thinks, and celebrates with the student; a first-run tour lets Pip explain each part of the app, and the access panel can replay it any time.

---

## Running locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

The app works without any environment variables. To enable live AI, copy `.env.example` to `.env.local` and add:

```bash
GROQ_API_KEY=...
GEMINI_API_KEY=...
```

Optional Groq key rotation uses `GROQ_API_KEY_2` through `GROQ_API_KEY_6`.

Useful commands:

```bash
npm run typecheck
npm run build
npm run start
```

### Accessibility and layout checks

The QA scripts drive a real Chrome against `http://localhost:3000`, so start the production server first (`npm run build && npm run start`). Run them one at a time; each script resets the shared demo store.

```bash
npm run audit:a11y       # axe-core: 0 violations across every route and modal
npm run audit:focus      # focus traps, Escape, focus return, body scroll lock
npm run audit:layout     # no horizontal overflow at 320 / 390 / 414 / 1280 px
npm run audit:polish     # large text, star-map keyboard control, drawer, 404
npm run audit:contrast   # high-contrast pass + axe report
npm run audit:theme      # visual theme and responsive spot checks
npm run audit:e2e        # full mission: check-in, tutor, completion, reflection
```

Current status: **0 axe violations** across all 7 routes plus the accessibility panel, check-in dialog, completion dialog, and teacher drawer. No horizontal overflow at 320, 390, 414, or 1280 px with large text on. Every dialog traps focus, locks body scroll, closes on Escape, and returns focus to its trigger. Large-text mode scales all type 1.12x without CSS zoom. `npm audit` reports 0 vulnerabilities.

The demo store is created at `data/db.json` on first access. Use **Reset demo data** at the bottom of `/teacher` to return to the seeded state.

### Deployment

Kepler is a long-running Node app with a writable JSON store, not a static site. The supported target is a Node host with a persistent disk: Render, Railway, Fly.io, a VPS, or Docker.

```text
Build command:  npm ci && npm run build
Start command:  npm run start
Node:           20 or newer
Env:            GEMINI_API_KEY=...
```

Mount the persistent disk at the app's `data/` folder, or point `KEPLER_DATA_DIR` at the mount path (for example `KEPLER_DATA_DIR=/var/data`). `.env.local` and `data/db.json` are ignored by git; the host injects secrets, and the store seeds itself on first boot.

> **Vercel / serverless caveat:** standard Vercel functions have a read-only, ephemeral filesystem. Because the demo writes check-ins, plans, and sessions to `data/db.json`, a plain Vercel deployment will not persist state. Use a persistent Node host, or replace the JSON store with a hosted database (Upstash, Supabase, Vercel KV) before deploying there.

---

## Five-minute demo script

> A slide-by-slide deck outline, likely questions, and the one-sentence pitch are in [`PITCH.md`](PITCH.md). A timed recording script is in [`docs/WALKTHROUGH.md`](docs/WALKTHROUGH.md).

1. **Open `/`** — read the line: *Every mind has its own orbit.* Point at the live constellation and the twin card.
2. **Enter Maya's orbit (`/student`)** — show the check-in: 25 minutes, low energy, high stress, a fractions check-in in six days. Point at the 17-minute plan and the "why this orbit" reasoning.
3. **Start the repair mission** — answer `1/4`. The tutor names the trap and shows the two bars. Answer `1/3 is bigger because thirds are bigger pieces`. Move through the transfer check with `2/3, because fifths are smaller than thirds`.
4. **Reflect** — rate confidence and write one sentence. Close the orbit. Show mastery and block severity move.
5. **Open `/student/insights`** — show calibration ("you predicted 74%, evidence showed 58%"), illumination, and the reflection.
6. **Open `/teacher`** — show the shared cluster (6 of 8 students), the generated 10-minute lesson, the student drawer, and the privacy note. Regenerate the lesson to show live AI.
7. **Open `/method`** — close on the system argument: *A learning system is a model, not a feature list.*

Optional: open the accessibility panel during the session and switch to dyslexia-friendly type, large text, or read-aloud. The same lesson re-renders.

---

## 12-day build plan

The hackathon window is Dec 5–17. The system was built in phases so the demo is always runnable.

| Day | Focus | Status |
| --- | --- | --- |
| 1 | Product thesis, twin model, curriculum graph, seed data | Done |
| 2 | Design system, shell, landing page, star map | Done |
| 3 | Planner, mastery updates, misconception clustering | Done |
| 4 | Socratic tutor engine, AI wrapper, fallback scripts | Done |
| 5 | Check-in, student home, mission flow | Done |
| 6 | Session UI, visuals, reflection, completion | Done |
| 7 | Sky map, tricky stars, concept detail | Done |
| 8 | Insights, calibration, learning rhythm | Done |
| 9 | Ground Control, clusters, student drawer | Done |
| 10 | AI mini-lesson generation, demo reset | Done |
| 11 | Method page, accessibility pass, responsive QA | Done |
| 12 | Pitch, README, final visual polish, rehearsal | Done |

Remaining before submission: record the 60-second walkthrough (`docs/WALKTHROUGH.md`) and submit.

---

## Judging mapping

| Theme | How Kepler addresses it |
| --- | --- |
| **AI in Education** | A Socratic tutor that diagnoses reasoning, a planner that allocates effort, and a teacher co-pilot that turns a class pattern into a lesson. AI is used for language and adaptation; the core is deterministic and explainable. |
| **Accessible Education** | Accessibility is a rendering layer: dyslexia-friendly type, read-aloud, plain language, Spanish, high contrast, reduced motion, low bandwidth, larger text. The same concept is re-rendered, not simplified away. |
| **Student Wellbeing and Productivity** | Energy, stress, and available minutes are first-class planning constraints. The system plans the shortest path that respects the day, and refuses streak guilt and public ranking. |

### The one-sentence pitch

> Kepler is a learning system that builds a living twin of each student — what they know, how they learn, what their day can hold — and uses it to plan, teach, and repair misconceptions without turning them into a dashboard.

---

## Limitations and next steps

- The demo is single-student and single-class by design. The data layer is shaped for multiple students, but authentication and multi-tenant storage are out of scope for the hackathon. Persistence is a local JSON file, so the deployment target is a single Node instance with a persistent disk; multi-instance or serverless hosting needs a hosted database.
- The curriculum is a curated 18-concept slice across Math, Science, and Reading. The graph and planner generalize; the content does not yet.
- Speech synthesis depends on the browser. The UI degrades gracefully when it is unavailable.
- The AI layer has curated fallbacks, so a live demo is not hostage to a provider. The offline fallbacks are written in English; live AI respects the selected tutor language.
- Next: a teacher-authored misconception library, a parent/guardian view with consent, and a real SIS/LMS integration.

---

## A note on privacy

Kepler is built for a classroom, so the privacy boundary is part of the product:

- The student owns the conversation and the reflection.
- The teacher sees aggregated misconception clusters, wellbeing signals, and the next lesson.
- There is no public ranking, no transcript feed, and no punitive streak.
- The demo runs on local JSON; no student data leaves the machine except the text sent to the configured AI provider for a tutor turn.

That last point matters. In a real deployment, the AI layer would run behind a district-approved provider with retention controls. The architecture is ready for that swap; the demo is honest about what it is.
