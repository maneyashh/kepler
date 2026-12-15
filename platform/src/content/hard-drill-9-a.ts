import type { ContentItem } from "./types";
import {
  buildChapterDrill,
  cycle,
  gcd,
  linearEquation,
  polynomial,
  PYTHAGOREAN_TRIPLES,
} from "./drill-utils";

function numberSystems(index: number): ContentItem[] {
  const pairs: [number, number][] = [
    [3, 2], [5, 2], [5, 3], [7, 3], [7, 5],
    [10, 7], [11, 6], [11, 7], [13, 5], [13, 10],
    [14, 11], [15, 7], [17, 11], [17, 13], [19, 14],
    [21, 10], [22, 15], [23, 17], [26, 21], [29, 18],
    [30, 17], [31, 12], [33, 20], [34, 15], [35, 22],
    [37, 26], [38, 21], [39, 28], [41, 30],
  ];
  return buildChapterDrill("9-number-systems", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const [a, b] = cycle(pairs, v);
        const difference = a - b;
        const answer = difference === 1 ? `√${a} + √${b}` : `(√${a} + √${b})/${difference}`;
        return {
          prompt: `Rationalise the denominator of 1/(√${a} − √${b}).`,
          answer,
          hints: ["Multiply numerator and denominator by the conjugate √a + √b.", "Use (√a − √b)(√a + √b) = a − b."],
          solution: `1/(√${a} − √${b}) × (√${a} + √${b})/(√${a} + √${b}) = (√${a} + √${b})/(${a} − ${b})${difference === 1 ? ` = √${a} + √${b}` : ""}.`,
          label: "3-mark · rationalisation",
        };
      }
      case 1: {
        const [a, b] = cycle(pairs, v);
        return {
          prompt: `Simplify (√${a} + √${b})².`,
          answer: `${a + b} + 2√${a * b}`,
          hints: ["Use (x + y)² = x² + 2xy + y².", "Square each surd and add twice their product."],
          solution: `(√${a} + √${b})² = ${a} + ${b} + 2√${a * b} = ${a + b} + 2√${a * b}.`,
          label: "3-mark · surd expansion",
        };
      }
      case 2: {
        const n = 2 + v;
        return {
          prompt: `If x = ${n} + √${n * n - 1}, find x² + 1/x².`,
          answer: String(4 * n * n - 2),
          hints: ["Find 1/x by rationalising.", "x + 1/x = 2n."],
          solution: `1/x = ${n} − √${n * n - 1}. So x + 1/x = ${2 * n}. Hence x² + 1/x² = (${2 * n})² − 2 = ${4 * n * n - 2}.`,
          label: "4-mark · surd identity",
        };
      }
      case 3: {
        const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109];
        const p = cycle(primes, v);
        return {
          prompt: `Prove that √${p} is irrational.`,
          answer: `√${p} is irrational.`,
          hints: [`Assume √${p} = a/b with a, b coprime.`, `Use the fact that if ${p} divides a², then ${p} divides a.`],
          solution: `Assume √${p} = a/b in lowest terms. Then ${p}b² = a². Since ${p} is prime and divides a², it divides a; write a = ${p}t. Substituting gives b² = ${p}t², so ${p} divides b. This contradicts coprimality. Hence √${p} is irrational.`,
          label: "5-mark · irrationality proof",
        };
      }
      default: {
        const [a, b] = cycle(pairs, v);
        const numerator = 2 * (a + b);
        const denominator = a - b;
        const g = gcd(numerator, denominator);
        const answer =
          denominator / g === 1 ? String(numerator / g) : `${numerator / g}/${denominator / g}`;
        return {
          prompt: `Simplify (√${a} + √${b})/(√${a} − √${b}) + (√${a} − √${b})/(√${a} + √${b}).`,
          answer,
          hints: ["Take the LCM of the two fractions.", "Use (x + y)² + (x − y)² = 2(x² + y²)."],
          solution: `The expression equals 2(a + b)/(a − b) = 2(${a} + ${b})/(${a} − ${b}) = ${answer}.`,
          label: "5-mark · surd simplification",
        };
      }
    }
  }, 145);
}

