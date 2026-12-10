import { NextResponse } from "next/server";
import { z } from "zod";
import { mutateDB } from "@/lib/db";
import { getConcept } from "@/lib/curriculum";
import { createSession } from "@/lib/tutor";
import type { Mission } from "@/lib/types";

const schema = z.object({
  studentId: z.string().min(1),
  conceptId: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    const session = await mutateDB((db) => {
      const student = db.students.find((item) => item.id === body.studentId);
      if (!student) throw new Error("Student not found.");
      const concept = getConcept(body.conceptId);
      const misconception = student.twin.misconceptions.find(
        (item) => item.conceptId === concept.id && item.status !== "repaired",
      );
      const mastery = student.twin.mastery[concept.id]?.score ?? 0;
      const type: Mission["type"] = misconception
        ? "repair"
        : mastery < 55
          ? "strengthen"
          : "retrieve";
      const mission: Mission = {
        id: `${student.id}-${Date.now()}-concept-${concept.id}`,
        conceptId: concept.id,
        type,
        title: misconception ? `Repair: ${concept.name}` : `Explore: ${concept.name}`,
        objective: concept.bigIdea,
        minutes: student.wellbeing.energy <= 2 ? 6 : 8,
        rationale: misconception
          ? `You chose this star from the sky. The twin will start from the block it found underneath it.`
          : `You chose this star from the sky. The twin will meet you at your current model and move one step.`,
        status: "active",
        gain: misconception ? Math.round(misconception.severity * 0.55) : 16,
        mode:
          student.wellbeing.energy <= 2 || student.accessibility.dyslexiaFont
            ? "visual"
            : "mixed",
      };
      const created = createSession(student, mission);
      db.sessions.push(created);
      return created;
    });
    return NextResponse.json({ ok: true, session });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Could not start mission." },
      { status: 400 },
    );
  }
}
