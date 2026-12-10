import { NextResponse } from "next/server";
import { z } from "zod";
import { mutateDB } from "@/lib/db";
import { applyObservation } from "@/lib/twin-engine";
import { nowISO } from "@/lib/utils";

const schema = z.object({
  confidence: z.number().int().min(1).max(5),
  takeaway: z.string().min(1).max(280),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const body = schema.parse(await request.json());
    const result = await mutateDB((db) => {
      const session = db.sessions.find((item) => item.id === id);
      if (!session) throw new Error("Session not found.");
      if (session.completedAt) {
        const existingStudent = db.students.find((item) => item.id === session.studentId);
        return { session, student: existingStudent, plan: db.plans[session.studentId] };
      }
      const student = db.students.find((item) => item.id === session.studentId);
      if (!student) throw new Error("Student not found.");

      const updated = applyObservation(student, {
        conceptId: session.conceptId,
        signal: session.lastSignal ?? 0.55,
        confidence: body.confidence,
        misconceptionId: session.misconceptionId ?? null,
        minutes: session.mission.minutes,
      });

      session.completedAt = nowISO();
      session.reflection = {
        confidence: body.confidence,
        takeaway: body.takeaway,
        submittedAt: nowISO(),
      };
      session.masteryAfter = updated.twin.mastery[session.conceptId]?.score ?? null;

      const index = db.students.findIndex((item) => item.id === updated.id);
      if (index >= 0) db.students[index] = updated;
      const plan = db.plans[updated.id];
      if (plan) {
        const mission = plan.missions.find((item) => item.id === session.missionId);
        if (mission) mission.status = "done";
      }
      return { session, student: updated, plan };
    });
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Could not complete orbit." },
      { status: 400 },
    );
  }
}
