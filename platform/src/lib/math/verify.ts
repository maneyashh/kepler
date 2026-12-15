import { all, create, type MathNode } from "mathjs";
import type { ContentItem } from "@/content/types";
import { normalizeAnswer, superscriptToCaret } from "@/lib/utils";

const math = create(all, {});

const ALLOWED_FUNCTIONS = new Set([
  "sqrt",
  "cbrt",
  "abs",
  "sin",
  "cos",
  "tan",
  "log",
  "log10",
  "ln",
  "exp",
  "pow",
  "factorial",
  "nthRoot",
  "round",
  "floor",
  "ceil",
]);

const ALLOWED_VARIABLES = new Set(["x", "y", "z", "a", "b", "c", "n", "p", "q", "r", "k", "m", "t"]);

type Parsed = {
  node: MathNode;
  variables: string[];
};

export type VerifyResult = {
  correct: boolean;
  expected: string;
  detail?: string;
};

function parseSafe(input: string): Parsed | null {
  if (!input || input.length > 240) return null;
  try {
    const node = math.parse(input);
    const variables = new Set<string>();
    let allowed = true;
    node.traverse((child, _path, parent) => {
      const type = child.type;
      if (type === "AssignmentNode" || type === "FunctionAssignmentNode" || type === "BlockNode") {
        allowed = false;
      }
      if (type === "SymbolNode") {
        // The function name in sqrt(x) or sin(x) is a SymbolNode too; it is not a variable.
        const parentNode = parent as (MathNode & { fn?: MathNode }) | null;
        if (parentNode?.type === "FunctionNode" && parentNode.fn === child) return;
        const name = (child as unknown as { name: string }).name;
        const isConstant = name === "pi" || name === "e" || name === "tau";
        if (!isConstant && !ALLOWED_VARIABLES.has(name)) allowed = false;
        if (!isConstant) variables.add(name);
      }
      if (type === "FunctionNode") {
        const fn = (child as unknown as { fn: { name?: string } }).fn;
        const name = fn?.name;
        if (name && !ALLOWED_FUNCTIONS.has(name)) allowed = false;
      }
    });
    if (!allowed) return null;
    return { node, variables: [...variables] };
  } catch {
    return null;
  }
}

function numericClose(a: number, b: number) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
  const diff = Math.abs(a - b);
  return diff < 1e-7 || diff < 1e-7 * Math.max(Math.abs(a), Math.abs(b));
}

function sameBySimplification(left: Parsed, right: Parsed) {
  try {
    const difference = math.simplify(`(${left.node.toString()}) - (${right.node.toString()})`);
    if (!difference) return false;
    const evaluated = difference.evaluate({});
    return typeof evaluated === "number" && numericClose(evaluated, 0);
  } catch {
    return false;
  }
}

function sameBySampling(left: Parsed, right: Parsed) {
  const variables = [...new Set([...left.variables, ...right.variables])];
  if (variables.length === 0) {
    try {
      const a = left.node.evaluate({});
      const b = right.node.evaluate({});
      return typeof a === "number" && typeof b === "number" && numericClose(a, b);
    } catch {
      return false;
    }
  }
  let compared = 0;
  for (let attempt = 0; attempt < 24; attempt += 1) {
    const scope: Record<string, number> = {};
    for (const variable of variables) {
      scope[variable] = Math.round((Math.random() * 6 - 3) * 8) / 8 || 0.375;
    }
    try {
      const a = left.node.evaluate(scope);
      const b = right.node.evaluate(scope);
      if (typeof a !== "number" || typeof b !== "number") continue;
      if (!Number.isFinite(a) || !Number.isFinite(b)) continue;
      compared += 1;
      if (!numericClose(a, b)) return false;
    } catch {
      continue;
    }
  }
  return compared >= 6;
}

export function expressionsEqual(student: string, expected: string) {
  const cleanStudent = toMathInput(student);
  const cleanExpected = toMathInput(expected);
  if (normalizeAnswer(cleanStudent) === normalizeAnswer(cleanExpected)) return true;
  const a = parseSafe(cleanStudent);
  const b = parseSafe(cleanExpected);
  if (!a || !b) return false;
  return sameBySimplification(a, b) || sameBySampling(a, b);
}

const FUNCTION_NAMES = "sin|cos|tan|sec|cosec|csc|cot";

/**
 * Students type maths the way it looks on paper: √3, x², sin²x, 30°.
 * Rewrite those into the function-call form the parser understands.
 */
