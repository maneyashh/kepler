import { science9A } from "./science-9-a";
import { science9B } from "./science-9-b";
import { toChapter, type ScienceChapterSpec } from "./science-utils";

export const science9Specs: ScienceChapterSpec[] = [...science9A, ...science9B];

export const science9 = science9Specs.map((spec) => toChapter(spec, 9));

export const scienceStudy9: Record<string, ScienceChapterSpec["study"]> = Object.fromEntries(
  science9Specs.map((spec) => [spec.id, spec.study]),
);
