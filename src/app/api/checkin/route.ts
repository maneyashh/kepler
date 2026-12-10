import { NextResponse } from "next/server";
import { z } from "zod";
import { mutateDB } from "@/lib/db";
import { planDay } from "@/lib/twin-engine";
import { nowISO, todayKey } from "@/lib/utils";

const schema = z.object({
  studentId: z.string().min(1),
  energy: z.number().int().min(1).max(5),
  stress: z.number().int().min(1).max(5),
  availableMinutes: z.number().int().min(5).max(120),
  note: z.string().max(280).optional(),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    const result = await mutateDB((db) => {
      const student = db.students.find((item) => item.id === body.studentId);
      if (!student) throw new Error("Student not found.");
      student.wellbeing = {
        energy: body.energy,
        stress: body.stress,
        availableMinutes: body.availableMinutes,
        lastCheckIn: nowISO(),
        note: body.note,
      };
      const today = todayKey();
      const point = student.history.find((item) => item.date === today);
      if (point) point.energy = body.energy;
      else
        student.history.push({
          date: today,
          minutes: 0,
          illumination: student.twin.illumination,
          energy: body.energy,
          focus: 60,
        });
      const plan = planDay(student);
      db.plans[student.id] = plan;
      return { student, plan };
    });
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Invalid check-in." },
      { status: 400 },
    );
  }
}
