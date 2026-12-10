import { NextResponse } from "next/server";
import { z } from "zod";
import { generateJSON } from "@/lib/ai";
import { getDB, mutateDB } from "@/lib/db";
import { getConcept } from "@/lib/curriculum";
import { clusterMisconceptions } from "@/lib/twin-engine";
import { nowISO, uid } from "@/lib/utils";

const requestSchema = z.object({ misconceptionId: z.string().min(1) });

const lessonSchema = z.object({
  title: z.string().min(1).max(120),
  duration: z.number().min(5).max(20),
  objective: z.string().min(1).max(240),
  steps: z
    .array(
      z.object({
        title: z.string().min(1).max(80),
        detail: z.string().min(1).max(400),
        minutes: z.number().min(1).max(10),
      }),
    )
    .min(3)
    .max(5),
  check: z.string().min(1).max(300),
  rationale: z.string().min(1).max(400),
});

export async function POST(request: Request) {
  try {
    const body = requestSchema.parse(await request.json());
    const db = await getDB();
    const clusters = clusterMisconceptions(db.students);
    const cluster = clusters.find((item) => item.id === body.misconceptionId);
    if (!cluster) throw new Error("Misconception cluster not found.");
    const concept = getConcept(cluster.conceptId);

    let lesson;
    try {
      lesson = await generateJSON(
        {
          system:
            "You are an instructional designer for a Grade 7 teacher. You design short, visual, misconception-first mini-lessons. You do not use generic advice. You are concrete, warm, and practical. Return only JSON.",
          prompt: `Design a 10-minute whole-class mini-lesson for this shared misconception.

Misconception: ${cluster.label}
What students believe: ${cluster.description}
Concept: ${concept.name} — ${concept.bigIdea}
Students affected: ${cluster.count} of ${db.class.studentIds.length}
Average severity: ${cluster.severity}/100
Grade: 7

The lesson must:
- surface the misconception before correcting it
- use one concrete visual or physical example
- include a transfer check students answer individually
- fit in 10 minutes, with 3-4 steps
- avoid shaming students who hold the misconception

Return JSON with title, duration (number), objective, steps (array of title, detail, minutes), check, rationale.`,
          temperature: 0.5,
          maxTokens: 1100,
        },
        lessonSchema,
      );
    } catch {
      lesson = {
        title: `The trap behind "${cluster.label}"`,
        duration: 10,
        objective: `Help students replace "${cluster.label}" with a model they can explain.`,
        steps: [
          {
            title: "Surface the trap",
            detail: `Ask students to vote on a case where the misconception feels right. Do not reveal the answer yet. Let them commit to a prediction.`,
            minutes: 2,
          },
          {
            title: "See the pieces",
            detail: `Draw or project ${concept.name.toLowerCase()} side by side. Keep the whole the same and change only the number of equal pieces. Ask: which single piece is bigger?`,
            minutes: 4,
          },
          {
            title: "Name the model",
            detail: `Students say the rule in their own words, then compare it to their first prediction. The goal is a model, not a correction.`,
            minutes: 2,
          },
          {
            title: "Transfer",
            detail: `Give one new example with different numbers. Students answer individually so you can see who still needs the visual.`,
            minutes: 2,
          },
        ],
        check: `Ask: "Which is larger, 2/5 or 2/3? Explain using the size of the pieces." Look for reasoning about piece size, not just the answer.`,
        rationale: `${cluster.count} students share this misconception. A short, visual confrontation is more efficient than re-teaching the whole unit.`,
      };
    }

    const generated = {
      id: uid("lesson"),
      misconceptionId: cluster.id,
      ...lesson,
      createdAt: nowISO(),
    };

    await mutateDB((database) => {
      database.lessons = database.lessons.filter(
        (item) => item.misconceptionId !== cluster.id,
      );
      database.lessons.unshift(generated);
    });

    return NextResponse.json({ ok: true, lesson: generated, cluster });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Could not build lesson." },
      { status: 400 },
    );
  }
}
