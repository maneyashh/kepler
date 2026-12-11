import { chaptersForGrade, getChapter, getItem, type ContentItem, type Grade } from "@/content";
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

/** Session size grows with board weightage: 8 for light chapters, 17 for heavy. */
export function recommendedPracticeCount(chapterId: string) {
  const weight = chapterWeightage(chapterId);
  return Math.max(8, Math.min(20, Math.round(weight * 1.7)));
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
  };
}

export function isBoardStyle(item: ContentItem) {
  return /cbse|board|pyq|prelim|exemplar/i.test(item.source ?? "") || item.id.includes("-bp");
}

/**
 * Draw a mixed practice set. Curated board-style questions come first, then
 * verified bank items fill the rest. Both groups are shuffled, and difficulty
 * is spread round-robin so a session never front-loads the easy questions.
 */
export function getChapterPracticeItems(chapterId: string, count: number, pyqOnly = false) {
  const chapter = getChapter(chapterId);
  if (!chapter) return [];

  const pool = chapter.concepts.flatMap((concept) =>
    concept.items.map((item) => ({
      item,
      topic: concept.title,
      chapterTitle: chapter.title,
    })),
  );
  const eligible = pyqOnly ? pool.filter(({ item }) => isBoardStyle(item)) : pool;
  const curated = eligible.filter(({ item }) => item.id.includes("-bp"));
  const rest = eligible.filter(({ item }) => !item.id.includes("-bp"));

  const buckets = new Map<number, typeof curated>();
  for (const entry of curated) {
    const bucket = buckets.get(entry.item.difficulty) ?? [];
    bucket.push(entry);
    buckets.set(entry.item.difficulty, bucket);
  }
  for (const bucket of buckets.values()) {
    for (let i = bucket.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [bucket[i], bucket[j]] = [bucket[j], bucket[i]];
    }
  }

  const picked: typeof pool = [];
  const keys = [...buckets.keys()].sort((a, b) => a - b);
  while (picked.length < Math.min(count, curated.length)) {
    let progressed = false;
    for (const key of keys) {
      const entry = buckets.get(key)?.pop();
      if (!entry) continue;
      picked.push(entry);
      progressed = true;
      if (picked.length >= count) break;
    }
    if (!progressed) break;
  }

  const shuffledRest = [...rest];
  for (let i = shuffledRest.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledRest[i], shuffledRest[j]] = [shuffledRest[j], shuffledRest[i]];
  }
  for (const entry of shuffledRest) {
    if (picked.length >= count) break;
    picked.push(entry);
  }

  const order = [...picked];
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order.map(({ item, topic, chapterTitle }) => toPracticeItem(item, topic, chapterTitle));
}

export function chapterPracticeStats(chapterId: string) {
  const chapter = getChapter(chapterId);
  if (!chapter) return { total: 0, curated: 0, board: 0, mcq: 0, concepts: 0 };
  const items = chapter.concepts.flatMap((concept) => concept.items);
  return {
    total: items.length,
    curated: items.filter((item) => item.id.includes("-bp")).length,
    board: items.filter(isBoardStyle).length,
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
