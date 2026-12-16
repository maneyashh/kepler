import { NextResponse } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db, ready, schema } from "@/lib/db";
import { createSession, hashPassword } from "@/lib/auth";
import { clientKey, rateLimitHit } from "@/lib/rate-limit";
import { newId } from "@/lib/utils";

const schemaBody = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8).max(120),
  grade: z.coerce.number().int().refine((value) => value === 9 || value === 10, {
    message: "Choose Class 9 or Class 10.",
  }),
  guardianName: z.string().trim().min(2).max(80),
  guardianEmail: z.string().trim().toLowerCase().email(),
  consent: z.literal(true),
});

const SIGNUP_LIMIT = 60;
const SIGNUP_WINDOW_SECONDS = 60 * 60;

export async function POST(request: Request) {
  try {
    const body = schemaBody.parse(await request.json());

    const gate = await rateLimitHit(clientKey(request, "signup"), SIGNUP_LIMIT, SIGNUP_WINDOW_SECONDS);
    if (!gate.allowed) {
      return NextResponse.json(
        { error: "Too many accounts created from this connection. Try again later." },
        { status: 429, headers: { "Retry-After": String(gate.retryAfterSeconds) } },
      );
    }

    await ready();

    const existing = await db
      .select({ id: schema.users.id })
      .from(schema.users)
      .where(eq(schema.users.email, body.email))
      .limit(1);
    if (existing.length) {
      return NextResponse.json(
        { error: "That email already has a Kepler account. Try signing in." },
        { status: 409 },
      );
    }

    const userId = newId("usr");
    await db.insert(schema.users).values({
      id: userId,
      email: body.email,
      passwordHash: hashPassword(body.password),
      name: body.name,
      grade: body.grade,
      examDate: null,
      onboarded: true,
    });

    await db.insert(schema.settings).values({ userId });
    await db.insert(schema.consents).values({
      id: newId("con"),
      userId,
      guardianName: body.guardianName,
      guardianEmail: body.guardianEmail,
      version: "2026-01",
    });

    await createSession(userId);
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.issues[0]?.message ?? "Check the form and try again." },
        { status: 400 },
      );
    }
    console.error("signup failed", error);
    return NextResponse.json({ error: "Could not create the account." }, { status: 500 });
  }
}
