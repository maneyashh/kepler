import { NextResponse } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db, ready, schema } from "@/lib/db";
import { createSession, getCurrentUser, hashPassword, verifyPassword } from "@/lib/auth";
import { rateKey, rateLimitClear, rateLimitHit } from "@/lib/rate-limit";

const schemaBody = z
  .object({
    currentPassword: z.string().min(1).max(200),
    newPassword: z.string().min(8).max(120),
  })
  .refine((value) => value.newPassword !== value.currentPassword, {
    message: "Choose a password you have not used here.",
  });

const LIMIT = 5;
const WINDOW_SECONDS = 60 * 60;

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }

  const bucket = rateKey("password-change", user.id);
  const state = await rateLimitHit(bucket, LIMIT, WINDOW_SECONDS);
  if (!state.allowed) {
    return NextResponse.json(
      { error: "Too many password attempts. Try again later." },
      { status: 429, headers: { "Retry-After": String(state.retryAfterSeconds) } },
    );
  }

  try {
    const body = schemaBody.parse(await request.json());
    await ready();

    const rows = await db
      .select({ passwordHash: schema.users.passwordHash })
      .from(schema.users)
      .where(eq(schema.users.id, user.id))
      .limit(1);
    if (!rows[0] || !verifyPassword(body.currentPassword, rows[0].passwordHash)) {
      return NextResponse.json({ error: "Current password is incorrect." }, { status: 401 });
    }

    await db
      .update(schema.users)
      .set({ passwordHash: hashPassword(body.newPassword) })
      .where(eq(schema.users.id, user.id));
    // Revoke every existing session, including a session an attacker may hold,
    // then issue a fresh cookie to this device.
    await db.delete(schema.authSessions).where(eq(schema.authSessions.userId, user.id));
    await createSession(user.id);
    await rateLimitClear(bucket);

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.issues[0]?.message ?? "Check the passwords and try again." },
        { status: 400 },
      );
    }
    console.error("password change failed", error);
    return NextResponse.json({ error: "Could not change the password." }, { status: 500 });
  }
}