function polynomials9(index: number): ContentItem[] {
  const roots: [number, number][] = [
    [2, 3], [1, 5], [-2, 4], [3, 7], [-1, 6],
    [4, 9], [-3, 5], [2, 8], [6, 7], [-4, 3],
    [5, 8], [1, 9], [-2, 7], [4, 6], [3, 10],
    [-5, 2], [6, 9], [7, 8], [2, 11], [3, 12],
    [-3, 10], [5, 12], [8, 9], [-6, 4], [2, 13],
    [7, 11], [-4, 9], [5, 14], [6, 11],
  ];
  const triples: [number, number, number][] = [
    [1, 2, 3], [2, 3, 4], [-1, 2, 5], [1, -2, 4], [3, 4, 5],
    [-2, 3, 6], [2, 5, 7], [1, 6, 8], [-3, 2, 4], [4, 5, 6],
    [1, 3, 9], [2, -3, 5], [-1, 4, 7], [3, 6, 8], [2, 4, 11],
    [-2, 5, 9], [1, 7, 10], [4, 7, 8], [3, 8, 12], [2, 3, 7],
    [3, -2, 5], [-1, 3, 6], [5, 6, 7], [2, 5, 9], [1, -4, 6],
    [4, 5, 9], [-2, 6, 7], [3, 7, 11], [1, 8, 12],
  ];
  const factor = (root: number) => `(x ${root >= 0 ? "−" : "+"} ${Math.abs(root)})`;
  return buildChapterDrill("9-polynomials", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const [r1, r2] = cycle(roots, v);
        const a = 2 + (v % 3);
        return {
          prompt: `Factorise completely: ${polynomial([a, -a * (r1 + r2), a * r1 * r2])}.`,
          answer: `${a}${factor(r1)}${factor(r2)}`,
          hints: ["Take out the common numerical factor first.", "Then factorise the remaining quadratic by splitting the middle term."],
          solution: `Taking out ${a} leaves a quadratic with roots ${r1} and ${r2}. That quadratic factorises as ${factor(r1)}${factor(r2)}, so the complete factorisation is ${a}${factor(r1)}${factor(r2)}.`,
          label: "3-mark · factorisation",
        };
      }
      case 1: {
        const a = -3 + (v % 7);
        const b = -5 + (v % 9);
        const r1 = 1 + a + b + 6;
        const r2 = -1 + a - b + 6;
        return {
          prompt: `The polynomial p(x) = x³ + ax² + bx + 6 leaves remainders ${r1} and ${r2} when divided by (x − 1) and (x + 1) respectively. Find a and b.`,
          answer: `a = ${a}, b = ${b}`,
          hints: ["Use the remainder theorem: p(1) = first remainder and p(−1) = second remainder.", "Solve the resulting pair of linear equations in a and b."],
          solution: `p(1) = 1 + a + b + 6 = ${r1}, so a + b = ${r1 - 7}. Also p(−1) = −1 + a − b + 6 = ${r2}, so a − b = ${r2 - 5}. Adding gives 2a = ${2 * a}, so a = ${a}; then b = ${b}.`,
          label: "3-mark · remainder theorem",
        };
      }
      case 2: {
        const [r1, r2, r3] = cycle(triples, v);
        const s1 = r1 + r2 + r3;
        const s2 = r1 * r2 + r2 * r3 + r3 * r1;
        const s3 = r1 * r2 * r3;
        return {
          prompt: `If ${factor(r1)} and ${factor(r2)} are factors of x³ + kx² + mx ${s3 >= 0 ? "−" : "+"} ${Math.abs(s3)}, find k and m, and factorise the cubic completely.`,
          answer: `k = ${-s1}, m = ${s2}; ${factor(r1)}${factor(r2)}${factor(r3)}`,
          hints: ["Let the third factor be (x − r₃) and compare coefficients.", "Expand the product of the three linear factors."],
          solution: `Write the cubic as ${factor(r1)}${factor(r2)}${factor(r3)} = ${polynomial([1, -s1, s2, -s3])}. Comparing coefficients gives k = ${-s1} and m = ${s2}. The third factor is ${factor(r3)}, so the complete factorisation is ${factor(r1)}${factor(r2)}${factor(r3)}.`,
          label: "4-mark · factor theorem",
        };
      }
      case 3: {
        const n = 3 + v;
        const square = n * n - 2;
        const cube = n ** 3 - 3 * n;
        const fourth = square * square - 2;
        return {
          prompt: `If x + 1/x = ${n}, find x² + 1/x², x³ + 1/x³ and x⁴ + 1/x⁴.`,
          answer: `x² + 1/x² = ${square}, x³ + 1/x³ = ${cube}, x⁴ + 1/x⁴ = ${fourth}`,
          hints: ["Square x + 1/x to find x² + 1/x².", "Use x³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x).", "Square x² + 1/x² to find x⁴ + 1/x⁴."],
          solution: `x² + 1/x² = ${n}² − 2 = ${square}. x³ + 1/x³ = ${n}³ − 3(${n}) = ${cube}. x⁴ + 1/x⁴ = (${square})² − 2 = ${fourth}.`,
          label: "4-mark · symmetric identities",
        };
      }
      default: {
        const [r1, r2, r3] = cycle(triples, v);
        const a = 2 + (v % 2);
        const s1 = r1 + r2 + r3;
        const s2 = r1 * r2 + r2 * r3 + r3 * r1;
        const s3 = r1 * r2 * r3;
        return {
          prompt: `Factorise completely: ${polynomial([a, -a * s1, a * s2, -a * s3])}.`,
          answer: `${a}${factor(r1)}${factor(r2)}${factor(r3)}`,
          hints: ["Take out the common numerical factor first.", "Find one root of the cubic by inspection, then divide by the corresponding linear factor."],
          solution: `Taking out ${a} leaves a cubic with roots ${r1}, ${r2} and ${r3}. Hence the complete factorisation is ${a}${factor(r1)}${factor(r2)}${factor(r3)}.`,
          label: "5-mark · cubic factorisation",
        };
      }
    }
  }, 145);
}

