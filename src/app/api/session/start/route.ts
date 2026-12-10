import { NextResponse } from "next/server";
import { z } from "zod";
import { mutateDB } from "@/lib/db";
import { createSession } from "@/lib/tutor";

const schema = z.object({
  studentId: z.string().min(1),
  missionId: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    const session = await mutateDB((db) => {
      const student = db.students.find((item) => item.id === body.studentId);
      if (!student) throw new Error("Student not found.");
      const plan = db.plans[student.id];
      const mission = plan?.missions.find((item) => item.id === body.missionId);
      if (!mission) throw new Error("Mission not found. Replan today's orbit.");
      const created = createSession(student, mission);
      db.sessions.push(created);
      if (plan) {
        const stored = plan.missions.find((item) => item.id === mission.id);
        if (stored) stored.status = "active";
      }
      return created;
    });
    return NextResponse.json({ ok: true, session });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Could not start session." },
      { status: 400 },
    );
  }
}
