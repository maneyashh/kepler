# 60-second walkthrough

A single continuous screen recording. No slides. The product is the argument.

| Time | Screen | Say |
| --- | --- | --- |
| 0:00 | `/` | “Every mind has its own orbit. Kepler builds a living twin of the learner — with Pip, a sky fox who explains the app and rides along.” |
| 0:07 | `/student` | Pip’s first-run tour highlights each part of the page: check-in, missions, sky, tricky stars, growth. “Pip explains the system in the student’s own language.” |
| 0:17 | Mission cards | “Maya has 25 minutes, low energy, high stress, and a fractions check-in in six days. The twin built a 17-minute orbit — and tells you why.” |
| 0:24 | Check-in | “If her day changes, one check-in replans the orbit.” Open and close the panel. |
| 0:30 | Session | “This is a repair mission. She thinks 1/4 is bigger than 1/3 because 4 is bigger than 3.” Type `1/4`. |
| 0:38 | Fraction visual | “The tutor doesn't mark it wrong. It names the model and shows the same whole cut into different pieces.” Type the reasoning, then the transfer answer. |
| 0:47 | Completion | “Mastery moves. The misconception weakens. Her reflection is kept — and the twin already replanned tomorrow.” |
| 0:52 | `/student/insights` | “Calibration compares what she predicted with what the evidence showed.” |
| 0:56 | `/teacher` | “Ground Control sees the pattern, not the transcript: six of eight students share the same block, and one lesson could shift the cluster.” |
| 0:59 | `/method` | “A learning system is a model, not a feature list.” |

## Recording notes

- 1440×900, browser zoom 100%, no bookmarks bar.
- Reset the demo first: **Ground Control → Reset demo data**, or `POST /api/demo/reset`.
- Pre-warm the AI once so the first tutor turn is fast.
- Keep the cursor still while text streams. Cut dead air; do not speed up the reading.
- End on the method line, not on a dashboard.

## If AI is slow or offline

The demo falls back to curated scripts. Nothing on screen changes; the tutor still names the misconception and moves through the phases. Do not apologize for it — the deterministic core is the point.
