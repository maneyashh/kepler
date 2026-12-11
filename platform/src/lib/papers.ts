import { chaptersForGrade, type ContentItem, type Grade } from "@/content";

export type PaperKind = "cbse" | "prelim";
export type PaperMeta = {
  id: string;
  grade: Grade;
  title: string;
  subtitle: string;
  kind: PaperKind;
  totalMarks: number;
  readingMinutes: number;
  writingMinutes: number;
  instructions: string[];
  sections: {
    name: string;
    detail: string;
    marksEach: number;
    count: number;
  }[];
};

export type PaperQuestion = {
  id: string;
  prompt: string;
  options: string[] | null;
  marks: number;
  chapterTitle: string;
  answer: string;
  solution: string;
};

export type BuiltPaper = Omit<PaperMeta, "sections"> & {
  sections: (PaperMeta["sections"][number] & { items: PaperQuestion[] })[];
};

const READING_MINUTES = 15;
const WRITING_MINUTES = 180;

const INSTRUCTIONS = [
  "This paper has 38 questions in five sections. All questions are compulsory.",
  "Section A has 20 MCQs of 1 mark each. Section B has 5 questions of 2 marks, Section C has 6 questions of 3 marks, Section D has 4 questions of 5 marks and Section E has 3 case-based questions of 4 marks.",
  "Write the answer to each question in the space provided. Draw neat diagrams wherever required.",
  "Take π = 22/7 unless stated otherwise. Do not use a calculator.",
  "There is no internal choice in this practice paper. Attempt every question.",
];

export const PAPER_CATALOG: PaperMeta[] = [
  {
    id: "10-cbse-pattern-1",
    grade: 10,
    title: "CBSE Pattern Paper 1",
    subtitle: "Balanced board blueprint · 80 marks",
    kind: "cbse",
    totalMarks: 80,
    readingMinutes: READING_MINUTES,
    writingMinutes: WRITING_MINUTES,
    instructions: INSTRUCTIONS,
    sections: [
      { name: "Section A", detail: "Multiple choice questions", marksEach: 1, count: 20 },
      { name: "Section B", detail: "Short answer questions", marksEach: 2, count: 5 },
      { name: "Section C", detail: "Short answer questions", marksEach: 3, count: 6 },
      { name: "Section D", detail: "Long answer questions", marksEach: 5, count: 4 },
      { name: "Section E", detail: "Case-based questions", marksEach: 4, count: 3 },
    ],
  },
  {
    id: "10-prelim-1",
    grade: 10,
    title: "School Prelim Simulation",
    subtitle: "Slightly tougher set · full 3-hour paper",
    kind: "prelim",
    totalMarks: 80,
    readingMinutes: READING_MINUTES,
    writingMinutes: WRITING_MINUTES,
    instructions: INSTRUCTIONS,
    sections: [
      { name: "Section A", detail: "Multiple choice questions", marksEach: 1, count: 20 },
      { name: "Section B", detail: "Short answer questions", marksEach: 2, count: 5 },
      { name: "Section C", detail: "Short answer questions", marksEach: 3, count: 6 },
      { name: "Section D", detail: "Long answer questions", marksEach: 5, count: 4 },
      { name: "Section E", detail: "Case-based questions", marksEach: 4, count: 3 },
    ],
  },
  {
    id: "9-cbse-pattern-1",
    grade: 9,
    title: "CBSE Pattern Paper 1",
    subtitle: "Balanced board blueprint · 80 marks",
    kind: "cbse",
    totalMarks: 80,
    readingMinutes: READING_MINUTES,
    writingMinutes: WRITING_MINUTES,
    instructions: INSTRUCTIONS,
    sections: [
      { name: "Section A", detail: "Multiple choice questions", marksEach: 1, count: 20 },
      { name: "Section B", detail: "Short answer questions", marksEach: 2, count: 5 },
      { name: "Section C", detail: "Short answer questions", marksEach: 3, count: 6 },
      { name: "Section D", detail: "Long answer questions", marksEach: 5, count: 4 },
      { name: "Section E", detail: "Case-based questions", marksEach: 4, count: 3 },
    ],
  },
  {
    id: "9-prelim-1",
    grade: 9,
    title: "School Prelim Simulation",
    subtitle: "Application-heavy set · full 3-hour paper",
    kind: "prelim",
    totalMarks: 80,
    readingMinutes: READING_MINUTES,
    writingMinutes: WRITING_MINUTES,
    instructions: INSTRUCTIONS,
    sections: [
      { name: "Section A", detail: "Multiple choice questions", marksEach: 1, count: 20 },
      { name: "Section B", detail: "Short answer questions", marksEach: 2, count: 5 },
      { name: "Section C", detail: "Short answer questions", marksEach: 3, count: 6 },
      { name: "Section D", detail: "Long answer questions", marksEach: 5, count: 4 },
      { name: "Section E", detail: "Case-based questions", marksEach: 4, count: 3 },
    ],
  },
];

export function getPaperMeta(paperId: string) {
  return PAPER_CATALOG.find((paper) => paper.id === paperId) ?? null;
}

export function getPaperCatalog(grade: Grade) {
  return PAPER_CATALOG.filter((paper) => paper.grade === grade);
}

