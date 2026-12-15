import {
  chapterSubject,
  chaptersForGrade,
  type ContentItem,
  type DataTable,
  type DiagramName,
  type Grade,
  type ScienceDiagramName,
} from "@/content";
import { paperMcqsByGrade, paperShortByGrade } from "@/content/challenge-bank";
import { paperProblemsByGrade } from "@/content/paper-problems";
import { masterPaperItems, MASTER_PAPER_ID } from "@/content/master-paper";
import { scienceCaseStudyItems } from "@/content/science-paper";

export type PaperKind = "cbse" | "exemplar" | "prelim" | "master";

export type PaperMeta = {
  id: string;
  grade: Grade;
  title: string;
  subtitle: string;
  kind: PaperKind;
  subject: "maths" | "science";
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
  diagram: DiagramName | null;
  scienceDiagram: ScienceDiagramName | null;
  table: DataTable | null;
};

export type BuiltPaper = Omit<PaperMeta, "sections"> & {
  sections: (PaperMeta["sections"][number] & { items: PaperQuestion[] })[];
};

const READING_MINUTES = 15;
const WRITING_MINUTES = 180;

const INSTRUCTIONS = [
  "This paper has 38 questions in five sections. All questions are compulsory.",
  "Section A has 20 one-mark MCQs. Section B has 5 questions of 2 marks, Section C has 6 questions of 3 marks, Section D has 4 questions of 5 marks and Section E has 3 case-based questions of 4 marks.",
  "Marks are awarded for method and reasoning, not only for the final answer. Show every step of your working.",
  "Draw neat, labelled diagrams wherever a figure is required. A correct answer without justification may not receive full marks.",
  "Take π = 22/7 unless stated otherwise. Do not use a calculator.",
  "There is no internal choice in this practice paper. Attempt every question.",
];

const SCIENCE_INSTRUCTIONS = [
  "This paper has 39 questions in five sections. All questions are compulsory.",
  "Section A has 20 one-mark MCQs. Section B has 6 questions of 2 marks, Section C has 7 questions of 3 marks, Section D has 3 questions of 5 marks and Section E has 3 case-based questions of 4 marks.",
  "The paper covers Physics, Chemistry and Biology. Section A carries objective questions from all three strands; the written sections are drawn from Physics and Chemistry, as the biology bank is MCQ-only by design.",
  "Marks are awarded for correct reasoning, units and labelled diagrams, not only for the final answer.",
  "Use g = 9.8 m/s² unless the question states otherwise. Take the speed of sound in air as 344 m/s where needed.",
  "There is no internal choice in this practice paper. Attempt every question.",
];

function sections() {
  return [
    { name: "Section A", detail: "Multiple choice questions", marksEach: 1, count: 20 },
    { name: "Section B", detail: "Short answer questions", marksEach: 2, count: 5 },
    { name: "Section C", detail: "Short answer questions", marksEach: 3, count: 6 },
    { name: "Section D", detail: "Long answer questions", marksEach: 5, count: 4 },
    { name: "Section E", detail: "Case-based questions", marksEach: 4, count: 3 },
  ];
}

function scienceSections() {
  return [
    { name: "Section A", detail: "Multiple choice questions", marksEach: 1, count: 20 },
    { name: "Section B", detail: "Very short answer questions", marksEach: 2, count: 6 },
    { name: "Section C", detail: "Short answer questions", marksEach: 3, count: 7 },
    { name: "Section D", detail: "Long answer questions", marksEach: 5, count: 3 },
    { name: "Section E", detail: "Case-based questions", marksEach: 4, count: 3 },
  ];
}

