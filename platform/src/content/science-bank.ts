import type { ContentItem } from "./types";
import { scienceBank9A } from "./science-bank-9-a";
import { scienceBank9B } from "./science-bank-9-b";
import { scienceBank10A } from "./science-bank-10-a";
import { scienceBank10B } from "./science-bank-10-b";
import { scienceBank10C } from "./science-bank-10-c";

/**
 * Science practice banks sit beside the authored concept checks. Biology is
 * MCQ-only; chemistry mixes objective recall with written reasoning; physics
 * is numerical and quantitative throughout.
 */
export const sciencePracticeItemsByChapter: Record<string, ContentItem[]> = {
  ...scienceBank9A,
  ...scienceBank9B,
  ...scienceBank10A,
  ...scienceBank10B,
  ...scienceBank10C,
};

export const SCIENCE_PRACTICE_TOTAL = Object.values(sciencePracticeItemsByChapter).reduce(
  (sum, items) => sum + items.length,
  0,
);
