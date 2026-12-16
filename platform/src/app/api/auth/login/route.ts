import { NextResponse } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db, ready, schema } from "@/lib/db";
import { createSession, hashPassword, verifyPassword } from "@/lib/auth";
import {
  clientKey,
  rateKey,
  rateLimitClear,
  rateLimitHit,
  rateLimitStatus,
} from "@/lib/rate-limit";

const schemaBody = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1).max(200),
});

const IP_LIMIT = 100;
const EMAIL_LIMIT = 8;
const WINDOW_SECONDS = 15 * 60;

// A missing account must still pay the scrypt cost so response timing does not
// reveal which emails exist.
const DUMMY_HASH = hashPassword("kepler-not-a-real-account");

export async function POST(request: Request) {
  try {
    const body = schemaBody.parse(await request.json());

    const ipBucket = clientKey(request, "login");
    const emailBucket = rateKey("login-email", body.email);
    const [ipState, emailState] = await Promise.all([
      rateLimitStatus(ipBucket, IP_LIMIT),
      rateLimitStatus(emailBucket, EMAIL_LIMIT),
    ]);
    const blocked = !ipState.allowed ? ipState : !emailState.allowed ? emailState : null;
    if (blocked) {
      return NextResponse.json(
        { error: "Too many sign-in attempts. Try again in a few minutes." },
        { status: 429, headers: { "Retry-After": String(blocked.retryAfterSeconds) } },
      );
    }

    await ready();
    const rows = await db
      .select()
      .from(schema.users)
      .where(eq(schema.users.email, body.email))
      .limit(1);
    const user = rows[0];
    const valid = verifyPassword(body.password, user?.passwordHash ?? DUMMY_HASH);
    if (!user || !valid) {
      await Promise.all([
        rateLimitHit(ipBucket, IP_LIMIT, WINDOW_SECONDS),
        rateLimitHit(emailBucket, EMAIL_LIMIT, WINDOW_SECONDS),
      ]);
      return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    }

    await rateLimitClear(emailBucket);
    await createSession(user.id);
    return NextResponse.json({ ok: true, onboarded: user.onboarded });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });
    }
    console.error("login failed", error);
    return NextResponse.json({ error: "Could not sign in." }, { status: 500 });
  }
}