export const PAPER_CATALOG: PaperMeta[] = [
  {
    id: "10-cbse-pattern-1",
    grade: 10,
    title: "CBSE Pattern Paper 1",
    subtitle: "Board blueprint · original hard set",
    kind: "cbse",
    subject: "maths",
    totalMarks: 80,
    readingMinutes: READING_MINUTES,
    writingMinutes: WRITING_MINUTES,
    instructions: INSTRUCTIONS,
    sections: sections(),
  },
  {
    id: "10-exemplar-1",
    grade: 10,
    title: "Exemplar-Weighted Paper",
    subtitle: "Proofs, applications and multi-step reasoning",
    kind: "exemplar",
    subject: "maths",
    totalMarks: 80,
    readingMinutes: READING_MINUTES,
    writingMinutes: WRITING_MINUTES,
    instructions: INSTRUCTIONS,
    sections: sections(),
  },
  {
    id: "10-prelim-1",
    grade: 10,
    title: "School Prelim Simulation",
    subtitle: "Toughest mix · full 3-hour paper",
    kind: "prelim",
    subject: "maths",
    totalMarks: 80,
    readingMinutes: READING_MINUTES,
    writingMinutes: WRITING_MINUTES,
    instructions: INSTRUCTIONS,
    sections: sections(),
  },
  {
    id: MASTER_PAPER_ID,
    grade: 10,
    title: "Kepler Master Paper",
    subtitle: "Beyond the board · ten grand problems, full worked solutions",
    kind: "master",
    subject: "maths",
    totalMarks: 80,
    readingMinutes: READING_MINUTES,
    writingMinutes: WRITING_MINUTES,
    instructions: [
      "This paper is deliberately harder than the CBSE board standard. It has 10 grand problems of 8 marks each.",
      "Every problem needs a complete argument, not just an answer. Write the reasoning, state the theorem or identity you use, and finish the calculation.",
      "Several problems combine two or more chapters. There is no partial-credit shortcut for a guessed final answer.",
      "Take π = 22/7 where relevant. A calculator is not allowed.",
      "Full worked solutions and marking notes appear after submission. Attempt every problem before reading them.",
    ],
    sections: [
      { name: "Section A", detail: "Grand problems · non-routine reasoning", marksEach: 8, count: 10 },
    ],
  },
  {
    id: "9-cbse-pattern-1",
    grade: 9,
    title: "CBSE Pattern Paper 1",
    subtitle: "Board blueprint · original hard set",
    kind: "cbse",
    subject: "maths",
    totalMarks: 80,
    readingMinutes: READING_MINUTES,
    writingMinutes: WRITING_MINUTES,
    instructions: INSTRUCTIONS,
    sections: sections(),
  },
  {
    id: "9-exemplar-1",
    grade: 9,
    title: "Exemplar-Weighted Paper",
    subtitle: "Proofs, applications and multi-step reasoning",
    kind: "exemplar",
    subject: "maths",
    totalMarks: 80,
    readingMinutes: READING_MINUTES,
    writingMinutes: WRITING_MINUTES,
    instructions: INSTRUCTIONS,
    sections: sections(),
  },
  {
    id: "9-prelim-1",
    grade: 9,
    title: "School Prelim Simulation",
    subtitle: "Toughest mix · full 3-hour paper",
    kind: "prelim",
    subject: "maths",
    totalMarks: 80,
    readingMinutes: READING_MINUTES,
    writingMinutes: WRITING_MINUTES,
    instructions: INSTRUCTIONS,
    sections: sections(),
  },
  {
    id: "9-science-1",
    grade: 9,
    title: "Science Board Pattern Paper 1",
    subtitle: "Physics · Chemistry · Biology · original board set",
    kind: "cbse",
    subject: "science",
    totalMarks: 80,
    readingMinutes: READING_MINUTES,
    writingMinutes: WRITING_MINUTES,
    instructions: SCIENCE_INSTRUCTIONS,
    sections: scienceSections(),
  },
  {
    id: "9-science-2",
    grade: 9,
    title: "Science Prelim Simulation",
    subtitle: "Applications, numericals and case studies",
    kind: "prelim",
    subject: "science",
    totalMarks: 80,
    readingMinutes: READING_MINUTES,
    writingMinutes: WRITING_MINUTES,
    instructions: SCIENCE_INSTRUCTIONS,
    sections: scienceSections(),
  },
  {
    id: "10-science-1",
    grade: 10,
    title: "Science Board Pattern Paper 1",
    subtitle: "Physics · Chemistry · Biology · original board set",
    kind: "cbse",
    subject: "science",
    totalMarks: 80,
    readingMinutes: READING_MINUTES,
    writingMinutes: WRITING_MINUTES,
    instructions: SCIENCE_INSTRUCTIONS,
    sections: scienceSections(),
  },
  {
    id: "10-science-2",
    grade: 10,
    title: "Science Prelim Simulation",
    subtitle: "Applications, numericals and case studies",
    kind: "prelim",
    subject: "science",
    totalMarks: 80,
    readingMinutes: READING_MINUTES,
    writingMinutes: WRITING_MINUTES,
    instructions: SCIENCE_INSTRUCTIONS,
    sections: scienceSections(),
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

function buildChallengePool(grade: Grade): PoolItem[] {
  return chaptersForGrade(grade)
    .filter((chapter) => chapterSubject(chapter) === "maths")
    .flatMap((chapter) =>
      chapter.concepts.flatMap((concept) =>
        concept.items
          .filter((item) => item.type === "worked" && (item.marks ?? 0) >= 3 && item.difficulty >= 4)
          .map((item) => ({
            item,
            chapterTitle: chapter.title,
            chapterId: chapter.id,
          })),
      ),
    );
}

function paperPool(items: ContentItem[], label: string): PoolItem[] {
  return items.map((item) => ({ item, chapterTitle: label, chapterId: "mixed" }));
}

function buildPaperProblemPool(grade: Grade): PoolItem[] {
  return paperProblemsByGrade[grade].map(({ item, chapterTitle, chapterId }) => ({
    item,
    chapterTitle,
    chapterId,
  }));
}

/**
 * Science Section A is drawn from the authored MCQ practice banks. Concept
 * checks are excluded: they are deliberately easier than a board MCQ section.
 */
function buildScienceMcqPool(grade: Grade): PoolItem[] {
  return chaptersForGrade(grade)
    .filter((chapter) => chapterSubject(chapter) !== "maths")
    .flatMap((chapter) =>
      chapter.concepts.flatMap((concept) =>
        concept.items
          .filter(
            (item) =>
              item.type === "mcq" &&
              item.id.includes("-sci-") &&
              (item.options?.length ?? 0) >= 3 &&
              item.difficulty >= 3,
          )
          .map((item) => ({
            item,
            chapterTitle: chapter.title,
            chapterId: chapter.id,
          })),
      ),
    );
}

function buildScienceWrittenPool(grade: Grade, marks: number): PoolItem[] {
  return chaptersForGrade(grade)
    .filter((chapter) => {
      const subject = chapterSubject(chapter);
      return subject === "physics" || subject === "chemistry";
    })
    .flatMap((chapter) =>
      chapter.concepts.flatMap((concept) =>
        concept.items
          .filter(
            (item) =>
              item.id.includes("-sci-") &&
              item.type !== "mcq" &&
              (item.marks ?? 0) === marks &&
              item.difficulty >= 3,
          )
          .map((item) => ({
            item,
            chapterTitle: chapter.title,
            chapterId: chapter.id,
          })),
      ),
    );
}

/**
 * Section D needs a genuinely long question. The authored worked examples are
 * exactly that, so they are promoted into paper items with their full method.
 */
function buildScienceLongPool(grade: Grade): PoolItem[] {
  return chaptersForGrade(grade)
    .filter((chapter) => {
      const subject = chapterSubject(chapter);
      return subject === "physics" || subject === "chemistry";
    })
    .flatMap((chapter) =>
      chapter.concepts.map((concept) => ({
        chapterTitle: chapter.title,
        chapterId: chapter.id,
        item: {
          id: `${concept.id}-long`,
          type: "worked" as const,
          difficulty: 5 as const,
          prompt: concept.worked.problem,
          answer: { display: concept.worked.answer, accepted: [concept.worked.answer] },
          hints: [
            "Identify the principle or equation the question is testing.",
            "Write the steps in order and keep the units attached.",
          ],
          solution: concept.worked.steps
            .map((step, index) => `Step ${index + 1}: ${step}`)
            .join(" "),
          marks: 5,
          source: "Kepler extended response · original",
          label: "5-mark · extended response",
        } satisfies ContentItem,
      })),
    );
}

function buildScienceCasePool(grade: Grade): PoolItem[] {
  return scienceCaseStudyItems(grade).map(({ item, chapterTitle, chapterId }) => ({
    item,
    chapterTitle,
    chapterId,
  }));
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

function buildSciencePaper(meta: PaperMeta): BuiltPaper {
  const random = makeRandom(hashSeed(meta.id) + meta.grade * 631);
  const used = new Set<string>();
  const mcqPool = buildScienceMcqPool(meta.grade);
  const shortPool = buildScienceWrittenPool(meta.grade, 2);
  const mediumPool = buildScienceWrittenPool(meta.grade, 3);
  const longPool = buildScienceLongPool(meta.grade);
  const casePool = buildScienceCasePool(meta.grade);

  const pools: Record<string, { pool: PoolItem[]; filter: (entry: PoolItem) => boolean }> = {
    "Section A": { pool: mcqPool, filter: (entry) => Boolean(entry.item.options?.length) },
    "Section B": { pool: shortPool, filter: () => true },
    "Section C": { pool: mediumPool, filter: () => true },
    "Section D": { pool: longPool, filter: () => true },
    "Section E": { pool: casePool, filter: () => true },
  };

  const sections = meta.sections.map((section) => {
    const source = pools[section.name] ?? { pool: mediumPool, filter: () => true };
    const entries = pickBalanced(
      source.pool,
      used,
      section.count,
      source.filter,
      random,
    );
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
        diagram: entry.item.diagram ?? null,
        scienceDiagram: entry.item.scienceDiagram ?? null,
        table: entry.item.table ?? null,
      })),
    };
  });

  return { ...meta, sections };
}

