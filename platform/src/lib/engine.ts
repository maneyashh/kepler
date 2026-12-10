import { and, eq, lte } from "drizzle-orm";
import { db, ready, schema } from "@/lib/db";
import { newId, clamp } from "@/lib/utils";
import {
  conceptsForGrade,
  getChapter,
  getConcept,
  getItem,
  type Concept,
  type ContentItem,
  type Grade,
} from "@/content";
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

export type PlanTask = {
  conceptId: string;
  kind: "review" | "repair" | "learn";
  title: string;
  chapterTitle: string;
  reason: string;
  minutes: number;
  estimate: number;
};

export async function buildPlan(userId: string, grade: Grade): Promise<PlanTask[]> {
  const rows = await getMasteryMap(userId);
  const all = conceptsForGrade(grade);
  const now = Date.now();

  const due = all
    .filter((concept) => {
      const row = rows.get(concept.id);
      return row?.nextReview && row.nextReview.getTime() <= now && row.evidence > 0;
    })
    .sort((a, b) => {
      const ra = rows.get(a.id)?.nextReview?.getTime() ?? 0;
      const rb = rows.get(b.id)?.nextReview?.getTime() ?? 0;
      return ra - rb;
    });

  const weak = all
    .filter((concept) => {
      const row = rows.get(concept.id);
      return row && row.evidence > 0 && row.estimate < 0.68 && !due.includes(concept);
    })
    .sort((a, b) => (rows.get(a.id)?.estimate ?? 0) - (rows.get(b.id)?.estimate ?? 0));

  const fresh = all
    .filter((concept) => {
      const row = rows.get(concept.id);
      return !row || row.evidence === 0;
    })
    .sort((a, b) => a.chapterNo - b.chapterNo);

  const tasks: PlanTask[] = [];

  for (const concept of due.slice(0, 1)) {
    const row = rows.get(concept.id)!;
    tasks.push({
      conceptId: concept.id,
      kind: "review",
      title: concept.title,
      chapterTitle: concept.chapterTitle,
      reason: "Due for retrieval — this is how it stays learned.",
      minutes: Math.min(concept.minutes, 10),
      estimate: row.estimate,
    });
  }

  for (const concept of weak.slice(0, 2)) {
    const row = rows.get(concept.id)!;
    tasks.push({
      conceptId: concept.id,
      kind: "repair",
      title: concept.title,
      chapterTitle: concept.chapterTitle,
      reason:
        row.estimate < 0.35
          ? "Shaky evidence — rebuild the idea before moving on."
          : "Close, but hints are still doing too much work.",
      minutes: concept.minutes,
      estimate: row.estimate,
    });
  }

  for (const concept of fresh) {
    if (tasks.length >= 3) break;
    tasks.push({
      conceptId: concept.id,
      kind: "learn",
      title: concept.title,
      chapterTitle: concept.chapterTitle,
      reason: "New concept, next in sequence.",
      minutes: concept.minutes,
      estimate: 0.15,
    });
  }

  return tasks.slice(0, 3);
}

export async function dueReviewConcepts(userId: string, grade: Grade) {
  const rows = await getMasteryMap(userId);
  const now = Date.now();
  return conceptsForGrade(grade).filter((concept) => {
    const row = rows.get(concept.id);
    return row?.nextReview && row.nextReview.getTime() <= now && row.evidence > 0;
  });
}

