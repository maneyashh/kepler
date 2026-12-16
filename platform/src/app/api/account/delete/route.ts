import { NextResponse } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db, ready, schema } from "@/lib/db";
import { destroySession, getCurrentUser, verifyPassword } from "@/lib/auth";
import { rateKey, rateLimitClear, rateLimitHit, rateLimitStatus } from "@/lib/rate-limit";

const schemaBody = z.object({
  password: z.string().min(1),
  confirmation: z.literal("DELETE"),
});

const DELETE_LIMIT = 5;
const WINDOW_SECONDS = 60 * 60;

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }

  const bucket = rateKey("delete-account", user.id);
  const state = await rateLimitStatus(bucket, DELETE_LIMIT);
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
    if (!rows[0] || !verifyPassword(body.password, rows[0].passwordHash)) {
      await rateLimitHit(bucket, DELETE_LIMIT, WINDOW_SECONDS);
      return NextResponse.json({ error: "Password is incorrect." }, { status: 401 });
    }

    // events historically had no cascade; remove them explicitly before the
    // user row. Everything else cascades from users. Hashed login/delete
    // buckets are cleared too, so no user-derived identifier is left behind.
    await Promise.all([
      db.delete(schema.events).where(eq(schema.events.userId, user.id)),
      rateLimitClear(rateKey("login-email", user.email)),
      rateLimitClear(rateKey("delete-account", user.id)),
      rateLimitClear(rateKey("password-change", user.id)),
    ]);
    await db.delete(schema.users).where(eq(schema.users.id, user.id));
    await destroySession();

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Type DELETE and enter your password to remove the account." },
        { status: 400 },
      );
    }
    console.error("account deletion failed", error);
    return NextResponse.json({ error: "Could not remove the account." }, { status: 500 });
  }
}
