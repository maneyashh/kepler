import {
  chaptersForGrade,
  getChapter,
  getItem,
  type ContentItem,
  type DataTable,
  type DiagramName,
  type Grade,
} from "@/content";
import { studyByChapter, type ChapterStudy } from "@/content/study";

/** Approximate CBSE marks weightage from the current syllabus. */
const WEIGHTAGE: Record<string, number> = {
  "9-number-systems": 10,
  "9-polynomials": 8,
  "9-coordinate": 6,
  "9-linear-equations": 8,
  "9-euclid": 5,
  "9-lines-angles": 8,
  "9-triangles": 9,
  "9-quadrilaterals": 8,
  "9-circles": 8,
  "9-heron": 7,
  "9-surface-volume": 8,
  "9-statistics": 8,
  "10-real-numbers": 6,
  "10-polynomials": 4,
  "10-pair-linear": 6,
  "10-quadratics": 7,
  "10-ap": 6,
  "10-triangles": 8,
  "10-coordinate": 6,
  "10-trigonometry": 8,
  "10-app-trig": 5,
  "10-circles": 6,
  "10-area-circles": 4,
  "10-surface-volume": 6,
  "10-statistics": 6,
  "10-probability": 4,
};

export function chapterWeightage(chapterId: string) {
  return WEIGHTAGE[chapterId] ?? 5;
}

/** A hard session is deliberately focused: ten written board-level questions. */
export function recommendedPracticeCount() {
  return 10;
}

export function chapterStudy(chapterId: string): ChapterStudy {
  return (
    studyByChapter[chapterId] ?? {
      overview: ["Notes for this chapter are being prepared."],
      keyIdeas: [],
      formulas: [],
      branches: [],
      examTips: [],
    }
  );
}

export type PracticeItem = {
  id: string;
  type: ContentItem["type"];
  difficulty: number;
  prompt: string;
  options: string[] | null;
  answer: string;
  answerIndex: number | null;
  solution: string;
  hints: string[];
  source: string | null;
  marks: number;
  topic: string;
  chapterTitle: string;
  boardStyle: boolean;
  diagram: DiagramName | null;
  table: DataTable | null;
};

function answerOf(item: ContentItem) {
  if (item.answer.display) return item.answer.display;
  if (item.answer.value) return item.answer.value;
  if (typeof item.answer.index === "number") return item.options?.[item.answer.index] ?? "";
  if (item.answer.values?.length) return item.answer.values.join(", ");
  if (item.answer.accepted?.length) return item.answer.accepted[0];
  return "";
}

function marksOf(item: ContentItem) {
  if (item.marks) return item.marks;
  if (item.type === "mcq") return 1;
  if (item.difficulty >= 4) return 5;
  if (item.difficulty >= 3) return 3;
  return 2;
}

function toPracticeItem(item: ContentItem, topic: string, chapterTitle: string): PracticeItem {
  return {
    id: item.id,
    type: item.type,
    difficulty: item.difficulty,
    prompt: item.prompt,
    options: item.options ?? null,
    answer: answerOf(item),
    answerIndex: typeof item.answer.index === "number" ? item.answer.index : null,
    solution: item.solution,
    hints: item.hints,
    source: item.source ?? null,
    marks: marksOf(item),
    topic,
    chapterTitle,
    boardStyle: /cbse|board|pyq|prelim|exemplar/i.test(item.source ?? "") || item.id.includes("-bp"),
    diagram: item.diagram ?? null,
    table: item.table ?? null,
  };
}

export function isBoardStyle(item: ContentItem) {
  return /cbse|board|pyq|prelim|exemplar/i.test(item.source ?? "") || item.id.includes("-bp");
}

/** Practice is written-answer only, and only hard board-level work. */
export function isHardPracticeItem(item: ContentItem) {
  return item.type === "worked" && marksOf(item) >= 3 && item.difficulty >= 3;
}

