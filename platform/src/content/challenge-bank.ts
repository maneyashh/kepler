import type { ContentItem } from "./types";
import { challenge9 } from "./challenge-9";
import { challenge10 } from "./challenge-10";
import { hardDrill9 } from "./hard-drill-9";
import { hardDrill10 } from "./hard-drill-10";
import { paperMcqsByGrade, paperShortByGrade } from "./paper-bank";
import { PRELIM } from "./challenge-utils";

/** The five hand-authored challenge questions per chapter. */
export const challengeItemsByChapter: Record<string, ContentItem[]> = {
  ...challenge9,
  ...challenge10,
};

/** The 95 generated-but-original hard-drill questions per chapter. */
export const hardDrillByChapter: Record<string, ContentItem[]> = {
  ...hardDrill9,
  ...hardDrill10,
};

/**
 * The complete practice bank. Every chapter has 100 items: five hand-authored
 * challenge questions plus 95 deterministic hard-drill questions across five
 * problem families. Nothing is copied verbatim from a textbook or board paper.
 */
export const practiceItemsByChapter: Record<string, ContentItem[]> = Object.fromEntries(
  Object.keys({ ...challengeItemsByChapter, ...hardDrillByChapter }).map((chapterId) => [
    chapterId,
    [
      ...(challengeItemsByChapter[chapterId] ?? []),
      ...(hardDrillByChapter[chapterId] ?? []),
    ],
  ]),
);

/** Paper-only items are audited separately from the chapter tree. */
export { paperMcqsByGrade, paperShortByGrade };

export const paperBank = { paperShortByGrade, paperMcqsByGrade };

export const CHALLENGE_TOTAL = Object.values(challengeItemsByChapter).reduce(
  (sum, items) => sum + items.length,
  0,
);

export const PRACTICE_TOTAL = Object.values(practiceItemsByChapter).reduce(
  (sum, items) => sum + items.length,
  0,
);

export { PRELIM };
