import { NextResponse } from "next/server";
import { and, desc, eq } from "drizzle-orm";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { db, ready, schema } from "@/lib/db";
import { newId } from "@/lib/utils";
import { getPaperCatalog, getPaperMeta, buildPaper, publicPaper, paperMarkingScheme } from "@/lib/papers";
import { logEvent } from "@/lib/engine";
import type { Grade } from "@/content";

const bodySchema = z.object({
  action: z.enum(["start", "state", "save", "submit"]),
  paperId: z.string().optional(),
  attemptId: z.string().optional(),
  answers: z.record(z.string(), z.string().max(4000)).optional(),
  auto: z.boolean().optional(),
});

type Attempt = typeof schema.paperAttempts.$inferSelect;

function publicAttempt(attempt: Attempt) {
  return {
    id: attempt.id,
    paperId: attempt.paperId,
    state: attempt.state,
    startedAt: attempt.startedAt.toISOString(),
    readingEndsAt: attempt.readingEndsAt.toISOString(),
    writingEndsAt: attempt.writingEndsAt.toISOString(),
    submittedAt: attempt.submittedAt?.toISOString() ?? null,
    answers: attempt.answers ?? {},
  };
}

async function findAttempt(userId: string, attemptId: string) {
  const rows = await db
    .select()
    .from(schema.paperAttempts)
    .where(
      and(eq(schema.paperAttempts.id, attemptId), eq(schema.paperAttempts.userId, userId)),
    )
    .limit(1);
  return rows[0] ?? null;
}

async function expireIfNeeded(attempt: Attempt) {
  if (attempt.state !== "active") return attempt;
  if (Date.now() < attempt.writingEndsAt.getTime()) return attempt;
  const [updated] = await db
    .update(schema.paperAttempts)
    .set({ state: "expired", submittedAt: new Date() })
    .where(eq(schema.paperAttempts.id, attempt.id))
    .returning();
  return updated ?? { ...attempt, state: "expired", submittedAt: new Date() };
}

