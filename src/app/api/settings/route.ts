import { NextResponse } from "next/server";
import { z } from "zod";
import { mutateDB } from "@/lib/db";

const schema = z.object({
  studentId: z.string().min(1),
  settings: z.object({
    dyslexiaFont: z.boolean(),
    readAloud: z.boolean(),
    highContrast: z.boolean(),
    reduceMotion: z.boolean(),
    lowBandwidth: z.boolean(),
    largeText: z.boolean(),
    language: z.enum(["en", "es"]),
  }),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    const updated = await mutateDB((db) => {
      const student = db.students.find((item) => item.id === body.studentId);
      if (!student) throw new Error("Student not found.");
      student.accessibility = body.settings;
      student.language = body.settings.language;
      return student;
    });
    return NextResponse.json({ ok: true, accessibility: updated.accessibility });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Invalid request." },
      { status: 400 },
    );
  }
}