function coordinate9(index: number): ContentItem[] {
  return buildChapterDrill("9-coordinate", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const [h, vertical, d] = cycle(PYTHAGOREAN_TRIPLES, v);
        const bx = 1 + (v % 5);
        const py = 2 + (v % 4);
        const qy = py + vertical;
        return {
          prompt: `Find the possible values of x if the distance between (x, ${py}) and (${bx}, ${qy}) is ${d} units.`,
          answer: `x = ${bx - h} or x = ${bx + h}`,
          hints: ["Use the distance formula and square both sides.", "The vertical difference is fixed; solve a quadratic in x."],
          solution: `(x − ${bx})² + (${qy} − ${py})² = ${d}², so (x − ${bx})² + ${vertical}² = ${d}². Hence (x − ${bx})² = ${d * d - vertical * vertical} = ${h * h}, giving x = ${bx} ± ${h}, that is x = ${bx - h} or x = ${bx + h}.`,
          label: "3-mark · distance formula",
        };
      }
      case 1: {
        const a1 = 1 + v;
        const a2 = a1 + 1;
        const b1 = 1 + (v % 4);
        const b2 = b1 + 1;
        const x = (a2 * a2 + b2 * b2 - a1 * a1 - b1 * b1) / 2;
        return {
          prompt: `Find the point on the x-axis that is equidistant from A(${a1}, ${b1}) and B(${a2}, ${b2}).`,
          answer: `(${x}, 0)`,
          hints: ["Let the required point be (x, 0).", "Equate the squares of its distances from A and B."],
          solution: `Let P = (x, 0). PA² = (x − ${a1})² + ${b1}² and PB² = (x − ${a2})² + ${b2}². Setting PA² = PB² and simplifying gives x = ${x}. Hence the point is (${x}, 0).`,
          label: "3-mark · equidistant point",
        };
      }
      case 2: {
        const base = 2 * (2 + (v % 5));
        const height = 3 + (v % 6);
        const px = 1 + (v % 4);
        const py = 2 + (v % 5);
        const offset = 1 + (v % 5);
        const area = (base * height) / 2;
        return {
          prompt: `Find the area of the triangle with vertices A(${px}, ${py}), B(${px + base}, ${py}) and C(${px + offset}, ${py + height}).`,
          answer: `${area} square units`,
          hints: ["Use the area formula for a triangle given its vertices.", "Alternatively, take AB as the base and find the perpendicular height."],
          solution: `AB is horizontal with length ${base}. The perpendicular distance of C from AB is ${height}. Area = ½ × ${base} × ${height} = ${area} square units.`,
          label: "4-mark · area of a triangle",
        };
      }
      case 3: {
        const ax = 1 + v;
        const ay = 2 + (v % 4);
        const bx = ax + 3 + (v % 3);
        const by = ay + 1 + (v % 2);
        const cx = bx + 2 + (v % 2);
        const cy = by + 3 + (v % 3);
        const d1x = ax + cx - bx;
        const d1y = ay + cy - by;
        const d2x = ax + bx - cx;
        const d2y = ay + by - cy;
        const d3x = bx + cx - ax;
        const d3y = by + cy - ay;
        return {
          prompt: `Three vertices of a parallelogram are A(${ax}, ${ay}), B(${bx}, ${by}) and C(${cx}, ${cy}). Find the coordinates of the fourth vertex in all three possible ways.`,
          answer: `(${d1x}, ${d1y}), (${d2x}, ${d2y}) or (${d3x}, ${d3y})`,
          hints: ["The diagonals of a parallelogram bisect each other.", "Take each of A, B and C in turn as the vertex opposite the unknown fourth vertex."],
          solution: `If D is opposite B, the midpoint of AC equals the midpoint of BD, giving D = A + C − B = (${d1x}, ${d1y}). If D is opposite C, D = A + B − C = (${d2x}, ${d2y}). If D is opposite A, D = B + C − A = (${d3x}, ${d3y}).`,
          label: "4-mark · fourth vertex of a parallelogram",
        };
      }
      default: {
        const [a, b] = cycle(PYTHAGOREAN_TRIPLES, v);
        const k = 1 + (v % 3);
        const px = 1 + (v % 5);
        const py = 2 + (v % 4);
        const bx = px + a;
        const by = py + b;
        const dx = px - k * b;
        const dy = py + k * a;
        const cx = bx + dx - px;
        const cy = by + dy - py;
        const area = k * (a * a + b * b);
        return {
          prompt: `Show that the points A(${px}, ${py}), B(${bx}, ${by}), C(${cx}, ${cy}) and D(${dx}, ${dy}) form a rectangle. Hence find its area.`,
          answer: `ABCD is a rectangle; area = ${area} square units`,
          hints: ["Show that both pairs of opposite sides are equal.", "Show that the diagonals are equal; a parallelogram with equal diagonals is a rectangle."],
          solution: `AB² = CD² = ${a * a + b * b} and BC² = DA² = ${k * k * (a * a + b * b)}, so ABCD is a parallelogram. Also AC² = BD² = ${(1 + k * k) * (a * a + b * b)}, so the diagonals are equal. Hence ABCD is a rectangle. Its area is AB × BC = √${a * a + b * b} × ${k}√${a * a + b * b} = ${area} square units.`,
          label: "5-mark · rectangle proof",
        };
      }
    }
  });
}

