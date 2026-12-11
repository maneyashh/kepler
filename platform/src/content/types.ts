export type Grade = 9 | 10;

export type ItemType = "mcq" | "numeric" | "expression" | "multi" | "text" | "ordered";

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
  concepts: Concept[];
};
