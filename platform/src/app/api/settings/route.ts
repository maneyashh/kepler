import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db, ready, schema } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

const schemaBody = z.object({
  dyslexia: z.boolean(),
  readAloud: z.boolean(),
  highContrast: z.boolean(),
  reduceMotion: z.boolean(),
  lowBandwidth: z.boolean(),
  largeText: z.boolean(),
  language: z.enum(["en", "hi"]),
});

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ settings: null });
  await ready();
  const rows = await db
    .select()
    .from(schema.settings)
    .where(eq(schema.settings.userId, user.id))
    .limit(1);
  const row = rows[0];
  return NextResponse.json({
    settings: row
      ? {
          dyslexia: row.dyslexia,
          readAloud: row.readAloud,
          highContrast: row.highContrast,
          reduceMotion: row.reduceMotion,
          lowBandwidth: row.lowBandwidth,
          largeText: row.largeText,
          language: row.language,
        }
      : null,
  });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ ok: true });
  const body = schemaBody.parse(await request.json());
  await ready();
  await db
    .insert(schema.settings)
    .values({ userId: user.id, ...body })
    .onConflictDoUpdate({ target: schema.settings.userId, set: body });
  return NextResponse.json({ ok: true });
}
