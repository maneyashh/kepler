import type { ContentItem, DataTable, DiagramName } from "./types";

export type HardLevel = 3 | 4 | 5;

export const BOARD = "Board pattern · original";
export const EXEMPLAR = "Exemplar-level · original";
export const PRELIM = "School prelim · original";

type Extra = {
  diagram?: DiagramName;
  table?: DataTable;
  source?: string;
  label?: string;
};

/** A written-answer question. Practice is self-paced, so it reveals a worked solution. */
export function w(
  id: string,
  marks: 2 | 3 | 4 | 5,
  difficulty: HardLevel,
  prompt: string,
  answer: string,
  hints: string[],
  solution: string,
  extra: Extra = {},
): ContentItem {
  return {
    id,
    type: "worked",
    difficulty,
    prompt,
    answer: { display: answer, accepted: [answer] },
    hints,
    solution,
    marks,
    source: extra.source ?? BOARD,
    label: extra.label ?? `${marks}-mark question`,
    diagram: extra.diagram,
    table: extra.table,
  };
}

/** A hard one-mark MCQ used in Section A of the paper sets. */
export function q(
  id: string,
  prompt: string,
  options: string[],
  index: number,
  hints: string[],
  solution: string,
  source = BOARD,
): ContentItem {
  return {
    id,
    type: "mcq",
    difficulty: 3,
    prompt,
    options,
    answer: { index, display: options[index] },
    hints,
    solution,
    marks: 1,
    source,
  };
}
