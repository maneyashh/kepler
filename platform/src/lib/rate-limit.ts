import "server-only";
import { createHash } from "node:crypto";
import { sql } from "drizzle-orm";
import { db, ready } from "@/lib/db";

/**
 * Database-backed rate limiting. A single process cannot keep counters in
 * memory on a serverless host, so every bucket lives in Postgres. Callers only
 * need a stable key; IPs and emails are hashed before they reach the table.
 */

type Row = { count: number | string; reset_at: Date | string };
type ExecuteResult = { rows?: Row[] };

export type RateLimitState = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
};

const OPEN: RateLimitState = { allowed: true, remaining: Number.MAX_SAFE_INTEGER, retryAfterSeconds: 0 };

function digest(value: string) {
  return createHash("sha256").update(value).digest("hex").slice(0, 40);
}

/** A non-identifying bucket key. Never store the raw IP or email. */
export function rateKey(kind: string, value: string) {
  return `${kind}:${digest(value)}`;
}

export function clientKey(request: Request, kind = "ip") {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "local";
  return rateKey(`${kind}-ip`, ip);
}

function fromRow(row: Row | undefined, limit: number): RateLimitState {
  if (!row) return { allowed: true, remaining: limit, retryAfterSeconds: 0 };
  const count = Number(row.count);
  const resetAt = new Date(row.reset_at).getTime();
  const retryAfterSeconds = Math.max(1, Math.ceil((resetAt - Date.now()) / 1000));
  return {
    allowed: count < limit,
    remaining: Math.max(0, limit - count),
    retryAfterSeconds,
  };
}

/** Read the current bucket without spending an attempt. */
export async function rateLimitStatus(key: string, limit: number): Promise<RateLimitState> {
  try {
    await ready();
    const result = (await db.execute(sql`
      SELECT count, reset_at FROM rate_limits
      WHERE key = ${key} AND reset_at > now()
      LIMIT 1
    `)) as unknown as ExecuteResult;
    return fromRow(result.rows?.[0], limit);
  } catch (error) {
    console.error("rate limit read failed", error);
    return { ...OPEN, remaining: limit };
  }
}

/** Spend an attempt. Returns the state after the increment. */
export async function rateLimitHit(
  key: string,
  limit: number,
  windowSeconds: number,
): Promise<RateLimitState> {
  try {
    await ready();
    const result = (await db.execute(sql`
      INSERT INTO rate_limits (key, count, reset_at)
      VALUES (${key}, 1, now() + make_interval(secs => ${windowSeconds}))
      ON CONFLICT (key) DO UPDATE SET
        count = CASE
          WHEN rate_limits.reset_at <= now() THEN 1
          ELSE rate_limits.count + 1
        END,
        reset_at = CASE
          WHEN rate_limits.reset_at <= now() THEN now() + make_interval(secs => ${windowSeconds})
          ELSE rate_limits.reset_at
        END
      RETURNING count, reset_at
    `)) as unknown as ExecuteResult;
    const state = fromRow(result.rows?.[0], limit);
    // Occasional opportunistic cleanup keeps the bucket table bounded without
    // needing a scheduler. A cleanup failure must not change the limit result.
    if (Math.random() < 0.02) {
      try {
        await db.execute(sql`DELETE FROM rate_limits WHERE reset_at < now() - interval '1 day'`);
      } catch (error) {
        console.error("rate limit cleanup failed", error);
      }
    }
    return state;
  } catch (error) {
    console.error("rate limit write failed", error);
    return { ...OPEN, remaining: limit };
  }
}

/** Clear a bucket after a proven-correct credential, such as a good login. */
export async function rateLimitClear(key: string) {
  try {
    await ready();
    await db.execute(sql`DELETE FROM rate_limits WHERE key = ${key}`);
  } catch (error) {
    console.error("rate limit clear failed", error);
  }
}
