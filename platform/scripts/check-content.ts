import {
  chapters,
  chapterSubject,
  chaptersForGrade,
  SUBJECT_ORDER,
  type Grade,
} from "../src/content";
import { studyByChapter } from "../src/content/study";
import { chapterPracticeStats, isPracticeItem } from "../src/lib/study";
import { getPaperCatalog, buildPaper } from "../src/lib/papers";

const issues: string[] = [];
const subjectCounts: Record<string, number> = {};
const practiceCounts: Record<string, number> = {};
let scienceMcqs = 0;
let scienceWritten = 0;
let scienceDiagrams = 0;
let allDiagrams = 0;

for (const chapter of chapters) {
  const subject = chapterSubject(chapter);
  subjectCounts[subject] = (subjectCounts[subject] ?? 0) + 1;
  const items = chapter.concepts.flatMap((concept) => concept.items);
  const practice = items.filter((item) => isPracticeItem(item, subject));
  practiceCounts[subject] = (practiceCounts[subject] ?? 0) + practice.length;

  if (subject !== "maths") {
    const study = studyByChapter[chapter.id];
    if (!study) issues.push(`${chapter.id}: missing science study entry`);
    else {
      scienceDiagrams += study.diagrams?.length ?? 0;
      if (!study.shortNotes?.length) issues.push(`${chapter.id}: no short notes`);
      if (!study.diagrams?.length) issues.push(`${chapter.id}: no diagrams`);
    }
  }

  const prompts = new Map<string, string>();
  for (const item of practice) {
    if (subject !== "maths") {
      if (item.type === "mcq") {
        scienceMcqs += 1;
        if (!item.options || item.options.length < 3) {
          issues.push(`${item.id}: MCQ has ${item.options?.length ?? 0} options`);
        }
        const display = item.answer.display ?? "";
        const hits = (item.options ?? []).filter((option) => option === display).length;
        if (hits !== 1) issues.push(`${item.id}: correct "${display}" occurs ${hits} times`);
        if (item.answer.index === undefined || item.answer.index < 0) {
          issues.push(`${item.id}: missing answer index`);
        }
      } else {
        scienceWritten += 1;
      }
    }
    const key = `${item.prompt}|${JSON.stringify(item.table ?? null)}`;
    const previous = prompts.get(key);
    if (previous) issues.push(`${chapter.id}: duplicate prompt ${previous} / ${item.id}`);
    prompts.set(key, item.id);
    if (item.hints.length < 2) issues.push(`${item.id}: fewer than 2 hints`);
    if (!item.solution) issues.push(`${item.id}: no solution`);
    if (item.scienceDiagram) allDiagrams += 1;
  }

  if (subject === "biology") {
    const nonMcq = practice.filter((item) => item.type !== "mcq");
    if (nonMcq.length) {
      issues.push(`${chapter.id}: biology practice contains ${nonMcq.length} non-MCQ items`);
    }
  }

  const stats = chapterPracticeStats(chapter.id);
  if (stats.total !== practice.length) {
    issues.push(`${chapter.id}: stats total ${stats.total} != ${practice.length}`);
  }
}

for (const grade of [9, 10] as Grade[]) {
  const gradeChapters = chaptersForGrade(grade);
  const order = gradeChapters.map((chapter) => chapterSubject(chapter));
  const sorted = [...order].sort(
    (a, b) => SUBJECT_ORDER.indexOf(a) - SUBJECT_ORDER.indexOf(b),
  );
  if (order.join(",") !== sorted.join(",")) issues.push(`grade ${grade}: chapters not subject-grouped`);

  for (const paper of getPaperCatalog(grade)) {
    const built = buildPaper(paper.id);
    if (!built) {
      issues.push(`paper ${paper.id}: does not build`);
      continue;
    }
    const items = built.sections.flatMap((section) => section.items);
    const marks = items.reduce((sum, item) => sum + item.marks, 0);
    if (marks !== built.totalMarks) {
      issues.push(`paper ${paper.id}: ${marks} marks but declares ${built.totalMarks}`);
    }
    if (items.some((item) => !item.prompt)) issues.push(`paper ${paper.id}: empty prompt`);
    if (new Set(items.map((item) => item.id)).size !== items.length) {
      issues.push(`paper ${paper.id}: duplicate questions`);
    }
    if (paper.subject === "science") {
      if (items.length !== 39) issues.push(`paper ${paper.id}: ${items.length} questions, expected 39`);
      const mcqs = built.sections.find((section) => section.name === "Section A");
      if ((mcqs?.items.length ?? 0) !== 20) {
        issues.push(`paper ${paper.id}: Section A has ${mcqs?.items.length ?? 0} items`);
      }
      if (items.some((item) => !item.answer)) issues.push(`paper ${paper.id}: item without answer`);
    }
  }
}

console.log("chapters", chapters.length, subjectCounts);
console.log("science practice items", { mcqs: scienceMcqs, written: scienceWritten });
console.log("science diagrams", { studyDiagrams: scienceDiagrams, practiceDiagrams: allDiagrams });
console.log("practice counts by subject", practiceCounts);
const focus = ["9-number-systems", "9-polynomials", "9-triangles", "10-trigonometry", "10-triangles", "10-quadratics"];
for (const id of focus) {
  const chapter = chapters.find((candidate) => candidate.id === id);
  if (!chapter) continue;
  const items = chapter.concepts.flatMap((concept) => concept.items);
  const practice = items.filter((item) => isPracticeItem(item, chapterSubject(chapter)));
  const byPrompt = new Map<string, string[]>();
  for (const item of practice) {
    const key = `${item.prompt}|${JSON.stringify(item.table ?? null)}`;
    const bucket = byPrompt.get(key) ?? [];
    bucket.push(item.id);
    byPrompt.set(key, bucket);
  }
  const dupes = [...byPrompt.values()].filter((bucket) => bucket.length > 1);
  console.log(id, practice.length, "unique prompts", byPrompt.size, "dupes", dupes.slice(0, 3));
}
console.log("issues", issues.length);
for (const issue of issues.slice(0, 80)) console.log(" -", issue);
