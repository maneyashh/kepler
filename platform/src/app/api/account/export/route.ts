import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db, ready, schema } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

/**
 * Download everything Kepler stores about the signed-in student. The export is
 * generated on demand and never cached, so a stale copy cannot be served.
 */
export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }

  await ready();
  const [profiles, settingRows, consentRows, masteryRows, runRows, attemptRows, paperRows, eventRows] =
    await Promise.all([
      db
        .select({
          id: schema.users.id,
          email: schema.users.email,
          name: schema.users.name,
          grade: schema.users.grade,
          examDate: schema.users.examDate,
          onboarded: schema.users.onboarded,
          createdAt: schema.users.createdAt,
        })
        .from(schema.users)
        .where(eq(schema.users.id, user.id))
        .limit(1),
      db.select().from(schema.settings).where(eq(schema.settings.userId, user.id)),
      db.select().from(schema.consents).where(eq(schema.consents.userId, user.id)),
      db.select().from(schema.mastery).where(eq(schema.mastery.userId, user.id)),
      db.select().from(schema.runs).where(eq(schema.runs.userId, user.id)),
      db
        .select()
        .from(schema.attempts)
        .where(eq(schema.attempts.userId, user.id))
        .orderBy(desc(schema.attempts.createdAt)),
      db
        .select()
        .from(schema.paperAttempts)
        .where(eq(schema.paperAttempts.userId, user.id))
        .orderBy(desc(schema.paperAttempts.startedAt)),
      db
        .select()
        .from(schema.events)
        .where(eq(schema.events.userId, user.id))
        .orderBy(desc(schema.events.createdAt)),
    ]);

  const profile = profiles[0];
  if (!profile) {
    return NextResponse.json({ error: "Account not found." }, { status: 404 });
  }

  const payload = {
    format: "kepler-account-export",
    version: 1,
    exportedAt: new Date().toISOString(),
    note: "This file contains your Kepler account and learning history. Keep it private.",
    account: profile,
    settings: settingRows[0] ?? null,
    consents: consentRows,
    mastery: masteryRows,
    practiceRuns: runRows,
    answers: attemptRows,
    paperAttempts: paperRows,
    activity: eventRows,
  };

  return new NextResponse(JSON.stringify(payload, null, 2), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "content-disposition": `attachment; filename="kepler-account-${new Date()
        .toISOString()
        .slice(0, 10)}.json"`,
      "cache-control": "no-store",
    },
  });
}