function linear9(index: number): ContentItem[] {
  const fractionNumerators = [4, 5, 7, 8, 10, 11, 13, 14, 16, 17, 19, 20, 22, 23, 25, 26, 28, 29, 31];
  return buildChapterDrill("9-linear-equations", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const x = 2 + (v % 6);
        const y = 3 + (v % 5);
        const a1 = 2 + (v % 3);
        const b1 = 3 + (v % 4);
        let a2 = 1 + ((v + 1) % 4);
        const b2 = 2 + ((v + 2) % 3);
        if (a1 * b2 - a2 * b1 === 0) a2 += 1;
        const c1 = a1 * x + b1 * y;
        const c2 = a2 * x + b2 * y;
        return {
          prompt: `Solve the pair of linear equations ${linearEquation(a1, b1, c1)} and ${linearEquation(a2, b2, c2)}.`,
          answer: `x = ${x}, y = ${y}`,
          hints: ["Eliminate one variable by making its coefficients equal.", "Substitute the value found back into either equation."],
          solution: `The equations are ${linearEquation(a1, b1, c1)} and ${linearEquation(a2, b2, c2)}. Eliminating y gives x = ${x}; substituting back gives y = ${y}.`,
          label: "3-mark · simultaneous equations",
        };
      }
      case 1: {
        const t = 1 + v;
        const son = t;
        const father = 3 * t;
        return {
          prompt: `A father is 3 times as old as his son. After ${t} years, he will be twice as old as his son. Find their present ages.`,
          answer: `Father = ${father} years, son = ${son} years`,
          hints: ["Let the son's present age be s, so the father's age is 3s.", "After t years, form the equation 3s + t = 2(s + t)."],
          solution: `Let the son be s years old; the father is 3s. After ${t} years, 3s + ${t} = 2(s + ${t}). Hence s = ${t}, so the son is ${son} years old and the father is ${father} years old.`,
          label: "3-mark · age problem",
        };
      }
      case 2: {
        const n = cycle(fractionNumerators, v);
        const d = n + 3;
        const t = 2 + (v % 3);
        const newNum = n + t;
        const newDen = d + t;
        const g = gcd(newNum, newDen);
        return {
          prompt: `The denominator of a fraction is 3 more than its numerator. When ${t} is added to both the numerator and the denominator, the fraction becomes ${newNum / g}/${newDen / g}. Find the fraction.`,
          answer: `${n}/${d}`,
          hints: ["Let the numerator be n; then the denominator is n + 3.", "Form an equation from the new fraction and cross-multiply."],
          solution: `Let the fraction be n/(n + 3). Then (n + ${t})/(n + 3 + ${t}) = ${newNum / g}/${newDen / g}. Cross-multiplying and solving gives n = ${n}. Hence the fraction is ${n}/${d}.`,
          label: "4-mark · fraction problem",
        };
      }
      case 3: {
        const tens = 1 + (v % 4);
        const units = tens + 1 + (v % 5);
        const sum = tens + units;
        const difference = 9 * (units - tens);
        const original = 10 * tens + units;
        const reversed = 10 * units + tens;
        return {
          prompt: `The sum of the digits of a two-digit number is ${sum}. When the digits are reversed, the new number is ${difference} more than the original number. Find the number.`,
          answer: `The number is ${original}.`,
          hints: ["Let the tens digit be t and the units digit be u.", "The original number is 10t + u and the reversed number is 10u + t."],
          solution: `Let the number be 10t + u. Then t + u = ${sum} and (10u + t) − (10t + u) = ${difference}, so 9(u − t) = ${difference} and u − t = ${units - tens}. Solving gives t = ${tens} and u = ${units}. Hence the number is ${original} (the reversed number is ${reversed}).`,
          label: "4-mark · two-digit number",
        };
      }
      default: {
        const t = 1 + v;
        const son = t + 4;
        const father = 3 * t + 8;
        return {
          prompt: `Two years ago, a father was 3 times as old as his son. After ${t} years, he will be twice as old as his son. Find their present ages.`,
          answer: `Father = ${father} years, son = ${son} years`,
          hints: ["Let the present ages be f and s.", "Form one equation from the situation two years ago and another from the situation t years later."],
          solution: `Two years ago: f − 2 = 3(s − 2). After ${t} years: f + ${t} = 2(s + ${t}). Solving these equations gives s = ${son} and f = ${father}. Check: two years ago the ages were ${father - 2} and ${son - 2}, and ${father - 2} = 3 × ${son - 2}; after ${t} years they will be ${father + t} and ${son + t}, and ${father + t} = 2 × ${son + t}.`,
          label: "5-mark · age problem with two conditions",
        };
      }
    }
  });
}