function hashSeed(text: string) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function makeRandom(seed: number) {
  let value = seed || 1;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function seededShuffle<T>(items: T[], random: () => number) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

type PoolItem = {
  item: ContentItem;
  chapterTitle: string;
  chapterId: string;
};

function buildPool(grade: Grade): PoolItem[] {
  return chaptersForGrade(grade).flatMap((chapter) =>
    chapter.concepts.flatMap((concept) =>
      concept.items.map((item) => ({
        item,
        chapterTitle: chapter.title,
        chapterId: chapter.id,
      })),
    ),
  );
}

function pickBalanced(
  pool: PoolItem[],
  used: Set<string>,
  count: number,
  filter: (entry: PoolItem) => boolean,
  random: () => number,
) {
  const groups = new Map<string, PoolItem[]>();
  for (const entry of pool) {
    if (used.has(entry.item.id) || !filter(entry)) continue;
    const group = groups.get(entry.chapterId) ?? [];
    group.push(entry);
    groups.set(entry.chapterId, group);
  }
  const order = seededShuffle([...groups.keys()], random);
  for (const key of order) {
    const group = groups.get(key)!;
    groups.set(key, seededShuffle(group, random));
  }
  const picked: PoolItem[] = [];
  while (picked.length < count) {
    let progressed = false;
    for (const key of order) {
      const group = groups.get(key)!;
      const entry = group.pop();
      if (!entry) continue;
      picked.push(entry);
      used.add(entry.item.id);
      progressed = true;
      if (picked.length >= count) break;
    }
    if (!progressed) break;
  }
  return picked;
}

function answerOf(item: ContentItem) {
  if (item.answer.display) return item.answer.display;
  if (item.answer.value) return item.answer.value;
  if (typeof item.answer.index === "number") return item.options?.[item.answer.index] ?? "";
  if (item.answer.values?.length) return item.answer.values.join(", ");
  if (item.answer.accepted?.length) return item.answer.accepted[0];
  return "";
}

export function buildPaper(paperId: string): BuiltPaper | null {
  const meta = getPaperMeta(paperId);
  if (!meta) return null;
  const random = makeRandom(hashSeed(paperId) + meta.grade * 991);
  const pool = buildPool(meta.grade);
  const used = new Set<string>();

  const mcq = (entry: PoolItem) =>
    entry.item.type === "mcq" && Boolean(entry.item.options?.length) && entry.item.difficulty <= 3;
  const short = (entry: PoolItem) =>
    entry.item.type !== "mcq" && entry.item.difficulty <= 3 && entry.item.prompt.length >= 20;
  const medium = (entry: PoolItem) =>
    entry.item.type !== "mcq" && entry.item.difficulty >= 2 && entry.item.prompt.length >= 25;
  const long = (entry: PoolItem) =>
    entry.item.type !== "mcq" && entry.item.difficulty >= 3 && entry.item.prompt.length >= 30;
  const caseBased = (entry: PoolItem) =>
    entry.item.type !== "mcq" && entry.item.difficulty >= 3 && entry.item.prompt.length >= 55;

  const sections = meta.sections.map((section) => {
    let entries: PoolItem[] = [];
    if (section.name === "Section A") {
      entries = pickBalanced(pool, used, section.count, mcq, random);
    } else if (section.name === "Section B") {
      entries = pickBalanced(pool, used, section.count, short, random);
    } else if (section.name === "Section C") {
      entries = pickBalanced(pool, used, section.count, medium, random);
    } else if (section.name === "Section D") {
      entries = pickBalanced(pool, used, section.count, long, random);
    } else {
      entries = pickBalanced(pool, used, section.count, caseBased, random);
      if (entries.length < section.count) {
        entries = entries.concat(
          pickBalanced(pool, used, section.count - entries.length, long, random),
        );
      }
    }
    // Never leave a blueprint section under-filled; top up from any unused item.
    if (entries.length < section.count) {
      entries = entries.concat(
        pickBalanced(pool, used, section.count - entries.length, () => true, random),
      );
    }
    return {
      ...section,
      items: entries.map((entry) => ({
        id: entry.item.id,
        prompt: entry.item.prompt,
        options: section.name === "Section A" ? entry.item.options ?? null : null,
        marks: section.marksEach,
        chapterTitle: entry.chapterTitle,
        answer: answerOf(entry.item),
        solution: entry.item.solution,
      })),
    };
  });

  return { ...meta, sections };
}

export function publicPaper(paper: BuiltPaper) {
  return {
    id: paper.id,
    grade: paper.grade,
    title: paper.title,
    subtitle: paper.subtitle,
    totalMarks: paper.totalMarks,
    readingMinutes: paper.readingMinutes,
    writingMinutes: paper.writingMinutes,
    instructions: paper.instructions,
    duration: `${paper.readingMinutes} min reading + ${Math.round(paper.writingMinutes / 60)} hours writing`,
    disclaimer:
      "Kepler practice paper built from the verified chapter bank. It follows the CBSE blueprint but is not an official CBSE release.",
    sections: paper.sections.map((section) => ({
      name: section.name,
      detail: section.detail,
      marksEach: section.marksEach,
      items: section.items.map((item) => ({
        id: item.id,
        prompt: item.prompt,
        options: item.options,
        marks: item.marks,
        chapterTitle: item.chapterTitle,
      })),
    })),
  };
}

export function paperMarkingScheme(paper: BuiltPaper) {
  return paper.sections.flatMap((section) =>
    section.items.map((item) => ({
      id: item.id,
      prompt: item.prompt,
      marks: item.marks,
      answer: item.answer,
      solution: item.solution,
      chapterTitle: item.chapterTitle,
    })),
  );
}
