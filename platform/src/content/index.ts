import { class9 } from "./class9";
import { class9Extra } from "./class9-extra";
import { class10 } from "./class10";
import { class10Extra } from "./class10-extra";
import { science9 } from "./science-9";
import { science10 } from "./science-10";
import type { Chapter, Concept, ContentItem, Grade, Subject } from "./types";
import { practiceItemsByConcept } from "./practice-bank";
import { challengeItemsByChapter, hardDrillByChapter } from "./challenge-bank";
import { sciencePracticeItemsByChapter } from "./science-bank";

/**
 * Chapter order is deliberate: maths first, then the three science strands.
 * Within a strand chapters keep their syllabus order, so "Chapter 3" still
 * means the same chapter a student sees in their textbook.
 */
export const SUBJECT_ORDER: Subject[] = ["maths", "physics", "chemistry", "biology"];

export const SUBJECT_LABELS: Record<Subject, string> = {
  maths: "Maths",
  physics: "Physics",
  chemistry: "Chemistry",
  biology: "Biology",
};

export const SUBJECT_BLURBS: Record<Subject, string> = {
  maths: "Proof, algebra, geometry and problem solving.",
  physics: "Motion, forces, light, electricity and the numerical habit.",
  chemistry: "Particles, reactions, acids and the language of matter.",
  biology: "Cells, life processes and the living world.",
};

export function chapterSubject(chapter: Chapter): Subject {
  return chapter.subject ?? "maths";
}

const rawChapters: Chapter[] = [...class9, ...class9Extra, ...class10, ...class10Extra, ...science9, ...science10];

// Practice items live beside the lesson items so every surface (lesson, quick
// check, practice, paper) draws from one verified source of truth. Challenge
// items are attached to the chapter's first concept so the audit sees them;
// practice selects them by type and marks, not by concept.
export const chapters: Chapter[] = rawChapters.map((ch) => ({
  ...ch,
  concepts: ch.concepts.map((c, index) => ({
    ...c,
    items: [
      ...c.items,
      ...(practiceItemsByConcept[c.id] ?? []),
      ...(sciencePracticeItemsByChapter[ch.id] && index === 0
        ? sciencePracticeItemsByChapter[ch.id]
        : []),
      ...(index === 0
        ? [...(challengeItemsByChapter[ch.id] ?? []), ...(hardDrillByChapter[ch.id] ?? [])]
        : []),
    ],
  })),
}));

export const concepts: Concept[] = chapters.flatMap((chapter) => chapter.concepts);

const conceptById = new Map(concepts.map((concept) => [concept.id, concept]));
const chapterById = new Map(chapters.map((chapter) => [chapter.id, chapter]));

const itemIndex = new Map<string, { item: ContentItem; concept: Concept }>();
for (const concept of concepts) {
  for (const item of concept.items) {
    itemIndex.set(item.id, { item, concept });
  }
}

export function getConcept(id: string) {
  return conceptById.get(id);
}

export function getChapter(id: string) {
  return chapterById.get(id);
}

export function getItem(id: string) {
  return itemIndex.get(id);
}

export function chaptersForGrade(grade: Grade) {
  return chapters
    .filter((chapter) => chapter.grade === grade)
    .sort((a, b) => {
      const subjectDelta =
        SUBJECT_ORDER.indexOf(chapterSubject(a)) - SUBJECT_ORDER.indexOf(chapterSubject(b));
      return subjectDelta !== 0 ? subjectDelta : a.no - b.no;
    });
}

export function chaptersForSubject(grade: Grade, subject: Subject) {
  return chaptersForGrade(grade).filter((chapter) => chapterSubject(chapter) === subject);
}

export function subjectCountsForGrade(grade: Grade) {
  const counts: Record<Subject, number> = { maths: 0, physics: 0, chemistry: 0, biology: 0 };
  for (const chapter of chaptersForGrade(grade)) counts[chapterSubject(chapter)] += 1;
  return counts;
}

export function subjectsForGrade(grade: Grade) {
  return SUBJECT_ORDER.filter((subject) => subjectCountsForGrade(grade)[subject] > 0);
}

export function conceptsForGrade(grade: Grade) {
  return concepts.filter((concept) => concept.grade === grade);
}

export function conceptsForChapter(chapterId: string) {
  return concepts.filter((concept) => concept.chapterId === chapterId);
}

export function totalItems() {
  return concepts.reduce((sum, concept) => sum + concept.items.length, 0);
}

export function stripItem(item: ContentItem) {
  return {
    id: item.id,
    type: item.type,
    difficulty: item.difficulty,
    label: item.label ?? null,
    prompt: item.prompt,
    options: item.options ?? null,
    hints: item.hints,
  };
}

export function publicConcept(concept: Concept) {
  return {
    id: concept.id,
    title: concept.title,
    outcome: concept.outcome,
    why: concept.why,
    code: concept.code,
    chapterTitle: concept.chapterTitle,
    chapterNo: concept.chapterNo,
    minutes: concept.minutes,
    worked: concept.worked,
    misconceptions: concept.misconceptions,
    itemCount: concept.items.length,
  };
}

export type {
  Chapter,
  Concept,
  ContentItem,
  DataTable,
  DiagramName,
  Grade,
  ScienceDiagramName,
  Subject,
} from "./types";
