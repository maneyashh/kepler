import { class9 } from "./class9";
import { class9Extra } from "./class9-extra";
import { class10 } from "./class10";
import { class10Extra } from "./class10-extra";
import type { Chapter, Concept, ContentItem, Grade } from "./types";
import { practiceItemsByConcept } from "./practice-bank";
import { challengeItemsByChapter, hardDrillByChapter } from "./challenge-bank";

const rawChapters: Chapter[] = [...class9, ...class9Extra, ...class10, ...class10Extra];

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
  return chapters.filter((chapter) => chapter.grade === grade).sort((a, b) => a.no - b.no);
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

export type { Chapter, Concept, ContentItem, DataTable, DiagramName, Grade } from "./types";