function gradeObjective(paperId: string, answers: Record<string, string>) {
  const paper = buildPaper(paperId);
  if (!paper) return { correct: 0, total: 0, marks: 0, totalMarks: 0 };
  let correct = 0;
  let total = 0;
  let marks = 0;
  let totalMarks = 0;
  for (const section of paper.sections) {
    for (const item of section.items) {
      if (!item.options?.length) continue;
      total += 1;
      totalMarks += item.marks;
      const given = (answers[item.id] ?? "").trim();
      if (given && given === item.answer.trim()) {
        correct += 1;
        marks += item.marks;
      }
    }
  }
  return { correct, total, marks, totalMarks };
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  const grade = (user.grade === 10 ? 10 : 9) as Grade;
  return NextResponse.json({ papers: getPaperCatalog(grade) });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  try {
    const body = bodySchema.parse(await request.json());
    const grade = (user.grade === 10 ? 10 : 9) as Grade;

    if (body.action === "start") {
      if (!body.paperId) {
        return NextResponse.json({ error: "Choose a paper first." }, { status: 400 });
      }
      const meta = getPaperMeta(body.paperId);
      if (!meta || meta.grade !== grade) {
        return NextResponse.json({ error: "Paper not found." }, { status: 404 });
      }
      const paper = buildPaper(meta.id);
      if (!paper) return NextResponse.json({ error: "Paper not found." }, { status: 404 });

      await ready();
      const [active] = await db
        .select()
        .from(schema.paperAttempts)
        .where(
          and(
            eq(schema.paperAttempts.userId, user.id),
            eq(schema.paperAttempts.paperId, meta.id),
            eq(schema.paperAttempts.state, "active"),
          ),
        )
        .orderBy(desc(schema.paperAttempts.startedAt))
        .limit(1);

      if (active) {
        const current = await expireIfNeeded(active);
        if (current.state === "active") {
          return NextResponse.json({
            attempt: publicAttempt(current),
            paper: publicPaper(paper),
            serverNow: Date.now(),
            locked: false,
          });
        }
        return NextResponse.json({
          attempt: publicAttempt(current),
          paper: null,
          serverNow: Date.now(),
          locked: true,
        });
      }

      const now = new Date();
      const readingEndsAt = new Date(now.getTime() + meta.readingMinutes * 60_000);
      const writingEndsAt = new Date(
        readingEndsAt.getTime() + meta.writingMinutes * 60_000,
      );
      const [created] = await db
        .insert(schema.paperAttempts)
        .values({
          id: newId("paper"),
          userId: user.id,
          paperId: meta.id,
          startedAt: now,
          readingEndsAt,
          writingEndsAt,
          state: "active",
          answers: {},
        })
        .returning();
      return NextResponse.json({
        attempt: publicAttempt(created),
        paper: publicPaper(paper),
        serverNow: Date.now(),
        locked: false,
      });
    }

    if (!body.attemptId) {
      return NextResponse.json({ error: "Attempt not found." }, { status: 400 });
    }
    const attempt = await findAttempt(user.id, body.attemptId);
    if (!attempt) return NextResponse.json({ error: "Attempt not found." }, { status: 404 });
    const current = await expireIfNeeded(attempt);
    const meta = getPaperMeta(current.paperId);
    const paper = meta ? buildPaper(meta.id) : null;

    if (body.action === "state") {
      if (!paper) return NextResponse.json({ error: "Paper not found." }, { status: 404 });
      if (current.state === "expired") {
        return NextResponse.json({
          attempt: publicAttempt(current),
          paper: null,
          serverNow: Date.now(),
          locked: true,
        });
      }
      if (current.state === "submitted") {
        const answers = (current.answers ?? {}) as Record<string, string>;
        return NextResponse.json({
          attempt: publicAttempt(current),
          paper: null,
          serverNow: Date.now(),
          locked: false,
          submitted: true,
          objective: gradeObjective(current.paperId, answers),
          markingScheme: paperMarkingScheme(paper),
        });
      }
      return NextResponse.json({
        attempt: publicAttempt(current),
        paper: publicPaper(paper),
        serverNow: Date.now(),
        locked: false,
      });
    }

    if (body.action === "save") {
      if (current.state !== "active") {
        return NextResponse.json({
          attempt: publicAttempt(current),
          serverNow: Date.now(),
          locked: current.state === "expired",
        });
      }
      const answers = { ...(current.answers ?? {}), ...(body.answers ?? {}) };
      const [updated] = await db
        .update(schema.paperAttempts)
        .set({ answers })
        .where(eq(schema.paperAttempts.id, current.id))
        .returning();
      return NextResponse.json({
        attempt: publicAttempt(updated),
        serverNow: Date.now(),
        locked: false,
      });
    }

    // submit
    const answers = { ...(current.answers ?? {}), ...(body.answers ?? {}) };
    const expired = current.state === "active" && Date.now() >= current.writingEndsAt.getTime();
    const nextState = current.state === "expired" || expired ? "expired" : "submitted";
    const [updated] = await db
      .update(schema.paperAttempts)
      .set({
        answers,
        state: nextState,
        submittedAt: current.submittedAt ?? new Date(),
      })
      .where(eq(schema.paperAttempts.id, current.id))
      .returning();

    if (nextState === "submitted") {
      await logEvent(user.id, "paper_submitted", {
        paperId: current.paperId,
        title: meta?.title ?? "Sample paper",
        objective: gradeObjective(current.paperId, answers),
      });
    }

    return NextResponse.json({
      attempt: publicAttempt(updated),
      serverNow: Date.now(),
      locked: nextState === "expired",
      submitted: nextState === "submitted",
      objective: gradeObjective(current.paperId, answers),
      markingScheme:
        nextState === "submitted" && paper ? paperMarkingScheme(paper) : null,
    });
  } catch (error) {
    console.error("paper action failed", error);
    return NextResponse.json({ error: "Could not open that paper." }, { status: 400 });
  }
}
