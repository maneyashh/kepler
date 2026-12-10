# Kepler — pitch outline

> Every mind has its own orbit.

A five-minute deck. Ten slides, one argument: **a learning system is a model, not a feature list.**

---

## Slide 1 — Title

**Kepler**
Every mind has its own orbit.

A learning system that builds a living twin of the learner — what they know, how they learn, what their day can hold — and uses it to plan, teach, and repair misconceptions.

*Visual: the live constellation on `/`.*

---

## Slide 2 — The problem

Learning software models the **content**. The student is a cursor moving through it.

That breaks for the students the system forgets:

- The same wall of text, whatever your access needs.
- A 45-minute assignment on a 20-minute, low-energy evening.
- A wrong answer marked wrong, with the idea under it never named.
- A teacher who sees a gradebook, not the misconception moving through the room.

**Line:** The learner is the system of record.

---

## Slide 3 — The idea

**One persistent object: the twin.**

| Layer | What it holds |
| --- | --- |
| Knowledge | Concept graph, mastery, confidence, evidence, misconceptions |
| Mind | Representations, pace, language, attention, access needs |
| Life | Energy, stress, available minutes, exams, context |
| Direction | Goals and interests — the reason to choose one path |

Every surface reads from it. Every interaction writes back.

*Visual: the four-layer diagram on `/method`.*

---

## Slide 4 — The loop

**Check in → Diagnose → Plan → Learn → Reflect → Evolve.**

A student feels the system move in one sitting.

- Check in: energy, stress, real minutes.
- Diagnose: one Socratic question, no teaching yet.
- Plan: missions ranked by expected gain per unit of effort.
- Learn: one concept, one visual, one question.
- Reflect: confidence plus one sentence.
- Evolve: mastery, severity, calibration, and tomorrow's plan update.

---

## Slide 5 — Misconception archaeology

A wrong answer is **evidence of a model**.

The demo misconception: *“1/4 is larger than 1/3 because 4 is bigger than 3.”*

Kepler names the model (`whole-number bias`), traces it to its root concept, shows two identical wholes cut into different numbers of pieces, and repairs the foundation — then checks transfer with a new pair.

Misconceptions are first-class objects: severity, evidence, root, repair history.

*Visual: the fraction visual in the session.*

---

## Slide 6 — Effort-aware planning

The planner is not trying to maximise content coverage.

```
maximise   Σ (gain × urgency) / minutes
subject to Σ minutes ≤ available_minutes
           minutes ≤ energy_budget
           rendering ∈ access_profile
           load ≤ wellbeing_ceiling
```

Maya has 25 minutes, energy 2/5, stress 4/5, and a check-in in six days. The twin builds a **17-minute** orbit. The constraint is the point, not an afterthought.

---

## Slide 7 — Accessibility as a rendering layer

The same concept, re-rendered — not simplified away:

- dyslexia-friendly type
- read-aloud
- plain language
- Spanish
- high contrast
- reduced motion
- low bandwidth / text-first
- larger text

The twin picks the rendering that fits the person and the bandwidth. **The lesson changes, not the student.**

*Visual: toggle the accessibility panel live; the lesson re-renders.*

---

## Slide 8 — Ground Control, not surveillance

Ms. Rivera sees **patterns**, not transcripts:

- Class illumination and shared misconception clusters, ranked by urgency.
- Which students share each block, and the one lesson that could shift it.
- An AI-generated 10-minute mini-lesson with a misconception-first sequence and an exit check.
- A student drawer with the twin summary — never the conversation.

**Line:** The teacher sees the pattern. The student keeps the conversation.

---

## Slide 9 — Architecture

```
                    The student twin
          Knowledge · Mind · Life · Direction
                          │
   Check-in · Planner · Tutor · Sky map · Ground Control
                          │
                     Observation
          mastery · misconception · calibration
                          │
                      Twin update
```

**Deterministic core, AI at the edges.** Planning, mastery, clustering, illumination, and calibration are explainable TypeScript. The LLM diagnoses reasoning, adapts explanations, and generates the teacher lesson. The system decides what is worth learning; the model helps with how to say it.

Stack: Next.js 15, React 19, TypeScript, Tailwind, Canvas star map, Groq `openai/gpt-oss-120b` with Gemini fallback and curated offline scripts.

---

## Slide 10 — Why this wins

| Theme | Kepler |
| --- | --- |
| **AI in Education** | A tutor that diagnoses the model under the answer, a planner that allocates effort, a teacher co-pilot that turns a class pattern into a lesson. |
| **Accessible Education** | Accessibility is the rendering layer. The same concept re-renders for the person and the bandwidth. |
| **Student Wellbeing and Productivity** | Energy, stress, and real minutes are first-class planning constraints. No streaks, no leaderboard, no transcript feed. |

**Close:** Kepler is a learning system that builds a living twin of each student and uses it to plan, teach, and repair misconceptions — without turning them into a dashboard.

---

## Demo flow (5 minutes)

1. `/` — the thesis and the live constellation.
2. `/student` — Maya's check-in, the 17-minute orbit, the twin's reasoning.
3. Start the repair mission — answer `1/4`, watch the trap get named, move through transfer to reflection.
4. Completion — mastery and block severity move.
5. `/student/insights` — calibration: predicted vs. evidence.
6. `/teacher` — the shared cluster, the generated lesson, the privacy boundary.
7. `/method` — *a learning system is a model, not a feature list.*

Optional: toggle dyslexia-friendly type, larger text, high contrast, and read-aloud mid-session. The same lesson re-renders.

---

## Likely questions

**Is this just a chatbot?**
No. The planner, mastery update, misconception clustering, illumination, and calibration are deterministic. The chat is one surface over the twin, and the twin changes the plan.

**What happens without an API key?**
The demo runs on curated offline scripts. Live AI is an enhancement, not a dependency.

**How is this accessible beyond a settings page?**
Settings change the rendering of the same concept and feed the planner. A low-bandwidth student gets a text-first orbit; a dyslexic student gets Atkinson Hyperlegible, wider spacing, and read-aloud; the difficulty is not lowered.

**Where is the teacher's line?**
Ground Control aggregates clusters and wellbeing signals. It never shows transcripts or reflections. The student owns the conversation.

**What is next?**
A teacher-authored misconception library, a consent-based guardian view, and an SIS/LMS integration. The data layer is already shaped for multiple students and classes.

---

## One-sentence pitch

> Kepler is a learning system that builds a living twin of each student — what they know, how they learn, what their day can hold — and uses it to plan, teach, and repair misconceptions without turning them into a dashboard.
