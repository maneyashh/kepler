import { NextResponse } from "next/server";
import { z } from "zod";
import { mutateDB } from "@/lib/db";
import { planDay } from "@/lib/twin-engine";

const schema = z.object({ studentId: z.string().min(1) });

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    const plan = await mutateDB((db) => {
      const student = db.students.find((item) => item.id === body.studentId);
      if (!student) throw new Error("Student not found.");
      const next = planDay(student);
      db.plans[student.id] = next;
      return next;
    });
    return NextResponse.json({ ok: true, plan });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Could not replan." },
      { status: 400 },
    );
  }
}