function euclid(index: number): ContentItem[] {
  const axiomScenarios: { scenario: string; answer: string }[] = [
    { scenario: "If AB = PQ and BC = QR, then AC = PR.", answer: "Axiom: if equals are added to equals, the wholes are equal." },
    { scenario: "If AB = PQ, then AB − BC = PQ − BC.", answer: "Axiom: if equals are subtracted from equals, the remainders are equal." },
    { scenario: "If two line segments coincide when superimposed, they are equal.", answer: "Axiom: things which coincide with one another are equal." },
    { scenario: "The whole segment AB is greater than its part AC.", answer: "Axiom: the whole is greater than the part." },
    { scenario: "If AB = 2CD and PQ = 2CD, then AB = PQ.", answer: "Axiom: things which are double of the same thing are equal." },
    { scenario: "If AB = CD and CD = EF, then AB = EF.", answer: "Axiom: things which are equal to the same thing are equal to one another." },
    { scenario: "If AB = CD, then CD = AB.", answer: "Axiom: things which are equal to one another are equal." },
    { scenario: "If AB = CD and EF = GH, then AB + EF = CD + GH.", answer: "Axiom: if equals are added to equals, the wholes are equal." },
    { scenario: "If AB = CD and EF = GH, then AB − EF = CD − GH.", answer: "Axiom: if equals are subtracted from equals, the remainders are equal." },
    { scenario: "If AB > CD and CD > EF, then AB > EF.", answer: "Axiom: things which are greater than the same thing are greater than one another." },
    { scenario: "If AB = CD and AB > EF, then CD > EF.", answer: "Axiom: things which are equal to the same thing are equal, and comparison is preserved." },
    { scenario: "If AB + BC = AC and AB + BC = PQ + QR, then AC = PQ + QR.", answer: "Axiom: things which are equal to the same thing are equal to one another." },
    { scenario: "A line segment can be produced indefinitely in either direction.", answer: "Postulate: a terminated line can be produced indefinitely." },
    { scenario: "A circle can be drawn with any centre and any radius.", answer: "Postulate: a circle can be drawn with any centre and any radius." },
    { scenario: "All right angles are equal.", answer: "Postulate: all right angles are equal to one another." },
    { scenario: "Through two distinct points, exactly one straight line passes.", answer: "Postulate: a unique straight line passes through two distinct points." },
    { scenario: "If equals are added to unequals, the wholes are unequal in the same order.", answer: "Axiom: if equals are added to unequals, the wholes are unequal in the same order." },
    { scenario: "The whole segment is greater than each of its parts.", answer: "Axiom: the whole is greater than the part." },
    { scenario: "If AB = PQ and BC = QR, then AB + BC = PQ + QR.", answer: "Axiom: if equals are added to equals, the wholes are equal." },
  ];
  return buildChapterDrill("9-euclid", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const x = 2 + v;
        return {
          prompt: `Points A, B, C and D lie in order on a straight line. If AB = CD = ${x} cm, prove that AC = BD.`,
          answer: "AC = BD by Euclid's axiom: if equals are added to equals, the wholes are equal.",
          hints: ["Write AC = AB + BC and BD = BC + CD.", "Use AB = CD."],
          solution: `AC = AB + BC = ${x} + BC and BD = BC + CD = BC + ${x}. Since both equal BC + ${x}, AC = BD.`,
          label: "3-mark · Euclid's axiom",
        };
      }
      case 1: {
        const x = 2 + v;
        return {
          prompt: `B is the midpoint of AC and C is the midpoint of BD. If AB = ${x} cm, find CD and justify your answer.`,
          answer: `CD = ${x} cm`,
          hints: ["A midpoint divides a segment into two equal parts.", "Use AB = BC and BC = CD."],
          solution: `Since B is the midpoint of AC, BC = AB = ${x} cm. Since C is the midpoint of BD, CD = BC = ${x} cm.`,
          label: "3-mark · midpoint reasoning",
        };
      }
      case 2: {
        const entry = cycle(axiomScenarios, v);
        return {
          prompt: `Name the Euclid axiom or postulate used in the following statement and explain it: ${entry.scenario}`,
          answer: entry.answer,
          hints: ["Decide whether the statement is about addition, subtraction, superposition, comparison, doubling, or a construction postulate.", "Match it with one of Euclid's common notions or postulates."],
          solution: `${entry.scenario} This is justified by the following: ${entry.answer}`,
          label: "4-mark · Euclid's axioms",
        };
      }
      case 3: {
        const x = 2 * (2 + (v % 6));
        let y = 2 * (3 + ((v * 2) % 7));
        if (x === y) y += 2;
        const bd = Math.abs(x - y) / 2;
        return {
          prompt: `Points A, B and C lie in order on a straight line with AB = ${x} cm and BC = ${y} cm. D is the midpoint of AC. Find BD.`,
          answer: `BD = ${bd} cm`,
          hints: ["Find AC = AB + BC.", "D is the midpoint of AC, so AD = AC/2; then BD = |AD − AB|."],
          solution: `AC = ${x} + ${y} = ${x + y} cm, so AD = ${(x + y) / 2} cm. Therefore BD = |${(x + y) / 2} − ${x}| = ${bd} cm.`,
          label: "4-mark · midpoint on a line",
        };
      }
      default: {
        const x = 6 * (2 + v);
        const half = x / 2;
        const mn = half / 3;
        const nb = (2 * half) / 3;
        const an = x - mn;
        return {
          prompt: `M is the midpoint of AB and N lies on MB such that MN : NB = 1 : 2. If AB = ${x} cm, find AN and NB.`,
          answer: `AN = ${an} cm, NB = ${nb} cm`,
          hints: ["Find MB = AB/2.", "Divide MB in the ratio 1 : 2 to get MN and NB."],
          solution: `MB = ${x}/2 = ${half} cm. Since MN : NB = 1 : 2, MN = ${mn} cm and NB = ${nb} cm. Hence AN = AM + MN = ${half} + ${mn} = ${an} cm.`,
          label: "5-mark · dividing a segment",
        };
      }
    }
  });
}

