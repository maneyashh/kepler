import type { Chapter, Concept, ContentItem, DataTable, Grade, ScienceDiagramName, Subject } from "./types";
import type { ChapterStudy } from "./study";

export type QuickFact = [
  prompt: string,
  correct: string,
  wrong: [string, string, string],
  hint: string,
  why: string,
];

export type ScienceConceptSpec = {
  id: string;
  title: string;
  outcome: string;
  why: string;
  minutes: number;
  misconceptions: Array<[string, string]>;
  worked: { problem: string; steps: string[]; answer: string };
  /** Five authored concept-check MCQs. */
  quick: QuickFact[];
};

export type ScienceChapterSpec = {
  id: string;
  no: number;
  title: string;
  subject: Exclude<Subject, "maths">;
  blurb: string;
  weightage: number;
  study: ChapterStudy;
  concepts: ScienceConceptSpec[];
};

export type ScienceDrill = {
  prompt: string;
  options?: string[];
  answer?: string;
  value?: string;
  hints: string[];
  solution: string;
  marks?: number;
  difficulty?: 3 | 4 | 5;
  diagram?: ScienceDiagramName;
  table?: DataTable;
  label?: string;
};

function hash(text: string) {
  let value = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    value ^= text.charCodeAt(index);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

/** Deterministically rotates the correct option so answers are not always A. */
export function rotateOptions(
  correct: string,
  wrong: [string, string, string],
  seed: string,
): { options: string[]; index: number } {
  const index = hash(seed) % 4;
  const options = [...wrong];
  options.splice(index, 0, correct);
  return { options, index };
}

export function quickItems(prefix: string, facts: QuickFact[]): ContentItem[] {
  return facts.map(([prompt, correct, wrong, hint, why], index) => {
    const { options, index: correctIndex } = rotateOptions(correct, wrong, `${prefix}-${index}`);
    return {
      id: `${prefix}-q${index + 1}`,
      type: "mcq" as const,
      difficulty: index < 2 ? (2 as const) : index < 4 ? (3 as const) : (4 as const),
      prompt,
      options,
      answer: { index: correctIndex, display: correct },
      hints: [
        hint,
        "Eliminate the options that belong to a different structure, process or unit.",
      ],
      solution: why,
      source: "Kepler concept check · original",
      label: "Concept check",
      marks: 1,
    };
  });
}

export function toChapter(spec: ScienceChapterSpec, grade: Grade): Chapter {
  const concepts: Concept[] = spec.concepts.map((concept, index) => ({
    id: concept.id,
    grade,
    chapterId: spec.id,
    chapterNo: spec.no,
    chapterTitle: spec.title,
    code: `${grade}.${spec.no}.${index + 1}`,
    title: concept.title,
    outcome: concept.outcome,
    why: concept.why,
    minutes: concept.minutes,
    prerequisites: index === 0 ? [] : [spec.concepts[index - 1].id],
    misconceptions: concept.misconceptions.map(([desc, repair], trapIndex) => ({
      code: `${concept.id}-trap-${trapIndex + 1}`,
      desc,
      repair,
    })),
    worked: concept.worked,
    items: quickItems(concept.id, concept.quick),
  }));

  return {
    id: spec.id,
    grade,
    no: spec.no,
    title: spec.title,
    blurb: spec.blurb,
    subject: spec.subject,
    weightage: spec.weightage,
    concepts,
  };
}

export function quick(
  prompt: string,
  correct: string,
  wrong: [string, string, string],
  hint: string,
  why: string,
): QuickFact {
  return [prompt, correct, wrong, hint, why];
}

/**
 * Science practice is built from the same authored knowledge as the notes.
 * `make` receives an index; every fifth item is a longer written or numerical
 * question so chemistry and physics practice is not all one-mark recall.
 */
export function buildScienceBank(
  chapterId: string,
  subject: Exclude<Subject, "maths">,
  count: number,
  make: (index: number) => ScienceDrill,
): ContentItem[] {
  return Array.from({ length: count }, (_, index) => {
    const drill = make(index);
    const band = drill.difficulty ?? (index % 5 === 0 ? 4 : index % 3 === 0 ? 5 : 3);
    const id = `${chapterId}-sci-${String(index + 1).padStart(3, "0")}`;

    /** An MCQ whose correct option is missing or duplicated is unauthorable. */
    function mcqOptions(correct: string, options: string[]) {
      const hits = options.filter((option) => option === correct).length;
      if (hits !== 1) {
        throw new Error(
          `${id}: correct option ${JSON.stringify(correct)} appears ${hits} times in the options`,
        );
      }
      if (options.length < 3) throw new Error(`${id}: MCQ needs at least three options`);
      return options;
    }

    if (subject === "biology") {
      const correct = drill.answer ?? "";
      const options = mcqOptions(correct, drill.options ?? []);
      return {
        id,
        type: "mcq" as const,
        difficulty: band,
        prompt: drill.prompt,
        options,
        answer: { index: options.indexOf(correct), display: correct },
        hints: drill.hints,
        solution: drill.solution,
        source: drill.label ?? "Board-level biology MCQ · original",
        label: drill.label ?? "Biology MCQ",
        marks: 1,
        scienceDiagram: drill.diagram,
        table: drill.table,
      };
    }

    const marks = drill.marks ?? (index % 5 === 0 ? 3 : 2);
    if (drill.options?.length) {
      const correct = drill.answer ?? "";
      const options = mcqOptions(correct, drill.options);
      return {
        id,
        type: "mcq" as const,
        difficulty: band,
        prompt: drill.prompt,
        options,
        answer: { index: options.indexOf(correct), display: correct },
        hints: drill.hints,
        solution: drill.solution,
        source: drill.label ?? "Board-level science MCQ · original",
        label: drill.label ?? "Science MCQ",
        marks: 1,
        scienceDiagram: drill.diagram,
        table: drill.table,
      };
    }
    if (drill.value !== undefined) {
      return {
        id,
        type: "numeric" as const,
        difficulty: band,
        prompt: drill.prompt,
        answer: { value: drill.value, display: drill.value },
        hints: drill.hints,
        solution: drill.solution,
        source: drill.label ?? "Board-level numerical · original",
        label: drill.label ?? "Numerical",
        marks,
        scienceDiagram: drill.diagram,
        table: drill.table,
      };
    }
    return {
      id,
      type: "worked" as const,
      difficulty: band,
      prompt: drill.prompt,
      answer: { display: drill.answer ?? "", accepted: [drill.answer ?? ""] },
      hints: drill.hints,
      solution: drill.solution,
      source: drill.label ?? "Board-level written question · original",
      label: drill.label ?? `${marks}-mark written question`,
      marks,
      scienceDiagram: drill.diagram,
      table: drill.table,
    };
  });
}

/** Small numeric formatting helper that keeps trailing zeros out of answers. */
export function num(value: number, digits = 2) {
  const factor = 10 ** digits;
  return String(Math.round(value * factor) / factor);
}
