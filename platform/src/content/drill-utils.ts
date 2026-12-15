import type { ContentItem, DataTable, DiagramName } from "./types";
import { BOARD, EXEMPLAR, PRELIM } from "./challenge-utils";

export type DrillQuestion = {
  prompt: string;
  answer: string;
  hints: string[];
  solution: string;
  diagram?: DiagramName;
  table?: DataTable;
  source?: string;
  label?: string;
};

export type DrillMaker = (index: number) => DrillQuestion;

export const PRIMES = [
  2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67,
];

export const PYTHAGOREAN_TRIPLES: [number, number, number][] = [
  [3, 4, 5],
  [5, 12, 13],
  [6, 8, 10],
  [7, 24, 25],
  [8, 15, 17],
  [9, 12, 15],
  [9, 40, 41],
  [10, 24, 26],
  [12, 16, 20],
  [12, 35, 37],
  [15, 20, 25],
  [16, 30, 34],
  [18, 24, 30],
  [20, 21, 29],
  [21, 28, 35],
  [24, 32, 40],
  [27, 36, 45],
  [30, 40, 50],
  [33, 44, 55],
  [11, 60, 61],
  [14, 48, 50],
  [20, 48, 52],
  [28, 45, 53],
  [33, 56, 65],
  [36, 77, 85],
  [39, 80, 89],
  [48, 55, 73],
  [65, 72, 97],
  [20, 99, 101],
];

export function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    [x, y] = [y, x % y];
  }
  return x;
}

export function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

export function lcm3(a: number, b: number, c: number): number {
  return lcm(lcm(a, b), c);
}

export function cycle<T>(items: T[], index: number): T {
  return items[index % items.length];
}

export function money(value: number): string {
  return `₹${value.toLocaleString("en-IN")}`;
}

export function round2(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

/** Formats ax + by = c without the ugly "1x" coefficients. */
export function linearEquation(a: number, b: number, c: number, first = "x", second = "y") {
  const term = (coefficient: number, variable: string, isFirst: boolean) => {
    const magnitude = Math.abs(coefficient);
    const body = `${magnitude === 1 ? "" : magnitude}${variable}`;
    if (isFirst) return coefficient < 0 ? `−${body}` : body;
    return coefficient < 0 ? ` − ${body}` : ` + ${body}`;
  };
  return `${term(a, first, true)}${term(b, second, false)} = ${c}`;
}

export function surd(n: number): string {
  const square = Math.sqrt(n);
  if (Number.isInteger(square)) return String(square);
  for (let factor = Math.floor(Math.sqrt(n)); factor >= 2; factor -= 1) {
    if (n % (factor * factor) === 0) {
      const outside = factor;
      const inside = n / (factor * factor);
      return `${outside}√${inside}`;
    }
  }
  return `√${n}`;
}

export function factorizeQuadratic(a: number, b: number): string {
  const sign = b >= 0 ? "+" : "−";
  return `(x ${a >= 0 ? "+" : "−"} ${Math.abs(a)})(x ${sign} ${Math.abs(b)})`;
}

export function quadraticFromRoots(r1: number, r2: number): string {
  const sum = r1 + r2;
  const product = r1 * r2;
  const xTerm =
    sum === 0 ? "" : `${sum > 0 ? "−" : "+"} ${Math.abs(sum) === 1 ? "" : Math.abs(sum)}x`;
  const constant = product === 0 ? "" : `${product > 0 ? "+" : "−"} ${Math.abs(product)}`;
  return `x²${xTerm ? ` ${xTerm}` : ""}${constant ? ` ${constant}` : ""}`;
}

export function polynomial(coeffs: number[]): string {
  const terms: string[] = [];
  coeffs.forEach((coefficient, index) => {
    if (coefficient === 0) return;
    const power = coeffs.length - 1 - index;
    const magnitude = Math.abs(coefficient);
    const variable =
      power === 0 ? "" : power === 1 ? "x" : power === 2 ? "x²" : power === 3 ? "x³" : `x^${power}`;
    const body = `${magnitude === 1 && power > 0 ? "" : magnitude}${variable}`;
    const sign = coefficient < 0 ? "−" : terms.length === 0 ? "" : "+";
    terms.push(`${sign} ${body}`.trim());
  });
  return terms.length ? terms.join(" ") : "0";
}


/**
 * Every maths chapter gets a generated hard-drill bank, which sits beside the
 * five hand-authored challenge questions. The default is 95, making a
 * 100-question practice bank; high-weightage chapters ask for 145 so the
 * chapter total reaches 150. Questions are original, calibrated to the
 * difficulty of CBSE board / Exemplar / RD Sharma / RS Aggarwal work.
 */
export function buildChapterDrill(
  chapterId: string,
  make: DrillMaker,
  count = 95,
): ContentItem[] {
  return Array.from({ length: count }, (_, index) => {
    const sub = index % 5;
    const meta =
      sub === 0
        ? { marks: 3 as const, difficulty: 4 as const, source: BOARD }
        : sub === 1
          ? { marks: 3 as const, difficulty: 4 as const, source: PRELIM }
          : sub === 2
            ? { marks: 4 as const, difficulty: 4 as const, source: EXEMPLAR }
            : sub === 3
              ? { marks: 5 as const, difficulty: 5 as const, source: EXEMPLAR }
              : { marks: 5 as const, difficulty: 5 as const, source: PRELIM };
    const question = make(index);
    const label = question.label
      ? `${meta.marks}-mark · ${question.label.replace(/^\d+-mark · /, "")}`
      : `Hard drill · ${meta.marks} marks`;
    return {
      id: `${chapterId}-hd-${String(index + 1).padStart(3, "0")}`,
      type: "worked" as const,
      difficulty: meta.difficulty,
      prompt: question.prompt,
      answer: { display: question.answer, accepted: [question.answer] },
      hints: question.hints,
      solution: question.solution,
      marks: meta.marks,
      source: question.source ?? meta.source,
      label,
      diagram: question.diagram,
      table: question.table,
    };
  });
}