export async function startRun(
  userId: string,
  grade: Grade,
  kind: string,
  conceptId?: string,
  chapterId?: string,
) {
  await ready();
  let items: ContentItem[] = [];
  let runConceptId = conceptId ?? "review";

  if (kind === "review") {
    if (conceptId) {
      const concept = getConcept(conceptId);
      if (!concept || concept.grade !== grade) throw new Error("Concept not found.");
      runConceptId = concept.id;
      const ordered = [...concept.items].sort((a, b) => b.difficulty - a.difficulty);
      items = ordered.slice(0, 2);
    } else {
      const due = await dueReviewConcepts(userId, grade);
      for (const concept of due.slice(0, 4)) {
        const shuffled = [...concept.items].sort((a, b) => b.difficulty - a.difficulty);
        items.push(shuffled[0]);
      }
    }
    if (!items.length) {
      if (conceptId) {
        const concept = getConcept(conceptId);
        if (!concept) throw new Error("Concept not found.");
        items = concept.items.slice(0, 2);
        runConceptId = concept.id;
      } else {
        const concepts = conceptsForGrade(grade);
        items = concepts.slice(0, 3).map((concept) => concept.items[0]);
        runConceptId = "review";
      }
    }
  } else if (kind === "diagnose" && !conceptId) {
    const pool = (chapterId ? (getChapter(chapterId)?.concepts ?? []) : conceptsForGrade(grade))
      .filter((concept) => concept.grade === grade)
      .sort((a, b) => a.chapterNo - b.chapterNo || a.code.localeCompare(b.code));
    if (!pool.length) throw new Error("Nothing to diagnose.");
    const take = Math.min(8, pool.length);
    const stride = pool.length / take;
    items = Array.from({ length: take }, (_, position) => {
      const concept = pool[Math.floor(position * stride)];
      const sorted = [...concept.items].sort((a, b) => a.difficulty - b.difficulty);
      return sorted[Math.min(sorted.length - 1, Math.floor(sorted.length / 2))];
    });
    runConceptId = chapterId ? `diagnostic:${chapterId}` : "diagnostic";
  } else {
    const concept = conceptId ? getConcept(conceptId) : undefined;
    if (!concept || concept.grade !== grade) throw new Error("Concept not found.");
    runConceptId = concept.id;
    if (kind === "diagnose") {
      const sorted = [...concept.items].sort((a, b) => a.difficulty - b.difficulty);
      const picks = [0, Math.floor(sorted.length / 2), sorted.length - 1];
      items = [...new Set(picks)].map((index) => sorted[index]);
    } else {
      items = [...concept.items];
    }
  }

  const run = {
    id: newId("run"),
    userId,
    conceptId: runConceptId,
    kind,
    itemIds: items.map((item) => item.id),
    cursor: 0,
    correctCount: 0,
    hintsTotal: 0,
    state: "active",
    startedAt: new Date(),
    completedAt: null,
  };
  await db.insert(schema.runs).values(run);
  return { run, items };
}

export async function getRun(userId: string, runId: string) {
  await ready();
  const rows = await db
    .select()
    .from(schema.runs)
    .where(and(eq(schema.runs.id, runId), eq(schema.runs.userId, userId)))
    .limit(1);
  return rows[0] ?? null;
}

export async function answerRun(input: {
  userId: string;
  runId: string;
  itemId: string;
  answer: string;
  hints: number;
  ms: number;
}) {
  await ready();
  const run = await getRun(input.userId, input.runId);
  if (!run) throw new Error("Run not found.");
  if (!run.itemIds.includes(input.itemId)) throw new Error("Item is not part of this run.");
  const found = getItem(input.itemId);
  if (!found) throw new Error("Item not found.");

  const result = await recordAttempt({
    userId: input.userId,
    runId: run.id,
    item: found.item,
    concept: found.concept,
    answer: input.answer,
    hints: input.hints,
    ms: input.ms,
  });

  await db
    .update(schema.runs)
    .set({
      cursor: Math.min(run.cursor + 1, run.itemIds.length),
      correctCount: run.correctCount + (result.correct ? 1 : 0),
      hintsTotal: run.hintsTotal + input.hints,
    })
    .where(eq(schema.runs.id, run.id));

  return result;
}

export async function finishRun(userId: string, runId: string) {
  await ready();
  const run = await getRun(userId, runId);
  if (!run) throw new Error("Run not found.");
  const completedAt = new Date();
  await db
    .update(schema.runs)
    .set({ state: "done", completedAt })
    .where(eq(schema.runs.id, run.id));
  return { ...run, state: "done", completedAt };
}

export async function recentAttempts(userId: string, limit = 12) {
  await ready();
  const rows = await db
    .select()
    .from(schema.attempts)
    .where(eq(schema.attempts.userId, userId))
    .orderBy(schema.attempts.createdAt)
    .limit(limit);
  return rows.reverse();
}

export async function dueCount(userId: string, grade: Grade) {
  const due = await dueReviewConcepts(userId, grade);
  return due.length;
}
