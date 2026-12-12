import { and, desc, eq, inArray } from "drizzle-orm";
import { db, ready, schema } from "@/lib/db";
import { newId, clamp } from "@/lib/utils";
import { conceptsForGrade, type Concept, type ContentItem, type Grade } from "@/content";
import { verifyItem } from "@/lib/math/verify";

export type MasteryRow = typeof schema.mastery.$inferSelect;

export type MasteryView = MasteryRow & {
  concept: Concept;
  status: string;
  percent: number;
};

const DAY = 86_400_000;

export function masteryStatus(row: MasteryRow | undefined) {
  if (!row || row.evidence === 0) return "Not started";
  if (row.estimate < 0.3) return "Needs repair";
  if (row.estimate < 0.6) return "Learning";
  if (row.estimate < 0.8) return "Practising";
  return "Secure";
}

function reviewIntervalDays(estimate: number, streak: number) {
  let base = 1;
  if (estimate >= 0.9) base = 14;
  else if (estimate >= 0.8) base = 8;
  else if (estimate >= 0.7) base = 5;
  else if (estimate >= 0.55) base = 3;
  else if (estimate >= 0.4) base = 2;
  if (streak >= 4) base += 7;
  else if (streak >= 2) base += 3;
  return Math.min(base, 30);
}

export async function getMasteryRows(userId: string) {
  await ready();
  return db.select().from(schema.mastery).where(eq(schema.mastery.userId, userId));
}

export async function getMasteryMap(userId: string) {
  const rows = await getMasteryRows(userId);
  return new Map(rows.map((row) => [row.conceptId, row]));
}

export async function getMasteryForGrade(userId: string, grade: Grade): Promise<MasteryView[]> {
  const map = await getMasteryMap(userId);
  return conceptsForGrade(grade)
    .map((concept) => {
      const row = map.get(concept.id) ?? {
        userId,
        conceptId: concept.id,
        estimate: 0.15,
        confidence: 0,
        evidence: 0,
        hints: 0,
        correct: 0,
        streak: 0,
        lastSeen: null,
        nextReview: null,
      };
      return {
        ...row,
        concept,
        status: masteryStatus(row as MasteryRow),
        percent: Math.round(row.estimate * 100),
      };
    })
    .sort((a, b) => a.concept.chapterNo - b.concept.chapterNo);
}

export async function getChapterMastery(userId: string, grade: Grade) {
  const mastery = await getMasteryForGrade(userId, grade);
  const chaptersMap = new Map<string, MasteryView[]>();
  for (const row of mastery) {
    const rows = chaptersMap.get(row.concept.chapterId) ?? [];
    rows.push(row);
    chaptersMap.set(row.concept.chapterId, rows);
  }
  return { mastery, chaptersMap };
}

export async function recordAttempt(input: {
  userId: string;
  runId: string | null;
  item: ContentItem;
  concept: Concept;
  answer: string;
  hints: number;
  ms: number;
}) {
  await ready();
  const result = verifyItem(input.item, input.answer);
  const rows = await db
    .select()
    .from(schema.mastery)
    .where(
      and(
        eq(schema.mastery.userId, input.userId),
        eq(schema.mastery.conceptId, input.concept.id),
      ),
    )
    .limit(1);
  const previous = rows[0];

  const evidence = (previous?.evidence ?? 0) + 1;
  const hintsTotal = (previous?.hints ?? 0) + input.hints;
  const correctTotal = (previous?.correct ?? 0) + (result.correct ? 1 : 0);
  const streak = result.correct ? (previous?.streak ?? 0) + 1 : 0;
  const estimateBefore = previous?.estimate ?? 0.15;

  const alpha = Math.max(0.08, 0.34 - (evidence - 1) * 0.025);
  const hintFactor = result.correct ? Math.pow(0.6, input.hints) : 1;
  const delta = result.correct ? 1 - estimateBefore : -estimateBefore;
  const estimate = clamp(estimateBefore + alpha * delta * hintFactor, 0.02, 0.99);
  const confidence = Math.min(1, evidence / 8);

  const now = new Date();
  const nextReview = result.correct
    ? new Date(now.getTime() + reviewIntervalDays(estimate, streak) * DAY)
    : new Date(now.getTime() + DAY);

  if (previous) {
    await db
      .update(schema.mastery)
      .set({
        estimate,
        confidence,
        evidence,
        hints: hintsTotal,
        correct: correctTotal,
        streak,
        lastSeen: now,
        nextReview,
      })
      .where(
        and(
          eq(schema.mastery.userId, input.userId),
          eq(schema.mastery.conceptId, input.concept.id),
        ),
      );
  } else {
    await db.insert(schema.mastery).values({
      userId: input.userId,
      conceptId: input.concept.id,
      estimate,
      confidence,
      evidence,
      hints: hintsTotal,
      correct: correctTotal,
      streak,
      lastSeen: now,
      nextReview,
    });
  }

  await db.insert(schema.attempts).values({
    id: newId("att"),
    userId: input.userId,
    runId: input.runId,
    conceptId: input.concept.id,
    itemId: input.item.id,
    answer: input.answer.slice(0, 500),
    correct: result.correct,
    hints: input.hints,
    ms: Math.round(input.ms),
  });

  return {
    ...result,
    solution: input.item.solution,
    misconception: input.item.misconception ?? null,
    estimateBefore,
    estimateAfter: estimate,
    nextReview,
  };
}

export async function recentAttempts(userId: string, limit = 12) {
  await ready();
  return db
    .select()
    .from(schema.attempts)
    .where(eq(schema.attempts.userId, userId))
    .orderBy(desc(schema.attempts.createdAt))
    .limit(limit);
}

export type ActivityEvent = typeof schema.events.$inferSelect;

export async function logEvent(
  userId: string,
  type: string,
  meta: Record<string, unknown> = {},
) {
  await ready();
  await db.insert(schema.events).values({
    id: newId("evt"),
    userId,
    type,
    meta,
  });
}

export async function getEvents(userId: string, limit = 500): Promise<ActivityEvent[]> {
  await ready();
  return db
    .select()
    .from(schema.events)
    .where(eq(schema.events.userId, userId))
    .orderBy(desc(schema.events.createdAt))
    .limit(limit);
}

/**
 * Every practice question the student has already been served, solved or
 * revealed, mapped to the most recent timestamp. The selector uses this to
 * hand out unseen questions first and only recycle the oldest ones once the
 * chapter bank is exhausted.
 */
export async function getPracticeSeen(userId: string): Promise<Map<string, number>> {
  await ready();
  const rows = await db
    .select()
    .from(schema.events)
    .where(
      and(
        eq(schema.events.userId, userId),
        inArray(schema.events.type, ["practice_dealt", "practice_solved", "practice_revealed"]),
      ),
    )
    .orderBy(desc(schema.events.createdAt))
    .limit(3000);

  const seen = new Map<string, number>();
  for (const row of rows) {
    const meta = (row.meta ?? {}) as Record<string, unknown>;
    const at = new Date(row.createdAt).getTime();
    const ids: string[] = [];
    if (typeof meta.itemId === "string") ids.push(meta.itemId);
    if (Array.isArray(meta.itemIds)) {
      for (const id of meta.itemIds) if (typeof id === "string") ids.push(id);
    }
    for (const id of ids) {
      if (!seen.has(id)) seen.set(id, at);
    }
  }
  return seen;
}

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