function toMathInput(value: string) {
  return stripEquationPrefix(
    superscriptToCaret(value)
      .replace(/[−–—]/g, "-")
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/√\s*\(?([0-9a-zA-Z.]+)\)?/g, "sqrt($1)")
      .replace(/π/g, "pi")
      .replace(/\b(sin|cos|tan|sec|cosec|csc|cot)\s*\^\s*2\s*(\([^()]*\)|[a-zA-Z])/gi, (_match, fn: string, arg: string) => {
        const inner = arg.startsWith("(") ? arg.slice(1, -1) : arg;
        return `${fn}(${inner})^2`;
      })
      // Students write 2√3 or 20√3/3; maths treats that as 2 × √3.
      .replace(/(\d)\s*(sqrt|cbrt|abs|sin|cos|tan|sec|cosec|csc|cot|log|ln|pi)\b/gi, "$1*$2")
      .replace(/\s*°\s*/g, "")
      .trim(),
  );
}

function stripEquationPrefix(value: string) {
  return value
    .replace(/^\s*[a-zA-Z]\s*=\s*/, "")
    .replace(/^\s*[a-zA-Z]\s*:\s*/, "")
    .trim();
}

function splitAnswers(value: string) {
  return value
    .split(/,|;|\bor\b|\band\b/gi)
    .map((part) => part.trim())
    .filter(Boolean);
}

function normalizeText(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[−–—]/g, "-")
    .replace(/\s+/g, " ")
    .replace(/^["'`]+|["'`]+$/g, "")
    .replace(/[.!?,;:]+$/g, "")
    .trim();
}

function sameSet(student: string, expected: string[]) {
  const parts = splitAnswers(student);
  if (parts.length !== expected.length) return false;
  const used = new Set<number>();
  for (const part of parts) {
    const index = expected.findIndex(
      (candidate, i) => !used.has(i) && expressionsEqual(part, candidate),
    );
    if (index === -1) return false;
    used.add(index);
  }
  return true;
}

function numericFromExpression(input: string): number {
  const direct = Number(input);
  if (Number.isFinite(direct)) return direct;
  const parsed = parseSafe(toMathInput(input));
  if (!parsed || parsed.variables.length > 0) return NaN;
  try {
    const evaluated = parsed.node.evaluate({});
    return typeof evaluated === "number" && Number.isFinite(evaluated) ? evaluated : NaN;
  } catch {
    return NaN;
  }
}

export function verifyItem(item: ContentItem, rawAnswer: string): VerifyResult {
  const answer = rawAnswer ?? "";
  const expected = item.answer.display ?? item.answer.value ?? "";

  switch (item.type) {
    case "mcq": {
      const index = Number(answer);
      return {
        correct: Number.isInteger(index) && index === item.answer.index,
        expected,
      };
    }
    case "numeric": {
      const unitless = stripEquationPrefix(answer)
        .replace(/,/g, "")
        .replace(
          /\s*(sq\.?\s*(cm|m|km)|cu\.?\s*(cm|m|km)|degrees?|deg|°|°C|K|cm|mm|km|kg|g|mg|m\/s²|m\/s2|m\/s|km\/h|g\/cm³|kg\/m³|g\/mol|mol|mL|L|J|kJ|N|W|kW|Wh|kWh|Pa|Hz|V|A|Ω|ohm|C|T|Wb|units?|marks?|%)\s*$/i,
          "",
        )
        .trim();
      const student = numericFromExpression(unitless);
      const target = numericFromExpression(item.answer.value ?? "");
      const correct =
        Number.isFinite(student) &&
        Number.isFinite(target) &&
        (Math.abs(student - target) < 1e-6 ||
          Math.abs(student - target) < 1e-6 * Math.max(1, Math.abs(target)));
      return { correct, expected };
    }
    case "expression": {
      const correct = expressionsEqual(answer, item.answer.value ?? expected);
      return { correct, expected };
    }
    case "multi": {
      const correct = sameSet(answer, item.answer.values ?? []);
      return { correct, expected };
    }
    case "worked":
    case "text": {
      const accepted = item.answer.accepted ?? [
        item.answer.value ?? item.answer.display ?? "",
      ];
      const normalized = normalizeText(answer);
      const correct = accepted.some((candidate) => normalizeText(candidate) === normalized);
      return { correct, expected };
    }
    case "ordered": {
      const accepted = item.answer.accepted ?? [];
      const normalized = normalizeText(answer);
      const correct = accepted.some((candidate) => normalizeText(candidate) === normalized);
      return { correct, expected };
    }
    default:
      return { correct: false, expected };
  }
}

export function coachLine(correct: boolean, hints: number, misconception?: string) {
  if (correct && hints === 0) {
    return "Clean. That is exactly the reasoning I wanted to see.";
  }
  if (correct && hints > 0) {
    return "Correct, and you got there with a hint. Try the next one without it — that is where it sticks.";
  }
  if (misconception) {
    return `Not yet. The idea underneath is worth checking: ${misconception}`;
  }
  return "Not yet. Look at the method rather than the answer, then try the next one.";
}