/**
 * A practice session is every hard written-answer question for the chapter,
 * shuffled. No MCQ, no one-mark filler, no easy warm-up.
 *
 * When `seenAt` is supplied, questions the student has not met yet come first,
 * then the ones they met longest ago. A new set therefore keeps serving fresh
 * questions until the chapter bank is exhausted; only then does it begin a new
 * cycle from the oldest questions.
 */
export function getChapterPracticeItems(
  chapterId: string,
  count?: number,
  seenAt?: ReadonlyMap<string, number>,
) {
  const chapter = getChapter(chapterId);
  if (!chapter) return [];

  const pool = chapter.concepts.flatMap((concept) =>
    concept.items
      .filter(isHardPracticeItem)
      .map((item) => ({
        item,
        topic: concept.title,
        chapterTitle: chapter.title,
      })),
  );

  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  if (seenAt) {
    // The shuffle already gives every tie a random order, so the stable sort
    // only has to push unseen items ahead of seen ones and order seen items by
    // how long ago they were last served.
    pool.sort((a, b) => (seenAt.get(a.item.id) ?? 0) - (seenAt.get(b.item.id) ?? 0));
  }

  const limit = count ? Math.min(count, pool.length) : pool.length;
  return pool
    .slice(0, limit)
    .map(({ item, topic, chapterTitle }) => toPracticeItem(item, topic, chapterTitle));
}

export function chapterPracticeStats(chapterId: string) {
  const chapter = getChapter(chapterId);
  if (!chapter) {
    return { total: 0, hard: 0, three: 0, four: 0, five: 0, mcq: 0, concepts: 0 };
  }
  const items = chapter.concepts.flatMap((concept) => concept.items);
  const hard = items.filter(isHardPracticeItem);
  return {
    total: hard.length,
    hard: hard.length,
    three: hard.filter((item) => marksOf(item) === 3).length,
    four: hard.filter((item) => marksOf(item) === 4).length,
    five: hard.filter((item) => marksOf(item) === 5).length,
    mcq: items.filter((item) => item.type === "mcq").length,
    concepts: chapter.concepts.length,
  };
}

export type QuizItem = {
  id: string;
  prompt: string;
  options: string[];
  difficulty: number;
  topic: string;
  solution: string;
  source: string | null;
};

export function getChapterQuiz(chapterId: string, limit = 6): QuizItem[] {
  const chapter = getChapter(chapterId);
  if (!chapter) return [];
  const pool = chapter.concepts.flatMap((concept) =>
    concept.items
      .filter((item) => item.type === "mcq" && item.options && item.options.length >= 2)
      .map((item) => ({
        id: item.id,
        prompt: item.prompt,
        options: item.options as string[],
        difficulty: item.difficulty,
        topic: concept.title,
        solution: item.solution,
        source: item.source ?? null,
      })),
  );

  // Stable order keeps the quiz identical across reloads, then pick across the
  // whole difficulty range rather than taking the first few.
  const sorted = [...pool].sort((a, b) => a.id.localeCompare(b.id));
  const byDifficulty = new Map<number, QuizItem[]>();
  for (const item of sorted) {
    const bucket = byDifficulty.get(item.difficulty) ?? [];
    bucket.push(item);
    byDifficulty.set(item.difficulty, bucket);
  }
  const picked: QuizItem[] = [];
  const levels = [...byDifficulty.keys()].sort((a, b) => a - b);
  while (picked.length < Math.min(limit, sorted.length)) {
    let progressed = false;
    for (const level of levels) {
      const entry = byDifficulty.get(level)?.shift();
      if (!entry) continue;
      picked.push(entry);
      progressed = true;
      if (picked.length >= limit) break;
    }
    if (!progressed) break;
  }
  return picked;
}

export function gradeFormulaOfTheDay(grade: Grade) {
  const chapters = chaptersForGrade(grade);
  const day = Math.floor(Date.now() / 86_400_000);
  const chapter = chapters[day % Math.max(1, chapters.length)];
  const study = chapterStudy(chapter.id);
  const formula = study.formulas[day % Math.max(1, study.formulas.length)];
  return { chapter, study, formula };
}

export function chapterForItem(itemId: string) {
  return getItem(itemId)?.concept.chapterId ?? null;
}
