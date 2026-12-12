import type { ContentItem } from "./types";
import { hardDrill10A } from "./hard-drill-10-a";
import { hardDrill10B } from "./hard-drill-10-b";
import { hardDrill10C } from "./hard-drill-10-c";

export const hardDrill10: Record<string, ContentItem[]> = {
  ...hardDrill10A,
  ...hardDrill10B,
  ...hardDrill10C,
};
