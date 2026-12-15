export type Grade = 9 | 10;

export type Subject = "maths" | "physics" | "chemistry" | "biology";

export type ItemType = "mcq" | "numeric" | "expression" | "multi" | "text" | "ordered" | "worked";

export type DiagramName =
  | "line-segments"
  | "intersecting-lines"
  | "parallel-transversal"
  | "triangle-angles"
  | "triangle-bisectors"
  | "congruent-triangles"
  | "similar-triangles"
  | "midpoint-triangle"
  | "parallelogram"
  | "circle-chord"
  | "circle-tangents"
  | "right-triangle"
  | "ladder"
  | "tower"
  | "two-poles"
  | "tent"
  | "rectangle"
  | "square-quadrants"
  | "coordinate-plane"
  | "parabola"
  | "histogram";

/**
 * Science diagrams are drawn as compact, labelled SVGs. They are deliberately
 * named by the idea they teach, not by the chapter that happens to use them,
 * so one diagram can serve notes, short notes and practice without drifting.
 */
export type ScienceDiagramName =
  | "plant-cell"
  | "animal-cell"
  | "neuron"
  | "reflex-arc"
  | "human-eye"
  | "digestive-system"
  | "heart"
  | "nephron"
  | "flower"
  | "food-chain"
  | "carbon-structures"
  | "ph-scale"
  | "reactivity-series"
  | "electrolysis"
  | "states-of-matter"
  | "motion-graphs"
  | "force-body"
  | "sound-wave"
  | "ear"
  | "ray-mirror"
  | "refraction-slab"
  | "prism-dispersion"
  | "electric-circuit"
  | "magnetic-field"
  | "solenoid"
  | "ac-generator"
  | "domestic-circuit"
  | "covalent-bond"
  | "ionic-bond"
  | "atom-structure"
  | "distillation";

export type DataTable = {
  caption?: string;
  headers: string[];
  rows: string[][];
};

export type ContentItem = {
  id: string;
  type: ItemType;
  difficulty: 1 | 2 | 3 | 4 | 5;
  prompt: string;
  options?: string[];
  answer: {
    value?: string;
    index?: number;
    values?: string[];
    accepted?: string[];
    display?: string;
  };
  hints: [string, string, string] | string[];
  solution: string;
  misconception?: string;
  label?: string;
  source?: string;
  marks?: number;
  diagram?: DiagramName;
  scienceDiagram?: ScienceDiagramName;
  table?: DataTable;
};

export type Misconception = {
  code: string;
  desc: string;
  repair: string;
};

export type Concept = {
  id: string;
  grade: Grade;
  chapterId: string;
  chapterNo: number;
  chapterTitle: string;
  code: string;
  title: string;
  outcome: string;
  why: string;
  minutes: number;
  prerequisites: string[];
  misconceptions: Misconception[];
  worked: { problem: string; steps: string[]; answer: string };
  items: ContentItem[];
};

export type Chapter = {
  id: string;
  grade: Grade;
  no: number;
  title: string;
  blurb: string;
  /** Maths is the default so the existing maths chapter files stay unchanged. */
  subject?: Subject;
  /** Approximate board marks weightage; falls back to the subject table. */
  weightage?: number;
  concepts: Concept[];
};
