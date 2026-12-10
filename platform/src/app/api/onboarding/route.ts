import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db, ready, schema } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

const schemaBody = z.object({
  grade: z.coerce.number().int().refine((value) => value === 9 || value === 10),
  examDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
  settings: z.object({
    dyslexia: z.boolean(),
    readAloud: z.boolean(),
    highContrast: z.boolean(),
    reduceMotion: z.boolean(),
    lowBandwidth: z.boolean(),
    largeText: z.boolean(),
    language: z.enum(["en", "hi"]),
  }),
});

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  try {
    const body = schemaBody.parse(await request.json());
    await ready();
    await db
      .update(schema.users)
      .set({ grade: body.grade, examDate: body.examDate ?? null, onboarded: true })
      .where(eq(schema.users.id, user.id));
    await db
      .insert(schema.settings)
      .values({ userId: user.id, ...body.settings })
      .onConflictDoUpdate({ target: schema.settings.userId, set: body.settings });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not save onboarding." }, { status: 400 });
  }
}