function linesAngles(index: number): ContentItem[] {
  return buildChapterDrill("9-lines-angles", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const a = 2 + (v % 3);
        const c = 3 + (v % 3);
        const x = 2 + (v % 5);
        const b = 10 + (v % 10);
        const d = 180 - b - (a + c) * x;
        return {
          prompt: `Two parallel lines are cut by a transversal. A pair of co-interior angles are (${a}x + ${b})° and (${c}x + ${d})°. Find x.`,
          answer: `x = ${x}`,
          hints: ["Co-interior angles between parallel lines are supplementary.", "Form the equation (a x + b) + (c x + d) = 180."],
          solution: `(${a}x + ${b}) + (${c}x + ${d}) = 180, so ${a + c}x = ${180 - b - d} and x = ${x}.`,
          label: "3-mark · co-interior angles",
        };
      }
      case 1: {
        const ratios: [number, number, number][] = [
          [1, 2, 3], [1, 3, 5], [2, 3, 4], [1, 1, 2], [3, 4, 5],
          [2, 2, 5], [1, 2, 6], [1, 4, 5], [2, 3, 5], [1, 1, 4],
          [1, 2, 2], [2, 4, 6], [1, 3, 6], [2, 5, 8], [1, 5, 6],
          [3, 5, 7], [1, 4, 10], [2, 6, 7], [2, 3, 7], [4, 5, 6],
          [3, 4, 6], [4, 6, 7], [3, 8, 9], [5, 6, 8], [2, 7, 9],
          [4, 7, 10], [5, 8, 9], [3, 10, 11], [7, 8, 9],
        ];
        const [a, b, c] = cycle(ratios, v);
        const total = a + b + c;
        const first = (180 * a) / total;
        const second = (180 * b) / total;
        const third = (180 * c) / total;
        return {
          prompt: `The angles of a triangle are in the ratio ${a} : ${b} : ${c}. Find all three angles.`,
          answer: `${first}°, ${second}°, ${third}°`,
          hints: ["The angles add to 180°.", `There are ${total} equal parts.`],
          solution: `Each part is 180/${total}°. The angles are ${first}°, ${second}° and ${third}°.`,
          label: "3-mark · angles in a ratio",
        };
      }
      case 2: {
        const a = 4 + (v % 3);
        const c = 2 + (v % 3);
        const x = 5 + (v % 5);
        const b = 10 + (v % 10);
        const d = b + (a - c) * x;
        return {
          prompt: `In the figure, a transversal cuts two lines. The alternate interior angles are (${a}x + ${b})° and (${c}x + ${d})°. If the two lines are parallel, find x.`,
          answer: `x = ${x}`,
          hints: ["Alternate interior angles are equal for parallel lines.", "Set the two expressions equal and solve for x."],
          solution: `For parallel lines, ${a}x + ${b} = ${c}x + ${d}. So ${a - c}x = ${d - b}, giving x = ${x}.`,
          label: "4-mark · parallel lines",
        };
      }
      case 3: {
        const interior = 30 + v;
        const exterior = 90 + 2 * v;
        const other = exterior - interior;
        return {
          prompt: `An exterior angle of a triangle is ${exterior}° and one interior opposite angle is ${interior}°. Find the other interior opposite angle.`,
          answer: `${other}°`,
          hints: ["The exterior angle equals the sum of the two interior opposite angles.", "Subtract the known interior angle from the exterior angle."],
          solution: `Other angle = ${exterior}° − ${interior}° = ${other}°.`,
          label: "4-mark · exterior angle",
        };
      }
      default: {
        const ratios: [number, number][] = [
          [1, 2], [2, 3], [1, 3], [2, 7], [4, 5],
          [1, 4], [3, 7], [5, 7], [1, 5], [1, 8],
          [7, 8], [1, 9], [2, 4], [3, 6], [4, 8],
          [5, 10], [6, 12], [7, 11], [8, 10], [5, 13],
          [8, 12], [12, 18], [12, 24], [13, 17], [14, 16],
          [2, 16], [4, 12], [6, 10], [8, 14],
        ];
        const [ra, rb] = cycle(ratios, v);
        const smaller = (180 * ra) / (ra + rb);
        const larger = (180 * rb) / (ra + rb);
        const cx = 2;
        const x = 3 + (v % 5);
        const dx = smaller - cx * x;
        const fy = 3;
        const y = 4 + (v % 5);
        const gy = larger - fy * y;
        return {
          prompt: `Two co-interior angles between parallel lines are in the ratio ${ra} : ${rb}. The smaller angle is (${cx}x + ${dx})° and the larger angle is (${fy}y + ${gy})°. Find x, y and both angles.`,
          answer: `x = ${x}, y = ${y}; angles = ${smaller}° and ${larger}°`,
          hints: ["Co-interior angles are supplementary.", `Use the ratio ${ra}:${rb} to find the two angles, then solve the two linear equations.`],
          solution: `The angles are ${smaller}° and ${larger}°. So ${cx}x + ${dx} = ${smaller}, giving x = ${x}, and ${fy}y + ${gy} = ${larger}, giving y = ${y}.`,
          label: "5-mark · two-variable angle chase",
        };
      }
    }
  }, 145);
}

export const hardDrill9A: Record<string, ContentItem[]> = {
  "9-number-systems": numberSystems(0),
  "9-polynomials": polynomials9(0),
  "9-coordinate": coordinate9(0),
  "9-linear-equations": linear9(0),
  "9-euclid": euclid(0),
  "9-lines-angles": linesAngles(0),
};
