import type { ContentItem } from "./types";
import { hardDrill9A } from "./hard-drill-9-a";
import { hardDrill9B } from "./hard-drill-9-b";

export const hardDrill9: Record<string, ContentItem[]> = {
  ...hardDrill9A,
  ...hardDrill9B,
};
