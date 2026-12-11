import type { ContentItem } from "./types";
import { challenge9 } from "./challenge-9";
import { challenge10 } from "./challenge-10";
import { paperMcqsByGrade, paperShortByGrade } from "./paper-bank";
import { PRELIM } from "./challenge-utils";

/** Hard, written-answer items that practice serves, keyed by chapter. */
export const challengeItemsByChapter: Record<string, ContentItem[]> = {
  ...challenge9,
  ...challenge10,
};

/** Paper-only items are audited separately from the chapter tree. */
export { paperMcqsByGrade, paperShortByGrade };

export const paperBank = { paperShortByGrade, paperMcqsByGrade };

export const CHALLENGE_TOTAL = Object.values(challengeItemsByChapter).reduce(
  (sum, items) => sum + items.length,
  0,
);

export { PRELIM };
