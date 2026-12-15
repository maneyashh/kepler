import { chapters, chapterSubject, concepts, totalItems, type ContentItem } from "@/content";
import { paperShortByGrade, paperMcqsByGrade } from "@/content/challenge-bank";
import { paperProblemsByGrade } from "@/content/paper-problems";
import { masterPaperItems } from "@/content/master-paper";
import { verifyItem } from "@/lib/math/verify";

export type AuditIssue = {
  itemId: string;
  conceptId: string;
  problem: string;
};

function canonicalAnswer(item: ContentItem): string {
  switch (item.type) {
    case "mcq":
      return String(item.answer.index ?? "");
    case "numeric":
    case "expression":
      return item.answer.value ?? "";
    case "multi":
      return (item.answer.values ?? []).join(", ");
    case "worked":
      return item.answer.display ?? "";
    case "text":
    case "ordered":
      return item.answer.accepted?.[0] ?? item.answer.value ?? "";
    default:
      return "";
  }
}

export function auditContent() {
  const issues: AuditIssue[] = [];
  const seenItems = new Set<string>();
  const seenConcepts = new Set<string>();

  for (const chapter of chapters) {
    const subject = chapterSubject(chapter);
    if (chapter.concepts.length === 0) {
      issues.push({
        itemId: "-",
        conceptId: chapter.id,
        problem: "Chapter has no concepts.",
      });
    }
    for (const concept of chapter.concepts) {
      if (seenConcepts.has(concept.id)) {
        issues.push({ itemId: "-", conceptId: concept.id, problem: "Duplicate concept id." });
      }
      seenConcepts.add(concept.id);

      if (concept.items.length < 5) {
        issues.push({
          itemId: "-",
          conceptId: concept.id,
          problem: `Only ${concept.items.length} items; worksheet needs at least 5.`,
        });
      }
      if (!concept.worked.steps.length || !concept.worked.answer || !concept.worked.problem) {
        issues.push({
          itemId: "-",
          conceptId: concept.id,
          problem: "Worked example is incomplete.",
        });
      }
      if (!concept.outcome || !concept.why) {
        issues.push({ itemId: "-", conceptId: concept.id, problem: "Outcome or why is missing." });
      }
      if (concept.grade !== chapter.grade) {
        issues.push({
          itemId: "-",
          conceptId: concept.id,
          problem: "Concept grade does not match its chapter.",
        });
      }
      if (concept.chapterNo !== chapter.no) {
        issues.push({
          itemId: "-",
          conceptId: concept.id,
          problem: "Concept chapter number does not match its chapter.",
        });
      }
      for (const prerequisite of concept.prerequisites) {
        if (!seenConcepts.has(prerequisite)) {
          const existsLater = chapters.some((candidate) =>
            candidate.concepts.some((item) => item.id === prerequisite),
          );
          if (existsLater) continue;
          issues.push({
            itemId: "-",
            conceptId: concept.id,
            problem: `Unknown prerequisite "${prerequisite}".`,
          });
        }
      }

      for (const item of concept.items) {
        if (seenItems.has(item.id)) {
          issues.push({ itemId: item.id, conceptId: concept.id, problem: "Duplicate item id." });
        }
        seenItems.add(item.id);

        if (item.prompt.trim().length < 4) {
          issues.push({ itemId: item.id, conceptId: concept.id, problem: "Prompt too short." });
        }
        if (!item.solution || item.solution.trim().length < 3) {
          issues.push({ itemId: item.id, conceptId: concept.id, problem: "Missing solution." });
        }
        if (!Array.isArray(item.hints) || item.hints.length < 2) {
          issues.push({ itemId: item.id, conceptId: concept.id, problem: "Needs at least 2 hints." });
        }
        if (item.hints.some((hint) => !hint || hint.trim().length < 3)) {
          issues.push({ itemId: item.id, conceptId: concept.id, problem: "Blank hint." });
        }
        if (item.type === "mcq") {
          if (!item.options || item.options.length < 2) {
            issues.push({
              itemId: item.id,
              conceptId: concept.id,
              problem: "MCQ needs at least 2 options.",
            });
          }
          if (
            typeof item.answer.index !== "number" ||
            !item.options ||
            item.answer.index < 0 ||
            item.answer.index >= item.options.length
          ) {
            issues.push({
              itemId: item.id,
              conceptId: concept.id,
              problem: "MCQ answer index is out of range.",
            });
          }
        }
        if (item.type === "multi" && (!item.answer.values || item.answer.values.length === 0)) {
          issues.push({
            itemId: item.id,
            conceptId: concept.id,
            problem: "Multi-answer item has no values.",
          });
        }

        const canonical = canonicalAnswer(item);
        if (subject === "maths") {
          const result = verifyItem(item, canonical);
          if (!result.correct) {
            issues.push({
              itemId: item.id,
              conceptId: concept.id,
              problem: `Canonical answer "${canonical}" does not verify.`,
            });
          }
        } else {
          // Science written questions are self-marked against the printed
          // solution, so they are not run through the numeric answer checker.
          // MCQs, however, must have exactly one correct option.
          const display = item.answer.display ?? item.answer.value ?? "";
          if (!canonical.trim() && !display.trim()) {
            issues.push({
              itemId: item.id,
              conceptId: concept.id,
              problem: "Science item has no answer.",
            });
          }
          if (item.type === "mcq" && item.options) {
            const hits = item.options.filter((option) => option === display).length;
            if (hits !== 1) {
              issues.push({
                itemId: item.id,
                conceptId: concept.id,
                problem: `Correct option "${display}" appears ${hits} times.`,
              });
            }
          }
        }
      }
    }
  }

  // Paper-only items live outside the chapter tree, so audit them separately.
  const paperItems = [
    ...paperShortByGrade[9],
    ...paperShortByGrade[10],
    ...paperMcqsByGrade[9],
    ...paperMcqsByGrade[10],
    ...paperProblemsByGrade[9].map((problem) => problem.item),
    ...paperProblemsByGrade[10].map((problem) => problem.item),
    ...masterPaperItems,
  ];
  for (const item of paperItems) {
    if (seenItems.has(item.id)) {
      issues.push({ itemId: item.id, conceptId: "paper", problem: "Duplicate item id." });
    }
    seenItems.add(item.id);
    if (item.hints.length < 2) {
      issues.push({ itemId: item.id, conceptId: "paper", problem: "Needs at least 2 hints." });
    }
    const canonical = canonicalAnswer(item);
    if (!verifyItem(item, canonical).correct) {
      issues.push({
        itemId: item.id,
        conceptId: "paper",
        problem: `Canonical answer "${canonical}" does not verify.`,
      });
    }
  }

  return {
    ok: issues.length === 0,
    chapters: chapters.length,
    concepts: concepts.length,
    items: totalItems(),
    issues,
  };
}
