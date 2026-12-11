import { chaptersForGrade, getItem, type Grade } from "@/content";
import { chapterWeightage } from "@/lib/study";
import {
  getEvents,
  getMasteryForGrade,
  recentAttempts,
  type ActivityEvent,
  type MasteryView,
} from "@/lib/engine";
import { cn } from "@/lib/utils";

type Attempt = {
  id: string;
  itemId: string;
  correct: boolean;
  hints: number;
  ms: number;
  createdAt: Date;
  runId: string | null;
};

export type ChapterActivity = {
  chapterId: string;
  title: string;
  no: number;
  weightage: number;
  totalConcepts: number;
  mastery: number;
  mastered: number;
  practiced: number;
  solved: number;
  revealed: number;
  quizAttempts: number;
  quizCorrect: number;
  notesRead: number;
  practiceSeconds: number;
  timedQuestions: number;
  averageSeconds: number | null;
  lastActive: Date | null;
};

export type ActivitySummary = {
  mastery: MasteryView[];
  attempts: Attempt[];
  events: ActivityEvent[];
  chapterActivity: ChapterActivity[];
  totalSolved: number;
  totalRevealed: number;
  totalAttempts: number;
  totalCorrect: number;
  practiceSeconds: number;
  timedQuestions: number;
  averageSeconds: number | null;
  todaySolved: number;
  todayQuiz: number;
  streak: number;
  activeDays: number;
  heatmap: Array<{ date: string; label: string; count: number }>;
  readiness: {
    score: number;
    coverage: number;
    accuracy: number;
    practice: number;
    consistency: number;
  };
  recent: Array<{
    id: string;
    kind: "solved" | "revealed" | "quiz" | "notes" | "paper";
    label: string;
    chapterTitle: string;
    correct?: boolean;
    at: Date;
  }>;
};

function dayKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function metaOf(event: ActivityEvent) {
  return (event.meta ?? {}) as Record<string, unknown>;
}

function chapterIdOfAttempt(attempt: Attempt) {
  return getItem(attempt.itemId)?.concept.chapterId ?? null;
}

function chapterTitleOf(chapterId: string) {
  return chaptersForGrade(9)
    .concat(chaptersForGrade(10))
    .find((chapter) => chapter.id === chapterId)?.title ?? "Chapter";
}