export function buildPaper(paperId: string): BuiltPaper | null {
  const meta = getPaperMeta(paperId);
  if (!meta) return null;

  if (paperId === MASTER_PAPER_ID) {
    const section = meta.sections[0];
    return {
      ...meta,
      sections: [
        {
          ...section,
          items: masterPaperItems.map((item) => ({
            id: item.id,
            prompt: item.prompt,
            options: null,
            marks: item.marks ?? 8,
            chapterTitle: "Master problem",
            answer: answerOf(item),
            solution: item.solution,
            diagram: item.diagram ?? null,
            scienceDiagram: item.scienceDiagram ?? null,
            table: item.table ?? null,
          })),
        },
      ],
    };
  }

  if (meta.subject === "science") {
    return buildSciencePaper(meta);
  }

  const random = makeRandom(hashSeed(paperId) + meta.grade * 991);
  const challenge = buildChallengePool(meta.grade);
  const problems = buildPaperProblemPool(meta.grade);
  const mcqs = paperPool(paperMcqsByGrade[meta.grade], "Mixed drill");
  const shorts = paperPool(paperShortByGrade[meta.grade], "Mixed drill");
  const used = new Set<string>();

  const sections = meta.sections.map((section) => {
    let entries: PoolItem[] = [];
    if (section.name === "Section A") {
      entries = pickBalanced(mcqs, used, section.count, (entry) => Boolean(entry.item.options?.length), random);
    } else if (section.name === "Section B") {
      entries = pickBalanced(shorts, used, section.count, () => true, random);
    } else if (section.name === "Section C") {
      entries = pickBalanced(problems, used, section.count, (entry) => entry.item.marks === 3, random);
      if (entries.length < section.count) {
        entries = entries.concat(
          pickBalanced(challenge, used, section.count - entries.length, (entry) => entry.item.marks === 3, random),
        );
      }
    } else if (section.name === "Section D") {
      entries = pickBalanced(problems, used, section.count, (entry) => entry.item.marks === 5, random);
      if (entries.length < section.count) {
        entries = entries.concat(
          pickBalanced(challenge, used, section.count - entries.length, (entry) => entry.item.marks === 5, random),
        );
      }
    } else {
      entries = pickBalanced(problems, used, section.count, (entry) => entry.item.marks === 4, random);
      if (entries.length < section.count) {
        entries = entries.concat(
          pickBalanced(challenge, used, section.count - entries.length, (entry) => entry.item.marks === 4, random),
        );
      }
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
        diagram: entry.item.diagram ?? null,
        scienceDiagram: entry.item.scienceDiagram ?? null,
        table: entry.item.table ?? null,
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
    kind: paper.kind,
    subject: paper.subject,
    totalMarks: paper.totalMarks,
    readingMinutes: paper.readingMinutes,
    writingMinutes: paper.writingMinutes,
    instructions: paper.instructions,
    duration: `${paper.readingMinutes} min reading + ${Math.round(paper.writingMinutes / 60)} hours writing`,
    disclaimer:
      "Kepler practice paper built from an original board-level question bank. It follows the CBSE blueprint but is not an official CBSE release.",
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
        diagram: item.diagram,
        scienceDiagram: item.scienceDiagram,
        table: item.table,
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
      diagram: item.diagram,
      scienceDiagram: item.scienceDiagram,
      table: item.table,
    })),
  );
}
