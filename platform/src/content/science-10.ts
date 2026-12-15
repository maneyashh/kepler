import { science10A } from "./science-10-a";
import { science10B } from "./science-10-b";
import { science10C } from "./science-10-c";
import { toChapter, type ScienceChapterSpec } from "./science-utils";

export const science10Specs: ScienceChapterSpec[] = [...science10A, ...science10B, ...science10C];

export const science10 = science10Specs.map((spec) => toChapter(spec, 10));

export const scienceStudy10: Record<string, ScienceChapterSpec["study"]> = Object.fromEntries(
  science10Specs.map((spec) => [spec.id, spec.study]),
);