export async function getActivitySummary(userId: string, grade: Grade): Promise<ActivitySummary> {
  const [mastery, attempts, events] = await Promise.all([
    getMasteryForGrade(userId, grade),
    recentAttempts(userId, 320) as Promise<Attempt[]>,
    getEvents(userId, 600),
  ]);

  const chapters = chaptersForGrade(grade);
  const chapterIds = new Set(chapters.map((chapter) => chapter.id));
  const chapterMap = new Map<string, ChapterActivity>();
  for (const chapter of chapters) {
    chapterMap.set(chapter.id, {
      chapterId: chapter.id,
      title: chapter.title,
      no: chapter.no,
      weightage: chapterWeightage(chapter.id),
      totalConcepts: chapter.concepts.length,
      mastery: 0,
      mastered: 0,
      practiced: 0,
      solved: 0,
      revealed: 0,
      quizAttempts: 0,
      quizCorrect: 0,
      notesRead: 0,
      practiceSeconds: 0,
      timedQuestions: 0,
      averageSeconds: null,
      lastActive: null,
    });
  }

  const masteryByChapter = new Map<string, number[]>();
  for (const row of mastery) {
    const scores = masteryByChapter.get(row.concept.chapterId) ?? [];
    scores.push(row.evidence > 0 ? row.estimate : 0);
    masteryByChapter.set(row.concept.chapterId, scores);
    const entry = chapterMap.get(row.concept.chapterId);
    if (!entry) continue;
    if (row.evidence > 0 && row.estimate >= 0.8) entry.mastered += 1;
  }
  for (const [chapterId, scores] of masteryByChapter) {
    const entry = chapterMap.get(chapterId);
    if (!entry || scores.length === 0) continue;
    entry.mastery = scores.reduce((sum, value) => sum + value, 0) / scores.length;
  }

  let totalSolved = 0;
  let totalRevealed = 0;
  let totalPracticeSeconds = 0;
  let totalTimedQuestions = 0;
  let todaySolved = 0;
  let todayQuiz = 0;
  const today = dayKey(new Date());
  const activityDays = new Map<string, number>();
  const bump = (date: Date) => {
    const key = dayKey(date);
    activityDays.set(key, (activityDays.get(key) ?? 0) + 1);
  };

  for (const event of events) {
    if (event.type === "paper_submitted") {
      bump(new Date(event.createdAt));
      continue;
    }
    const meta = metaOf(event);
    const chapterId = typeof meta.chapterId === "string" ? meta.chapterId : null;
    if (!chapterId || !chapterIds.has(chapterId)) continue;
    const entry = chapterMap.get(chapterId)!;
    const created = new Date(event.createdAt);
    entry.lastActive = !entry.lastActive || created > entry.lastActive ? created : entry.lastActive;

    const seconds = typeof meta.seconds === "number" ? meta.seconds : 0;
    if (event.type === "practice_solved") {
      entry.practiced += 1;
      entry.solved += 1;
      totalSolved += 1;
      if (dayKey(created) === today) todaySolved += 1;
      if (seconds > 0) {
        entry.practiceSeconds += seconds;
        entry.timedQuestions += 1;
        totalPracticeSeconds += seconds;
        totalTimedQuestions += 1;
      }
      bump(created);
    } else if (event.type === "practice_revealed") {
      entry.practiced += 1;
      entry.revealed += 1;
      totalRevealed += 1;
      if (seconds > 0) {
        entry.practiceSeconds += seconds;
        entry.timedQuestions += 1;
        totalPracticeSeconds += seconds;
        totalTimedQuestions += 1;
      }
      bump(created);
    } else if (event.type === "notes_view") {
      entry.notesRead += 1;
      bump(created);
    } else if (event.type === "quiz_submitted" || event.type === "formula_view") {
      bump(created);
    }
  }

  for (const attempt of attempts) {
    const chapterId = chapterIdOfAttempt(attempt);
    if (!chapterId || !chapterIds.has(chapterId)) continue;
    const entry = chapterMap.get(chapterId)!;
    const created = new Date(attempt.createdAt);
    entry.quizAttempts += 1;
    if (attempt.correct) entry.quizCorrect += 1;
    entry.lastActive = !entry.lastActive || created > entry.lastActive ? created : entry.lastActive;
    if (dayKey(created) === today) todayQuiz += 1;
    bump(created);
  }

  for (const entry of chapterMap.values()) {
    entry.averageSeconds = entry.timedQuestions
      ? Math.round(entry.practiceSeconds / entry.timedQuestions)
      : null;
  }

  const totalAttempts = attempts.length;
  const totalCorrect = attempts.filter((attempt) => attempt.correct).length;
  const averageSeconds = totalTimedQuestions
    ? Math.round(totalPracticeSeconds / totalTimedQuestions)
    : null;

  const activeDays = new Set(activityDays.keys()).size;
  const recentDays = Array.from({ length: 14 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (13 - index));
    return dayKey(date);
  });
  const consistentDays = recentDays.filter((key) => (activityDays.get(key) ?? 0) > 0).length;

  let streak = 0;
  for (let index = 0; index < 90; index += 1) {
    const date = new Date();
    date.setDate(date.getDate() - index);
    const key = dayKey(date);
    if ((activityDays.get(key) ?? 0) > 0) {
      streak += 1;
      continue;
    }
    // A quiet morning should not erase a streak that is still alive today.
    if (index === 0) continue;
    break;
  }

  const heatmap = Array.from({ length: 28 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (27 - index));
    const key = dayKey(date);
    return {
      date: key,
      label: date.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
      count: activityDays.get(key) ?? 0,
    };
  });

  const touchedChapters = [...chapterMap.values()].filter(
    (entry) => entry.practiced > 0 || entry.quizAttempts > 0 || entry.notesRead > 0,
  ).length;
  const coverage = chapters.length ? touchedChapters / chapters.length : 0;
  const accuracy = totalAttempts ? totalCorrect / totalAttempts : 0;
  const practiceTarget = Math.max(1, chapters.length * 9);
  const practice = Math.min(1, (totalSolved + totalCorrect) / practiceTarget);
  const consistency = consistentDays / 14;
  const score = Math.round(
    100 * (0.34 * coverage + 0.26 * accuracy + 0.24 * practice + 0.16 * consistency),
  );

  const recent: ActivitySummary["recent"] = [];
  for (const event of events.slice(0, 50)) {
    const meta = metaOf(event);
    if (event.type === "paper_submitted") {
      recent.push({
        id: event.id,
        kind: "paper",
        label: typeof meta.title === "string" ? meta.title : "Submitted a sample paper",
        chapterTitle: "Full sample paper",
        at: new Date(event.createdAt),
      });
      continue;
    }
    const chapterId = typeof meta.chapterId === "string" ? meta.chapterId : null;
    if (!chapterId) continue;
    const chapterTitle = chapterTitleOf(chapterId);
    if (event.type === "practice_solved") {
      recent.push({
        id: event.id,
        kind: "solved",
        label: typeof meta.topic === "string" ? meta.topic : "Practice question",
        chapterTitle,
        at: new Date(event.createdAt),
      });
    } else if (event.type === "practice_revealed") {
      recent.push({
        id: event.id,
        kind: "revealed",
        label: typeof meta.topic === "string" ? meta.topic : "Reviewed a solution",
        chapterTitle,
        at: new Date(event.createdAt),
      });
    } else if (event.type === "notes_view") {
      recent.push({
        id: event.id,
        kind: "notes",
        label: "Read chapter notes",
        chapterTitle,
        at: new Date(event.createdAt),
      });
    }
  }
  for (const attempt of attempts.slice(0, 40)) {
    const chapterId = chapterIdOfAttempt(attempt);
    if (!chapterId) continue;
    const found = getItem(attempt.itemId);
    recent.push({
      id: attempt.id,
      kind: "quiz",
      label: found?.item.prompt ?? "Concept check",
      chapterTitle: chapterTitleOf(chapterId),
      correct: attempt.correct,
      at: new Date(attempt.createdAt),
    });
  }
  recent.sort((a, b) => b.at.getTime() - a.at.getTime());

  return {
    mastery,
    attempts,
    events,
    chapterActivity: [...chapterMap.values()],
    totalSolved,
    totalRevealed,
    totalAttempts,
    totalCorrect,
    practiceSeconds: totalPracticeSeconds,
    timedQuestions: totalTimedQuestions,
    averageSeconds,
    todaySolved,
    todayQuiz,
    streak,
    activeDays,
    heatmap,
    readiness: { score, coverage, accuracy, practice, consistency },
    recent: recent.slice(0, 12),
  };
}

export function activityTone(count: number) {
  if (count === 0) return "bg-white/5";
  if (count < 3) return "bg-accent/20";
  if (count < 6) return "bg-accent/40";
  if (count < 10) return "bg-accent/60";
  return "bg-accent";
}

export function readinessLabel(score: number) {
  if (score >= 80) return "Board-ready";
  if (score >= 60) return "On track";
  if (score >= 35) return "Building";
  return "Getting started";
}

export function chapterStatus(entry: ChapterActivity) {
  if (entry.quizAttempts >= 4 && entry.quizCorrect / entry.quizAttempts >= 0.8 && entry.mastery >= 0.7) {
    return { label: "Strong", tone: "text-mint" };
  }
  if (entry.practiced > 0 || entry.notesRead > 0 || entry.quizAttempts > 0) {
    return { label: "In progress", tone: "text-accent-soft" };
  }
  return { label: "Not started", tone: "text-faint" };
}

export const streakClass = (day: { count: number }) => cn(activityTone(day.count));
