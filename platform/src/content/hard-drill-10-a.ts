import type { ContentItem } from "./types";
import {
  buildChapterDrill,
  cycle,
  gcd,
  lcm,
  lcm3,
  linearEquation,
  money,
  polynomial,
  quadraticFromRoots,
  round2,
} from "./drill-utils";

function realNumbers(index: number): ContentItem[] {
  const variant = Math.floor(index / 5);
  return buildChapterDrill("10-real-numbers", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const pairs: [number, number][] = [
          [84, 120], [96, 404], [72, 180], [126, 168], [144, 180],
          [240, 360], [108, 144], [156, 234], [210, 315], [165, 297],
          [252, 420], [176, 264], [225, 300], [264, 396], [308, 462],
          [350, 525], [429, 572], [495, 660], [588, 735], [616, 784],
          [693, 924], [770, 1155], [825, 990], [882, 1176], [936, 1224],
          [1001, 1144], [1080, 1440], [1155, 1386], [1260, 1575],
        ];
        const [a, b] = cycle(pairs, v);
        const h = gcd(a, b);
        const l = lcm(a, b);
        return {
          prompt: `Find the HCF and LCM of ${a} and ${b}. Verify that HCF × LCM = product of the two numbers.`,
          answer: `HCF = ${h}, LCM = ${l}`,
          hints: ["Write both numbers as products of primes.", "HCF takes the smallest power of each common prime; LCM takes the largest power."],
          solution: `Using prime factorisation, HCF(${a}, ${b}) = ${h} and LCM(${a}, ${b}) = ${l}. Also ${h} × ${l} = ${a} × ${b} = ${a * b}.`,
          label: "3-mark · HCF and LCM",
        };
      }
      case 1: {
        const fractions: [number, number][] = [
          [7, 8], [13, 125], [5, 12], [17, 40], [11, 75],
          [23, 200], [19, 64], [9, 28], [31, 50], [14, 35],
          [21, 60], [33, 80], [7, 24], [29, 160], [17, 625],
          [13, 45], [37, 250], [19, 48], [41, 500], [43, 800],
          [47, 640], [53, 1000], [59, 250], [61, 400], [67, 320],
          [71, 500], [73, 128], [79, 200], [83, 1000],
        ];
        const [p, q] = cycle(fractions, v);
        const reduced = q / gcd(p, q);
        let d = reduced;
        while (d % 2 === 0) d /= 2;
        while (d % 5 === 0) d /= 5;
        const terminating = d === 1;
        return {
          prompt: `Without actually dividing, decide whether ${p}/${q} has a terminating decimal expansion or a non-terminating recurring decimal expansion.`,
          answer: terminating ? "Terminating decimal" : "Non-terminating recurring decimal",
          hints: ["First reduce the fraction.", "A terminating decimal has a denominator of the form 2^m × 5^n."],
          solution: `In lowest terms the denominator is ${reduced}. ${terminating ? `It is of the form 2^m × 5^n, so the decimal terminates.` : `It has a prime factor other than 2 or 5, so the decimal is non-terminating and recurring.`}`,
          label: "3-mark · decimal expansion",
        };
      }
      case 2: {
        const triples: [number, number, number][] = [
          [6, 8, 12], [8, 10, 15], [9, 12, 18], [10, 15, 20], [12, 16, 24],
          [14, 21, 28], [15, 20, 30], [16, 24, 36], [18, 24, 30], [20, 30, 40],
          [21, 28, 35], [24, 32, 40], [25, 30, 45], [27, 36, 45], [28, 35, 42],
          [30, 40, 50], [32, 48, 60], [36, 45, 60], [40, 50, 60], [42, 56, 70],
          [45, 60, 75], [48, 64, 80], [50, 75, 100], [54, 72, 90], [56, 70, 84],
          [60, 72, 90], [63, 84, 105], [64, 80, 96], [66, 88, 110],
        ];
        const [a, b, c] = cycle(triples, v);
        const t = lcm3(a, b, c);
        const totalMinutes = 6 * 60 + t;
        const dayMinutes = totalMinutes % (24 * 60);
        const hour24 = Math.floor(dayMinutes / 60);
        const minutes = dayMinutes % 60;
        const suffix = hour24 < 12 ? "a.m." : "p.m.";
        const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
        const next = `${hour12}:${String(minutes).padStart(2, "0")} ${suffix}`;
        return {
          prompt: `Three bells toll at intervals of ${a}, ${b} and ${c} minutes. If they toll together at 6 a.m., at what time will they next toll together?`,
          answer: next,
          hints: ["The next simultaneous toll is after the LCM of the intervals.", `LCM(${a}, ${b}, ${c}) = ${t} minutes.`],
          solution: `The intervals have LCM ${t} minutes = ${Math.floor(t / 60)} hours ${t % 60} minutes. Adding this to 6 a.m. gives ${next}.`,
          label: "4-mark · LCM application",
        };
      }
      case 3: {
        const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109];
        const p = cycle(primes, v);
        return {
          prompt: `Prove that √${p} is irrational.`,
          answer: `√${p} is irrational.`,
          hints: [`Assume √${p} = a/b with a and b coprime.`, `Square and use the fact that if ${p} divides a², then ${p} divides a.`],
          solution: `Assume √${p} = a/b with integers a, b and b ≠ 0, in lowest terms. Then ${p}b² = a². Since ${p} is prime and divides a², ${p} divides a; write a = ${p}t. Substituting gives b² = ${p}t², so ${p} divides b. Thus ${p} divides both a and b, contradicting coprimality. Hence √${p} is irrational.`,
          label: "5-mark · irrationality proof",
        };
      }
      default: {
        const triples: [number, number, number][] = [
          [4, 6, 8], [6, 8, 12], [8, 12, 15], [10, 15, 20], [12, 18, 24],
          [14, 21, 28], [15, 20, 30], [16, 24, 36], [18, 30, 40], [20, 25, 30],
          [21, 28, 35], [24, 32, 40], [25, 35, 45], [27, 36, 45], [28, 42, 56],
          [30, 40, 50], [32, 48, 60], [36, 45, 60], [40, 50, 60], [42, 56, 70],
          [45, 60, 75], [48, 64, 80], [50, 75, 100], [54, 72, 90], [56, 70, 84],
          [60, 72, 90], [63, 84, 105], [64, 80, 96], [66, 88, 110],
        ];
        const [a, b, c] = cycle(triples, v);
        const r = 1 + (v % 4);
        const n = lcm3(a, b, c) + r;
        return {
          prompt: `Find the smallest number greater than ${r} which, when divided by ${a}, ${b} and ${c}, leaves the same remainder ${r} in each case.`,
          answer: String(n),
          hints: ["The required number is LCM(a, b, c) plus the common remainder.", `LCM(${a}, ${b}, ${c}) = ${n - r}.`],
          solution: `The number must be ${r} more than a common multiple of ${a}, ${b} and ${c}. The least such multiple is ${n - r}, so the required number is ${n - r} + ${r} = ${n}.`,
          label: "5-mark · LCM with remainder",
        };
      }
    }
  }, 145);
}

function polynomials10(index: number): ContentItem[] {
  const variant = Math.floor(index / 5);
  return buildChapterDrill("10-polynomials", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const pairs: [number, number][] = [
          [2, 3], [1, 5], [-2, 4], [3, 7], [-1, 6],
          [4, 9], [-3, 5], [2, 8], [6, 7], [-4, 3],
          [5, 8], [1, 9], [-2, 7], [4, 6], [3, 10],
          [-5, 2], [6, 9], [7, 8], [2, 11],
        ];
        const [r1, r2] = cycle(pairs, v);
        const factor = (root: number) => `(x ${root >= 0 ? "−" : "+"} ${Math.abs(root)})`;
        return {
          prompt: `Find the zeroes of ${quadraticFromRoots(r1, r2)} and verify the relationship between the zeroes and the coefficients.`,
          answer: `${r1}, ${r2}`,
          hints: ["Factorise the quadratic.", "The sum of zeroes is −(coefficient of x), and the product is the constant term."],
          solution: `The quadratic factorises as ${factor(r1)}${factor(r2)}, so the zeroes are ${r1} and ${r2}. Their sum is ${r1 + r2}, which equals −(${-(r1 + r2)}), the negative of the coefficient of x. Their product is ${r1 * r2}, the constant term.`,
          label: "3-mark · zeroes and coefficients",
        };
      }
      case 1: {
        const pairs: [number, number][] = [
          [2, 3], [1, 4], [-2, 5], [3, 6], [-1, 7],
          [4, 8], [-3, 6], [2, 9], [5, 7], [-4, 2],
          [5, 8], [1, 10], [-2, 8], [4, 7], [3, 11],
          [-5, 3], [6, 8], [7, 9], [2, 12],
        ];
        const [r1, r2] = cycle(pairs, v);
        const product = r1 * r2;
        const k = -(r1 + r2);
        return {
          prompt: `If one zero of the polynomial x² + kx ${product >= 0 ? "+" : "−"} ${Math.abs(product)} is ${r1}, find the value of k.`,
          answer: `k = ${k}`,
          hints: ["Let the other zero be β.", "Use sum of zeroes = −k."],
          solution: `Let the other zero be β. Then ${r1}β = ${product}, so β = ${r2}. The sum of zeroes is ${r1} + ${r2} = ${r1 + r2} = −k, hence k = ${k}.`,
          label: "3-mark · unknown coefficient",
        };
      }
      case 2: {
        const pairs: [number, number][] = [
          [2, 3], [1, 5], [-2, 4], [3, 7], [-1, 6],
          [4, 9], [-3, 5], [2, 8], [6, 7], [-4, 3],
          [5, 8], [1, 9], [-2, 7], [4, 6], [3, 10],
          [-5, 2], [6, 9], [7, 8], [2, 11],
        ];
        const [r1, r2] = cycle(pairs, v);
        const s = r1 + r2;
        const p = r1 * r2;
        const signed = (value: number, variable: string) =>
          value === 0
            ? ""
            : `${value > 0 ? " + " : " − "}${Math.abs(value) === 1 && variable ? "" : Math.abs(value)}${variable}`;
        const lead = p > 0 ? p : -p;
        const xCoefficient = p > 0 ? -s : s;
        const constant = p > 0 ? 1 : -1;
        return {
          prompt: `If α and β are the zeroes of x²${signed(-s, "x")}${signed(p, "")} = 0, form the quadratic equation whose zeroes are 1/α and 1/β.`,
          answer: `${lead === 1 ? "" : lead}x²${signed(xCoefficient, "x")}${signed(constant, "")} = 0`,
          hints: ["Find the sum and product of the new zeroes.", "1/α + 1/β = (α + β)/(αβ)."],
          solution: `For the new zeroes, the sum is 1/α + 1/β = (α + β)/(αβ) = ${s}/${p}, and the product is 1/(αβ) = 1/${p}. The equation is x² − (${s}/${p})x + 1/${p} = 0, which simplifies to ${lead === 1 ? "" : lead}x²${signed(xCoefficient, "x")}${signed(constant, "")} = 0.`,
          label: "4-mark · reciprocal zeroes",
        };
      }
      case 3: {
        const a = 1 + (v % 5);
        const b = v + 2;
        const c = v + 3;
        const r = v % 4;
        const coeffs = [1, b - a, c - a * b, r - a * c];
        return {
          prompt: `Find the quotient and remainder when p(x) = ${polynomial(coeffs)} is divided by x − ${a}.`,
          answer: `Quotient = x² + ${b}x + ${c}, remainder = ${r}`,
          hints: ["Use synthetic division with x = a.", "The remainder is p(a)."],
          solution: `Dividing by x − ${a}, the quotient is x² + ${b}x + ${c}. The remainder is p(${a}) = ${r}.`,
          label: "5-mark · division algorithm",
        };
      }
      default: {
        const pairs: [number, number][] = [
          [3, 2], [4, 3], [5, 4], [6, 5], [7, 6],
          [8, 7], [9, 8], [10, 9], [11, 10], [12, 11],
          [13, 12], [14, 13], [15, 14], [16, 15], [17, 16],
          [18, 17], [19, 18], [20, 19], [21, 20],
        ];
        const [s, p] = cycle(pairs, v);
        const value = s ** 3 - 3 * p * s;
        return {
          prompt: `If α and β are the zeroes of x² − ${s}x + ${p} = 0, find α³ + β³.`,
          answer: String(value),
          hints: ["α + β = sum of zeroes and αβ = product of zeroes.", "Use α³ + β³ = (α + β)³ − 3αβ(α + β)."],
          solution: `Here α + β = ${s} and αβ = ${p}. Therefore α³ + β³ = ${s}³ − 3(${p})(${s}) = ${value}.`,
          label: "5-mark · symmetric functions",
        };
      }
    }
  });
}

function pairLinear(index: number): ContentItem[] {
  const variant = Math.floor(index / 5);
  return buildChapterDrill("10-pair-linear", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const x = v + 1;
        const y = v + 2;
        const a = 2 + (v % 3);
        const b = 1 + (v % 4);
        const c = 1 + (v % 2);
        const d = 3 + (v % 3);
        return {
          prompt: `Solve the system ${linearEquation(a, b, a * x + b * y)} and ${linearEquation(c, d, c * x + d * y)}.`,
          answer: `x = ${x}, y = ${y}`,
          hints: ["Eliminate one variable by making its coefficients equal.", "Substitute the value back into one equation."],
          solution: `Eliminating y gives x = ${x}. Substituting into the first equation gives y = ${y}. Hence x = ${x}, y = ${y}.`,
          label: "3-mark · simultaneous equations",
        };
      }
      case 1: {
        const a = 2 + (v % 3);
        const b = 3 + (v % 4);
        const c = 5 + (v % 5);
        const m = 2 + (v % 4);
        const k = m * a;
        return {
          prompt: `For what value of k does the system ${a}x + ${b}y = ${c} and kx + ${m * b}y = ${m * c} have infinitely many solutions?`,
          answer: `k = ${k}`,
          hints: ["For infinitely many solutions, the coefficients and constants are proportional.", `Compare a₁/a₂ = b₁/b₂ = c₁/c₂.`],
          solution: `The second equation must be a multiple of the first. Comparing coefficients gives k/${a} = ${m * b}/${b} = ${m}, so k = ${k}.`,
          label: "4-mark · consistency condition",
        };
      }
      case 2: {
        const son = 20 + v;
        const t = 5 + (v % 7);
        const father = 2 * son + t;
        const sum = father + son;
        return {
          prompt: `The sum of the ages of a father and his son is ${sum} years. After ${t} years, the father will be twice as old as the son. Find their present ages.`,
          answer: `Father = ${father} years, son = ${son} years`,
          hints: ["Let the son's age be s and the father's age be f.", "Use f + s = sum and f + t = 2(s + t)."],
          solution: `Let the son be s years old and the father f years old. Then f + s = ${sum}. After ${t} years, f + ${t} = 2(s + ${t}). Solving gives s = ${son} and f = ${father}.`,
          label: "4-mark · age problem",
        };
      }
      case 3: {
        const boat = 10 + v;
        const stream = 1 + (v % 4);
        const downstreamTime = boat - stream;
        const upstreamTime = boat + stream;
        const distance = boat * boat - stream * stream;
        return {
          prompt: `A boat covers ${distance} km downstream in ${downstreamTime} hours and the same distance upstream in ${upstreamTime} hours. Find the speed of the boat in still water and the speed of the stream.`,
          answer: `Boat = ${boat} km/h, stream = ${stream} km/h`,
          hints: ["Downstream speed = distance/time and upstream speed = distance/time.", "Boat speed = (downstream + upstream)/2 and stream speed = (downstream − upstream)/2."],
          solution: `Downstream speed = ${distance}/${downstreamTime} = ${boat + stream} km/h. Upstream speed = ${distance}/${upstreamTime} = ${boat - stream} km/h. Boat speed = ((${boat + stream}) + (${boat - stream}))/2 = ${boat} km/h, and stream speed = ((${boat + stream}) − (${boat - stream}))/2 = ${stream} km/h.`,
          label: "5-mark · boat and stream",
        };
      }
      default: {
        const smallest = 20 + v;
        const middleGap = 10 + (v % 5);
        const middle = smallest + middleGap;
        const largest = 180 - smallest - middle;
        const largestGap = largest - middle;
        return {
          prompt: `In a triangle, the middle angle is ${middleGap}° more than the smallest angle. The largest angle is ${largestGap}° more than the middle angle. Find all three angles.`,
          answer: `${smallest}°, ${middle}°, ${largest}°`,
          hints: ["Let the smallest angle be x.", "The three angles add to 180°."],
          solution: `Let the smallest angle be x. Then the middle angle is x + ${middleGap} and the largest is x + ${middleGap} + ${largestGap}. So 3x + ${2 * middleGap + largestGap} = 180, giving x = ${smallest}. The angles are ${smallest}°, ${middle}° and ${largest}°.`,
          label: "4-mark · triangle angles",
        };
      }
    }
  });
}

function quadratics(index: number): ContentItem[] {
  const variant = Math.floor(index / 5);
  return buildChapterDrill("10-quadratics", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const pairs: [number, number][] = [
          [2, 3], [1, 5], [-2, 4], [3, 7], [-1, 6],
          [4, 9], [-3, 5], [2, 8], [6, 7], [-4, 3],
          [5, 8], [1, 9], [-2, 7], [4, 6], [3, 10],
          [-5, 2], [6, 9], [7, 8], [2, 11], [4, 13],
          [-6, 5], [8, 11], [3, 14], [5, 16], [-3, 12],
          [9, 10], [7, 15], [6, 13], [2, 17],
        ];
        const [r1, r2] = cycle(pairs, v);
        const factor = (root: number) => `(x ${root >= 0 ? "−" : "+"} ${Math.abs(root)})`;
        return {
          prompt: `Solve the quadratic equation ${quadraticFromRoots(r1, r2)} = 0 by factorisation.`,
          answer: `x = ${r1}, ${r2}`,
          hints: ["Find two numbers whose product is the constant term and whose sum is the coefficient of x.", "Split the middle term."],
          solution: `The equation factorises as ${factor(r1)}${factor(r2)} = 0, so x = ${r1} or x = ${r2}.`,
          label: "3-mark · factorisation",
        };
      }
      case 1: {
        const m = v + 2;
        return {
          prompt: `Find the value of k for which the quadratic equation x² + kx + ${m * m} = 0 has equal roots.`,
          answer: `k = ±${2 * m}`,
          hints: ["Equal roots means the discriminant is zero.", "Use D = b² − 4ac."],
          solution: `For equal roots, k² − 4(${m * m}) = 0, so k² = ${4 * m * m} and k = ±${2 * m}.`,
          label: "3-mark · equal roots",
        };
      }
      case 2: {
        const length = v + 4;
        const breadth = v + 3;
        const area = length * breadth;
        const perimeter = 2 * (length + breadth);
        return {
          prompt: `The area of a rectangle is ${area} cm² and its perimeter is ${perimeter} cm. Find its length and breadth.`,
          answer: `Length = ${length} cm, breadth = ${breadth} cm`,
          hints: ["Let the sides be l and b.", "Use lb = area and 2(l + b) = perimeter."],
          solution: `We have lb = ${area} and l + b = ${length + breadth}. Solving the resulting quadratic gives l = ${length} cm and b = ${breadth} cm.`,
          label: "4-mark · rectangle problem",
        };
      }
      case 3: {
        const usualTime = 6 + v;
        const saved = 1 + (v % 3);
        const fasterTime = usualTime - saved;
        const scale = 2 + (v % 4);
        const distance = scale * usualTime * fasterTime;
        const speed = scale * fasterTime;
        const extra = scale * saved;
        return {
          prompt: `A train covers ${distance} km at a uniform speed. If its speed were ${extra} km/h more, it would take ${saved} hour${saved === 1 ? "" : "s"} less. Find its usual speed.`,
          answer: `${speed} km/h`,
          hints: ["Let the usual speed be x.", "Usual time minus faster time equals the given saving."],
          solution: `At the usual speed the time is ${distance}/${speed} = ${usualTime} hours. At ${speed + extra} km/h the time is ${distance}/${speed + extra} = ${fasterTime} hours, a saving of ${saved} hour${saved === 1 ? "" : "s"}. So the usual speed is ${speed} km/h.`,
          label: "5-mark · speed and time",
        };
      }
      default: {
        const pairs: [number, number][] = [
          [3, 2], [4, 3], [5, 4], [6, 5], [7, 6],
          [8, 7], [9, 8], [10, 9], [11, 10], [12, 11],
          [13, 12], [14, 13], [15, 14], [16, 15], [17, 16],
          [18, 17], [19, 18], [20, 19], [21, 20], [22, 21],
          [23, 22], [24, 23], [25, 24], [26, 25], [27, 26],
          [28, 27], [29, 28], [30, 29], [31, 30],
        ];
        const [s, p] = cycle(pairs, v);
        const sumSquares = s * s - 2 * p;
        return {
          prompt: `If α and β are the roots of x² − ${s}x + ${p} = 0, find α² + β² and 1/α + 1/β.`,
          answer: `α² + β² = ${sumSquares}, 1/α + 1/β = ${s}/${p}`,
          hints: ["Use α + β = s and αβ = p.", "α² + β² = (α + β)² − 2αβ."],
          solution: `α + β = ${s} and αβ = ${p}. Hence α² + β² = ${s}² − 2(${p}) = ${sumSquares}, and 1/α + 1/β = (α + β)/(αβ) = ${s}/${p}.`,
          label: "5-mark · roots and coefficients",
        };
      }
    }
  }, 145);
}

function arithmeticProgressions(index: number): ContentItem[] {
  const variant = Math.floor(index / 5);
  return buildChapterDrill("10-ap", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const a = 2 + v;
        const d = 1 + (v % 5);
        const n = 10 + v;
        const term = a + (n - 1) * d;
        return {
          prompt: `Find the ${n}th term of the AP ${a}, ${a + d}, ${a + 2 * d}, …`,
          answer: String(term),
          hints: ["Use aₙ = a + (n − 1)d.", `Here a = ${a} and d = ${d}.`],
          solution: `aₙ = ${a} + (${n} − 1)(${d}) = ${term}.`,
          label: "3-mark · nth term",
        };
      }
      case 1: {
        const a = 1 + v;
        const d = 2 + (v % 4);
        const n = 10 + 2 * v;
        const sum = (n / 2) * (2 * a + (n - 1) * d);
        return {
          prompt: `Find the sum of the first ${n} terms of the AP ${a}, ${a + d}, ${a + 2 * d}, …`,
          answer: String(sum),
          hints: ["Use Sₙ = n/2[2a + (n − 1)d].", `Here a = ${a}, d = ${d}, n = ${n}.`],
          solution: `Sₙ = ${n}/2[2(${a}) + (${n} − 1)(${d})] = ${sum}.`,
          label: "3-mark · sum of n terms",
        };
      }
      case 2: {
        const a = 1 + v;
        const d = 2 + (v % 3);
        const n = 8 + v;
        const sum = (n / 2) * (2 * a + (n - 1) * d);
        return {
          prompt: `The sum of the first n terms of an AP is ${sum}. If the first term is ${a} and the common difference is ${d}, find n.`,
          answer: String(n),
          hints: ["Substitute the values in Sₙ = n/2[2a + (n − 1)d].", "Solve the resulting quadratic in n and keep the positive integer root."],
          solution: `We need n/2[2(${a}) + (n − 1)(${d})] = ${sum}. This simplifies to n(${2 * a - d} + ${d}n) = ${2 * sum}, whose positive integer solution is n = ${n}.`,
          label: "4-mark · find number of terms",
        };
      }
      case 3: {
        const a = 100 + 50 * v;
        const d = 20 + 10 * (v % 5);
        const n = 10 + v;
        const sum = (n / 2) * (2 * a + (n - 1) * d);
        return {
          prompt: `A student saves ₹${a} in the first month and increases the saving by ₹${d} every month. In how many months will the total saving be ₹${sum.toLocaleString("en-IN")}?`,
          answer: `${n} months`,
          hints: ["The monthly savings form an AP.", `Use Sₙ = n/2[2a + (n − 1)d] with a = ${a}, d = ${d}.`],
          solution: `The total after n months is n/2[2(${a}) + (n − 1)(${d})]. Setting this equal to ${sum.toLocaleString("en-IN")} gives n = ${n}.`,
          label: "4-mark · savings problem",
        };
      }
      default: {
        const a = 10 + v;
        const d = 1 + (v % 4);
        const terms = [a - d, a, a + d];
        const sum = 3 * a;
        const product = a * (a * a - d * d);
        return {
          prompt: `Three numbers are in AP. Their sum is ${sum} and their product is ${product}. Find the numbers.`,
          answer: terms.join(", "),
          hints: ["Take the numbers as a − d, a, a + d.", "The sum gives a, then use the product to find d."],
          solution: `Let the numbers be a − d, a and a + d. Their sum is 3a = ${sum}, so a = ${a}. Their product is a(a² − d²) = ${product}, giving d = ${d}. The numbers are ${terms.join(", ")}.`,
          label: "5-mark · three terms in AP",
        };
      }
    }
  });
}

export const hardDrill10A: Record<string, ContentItem[]> = {
  "10-real-numbers": realNumbers(0),
  "10-polynomials": polynomials10(0),
  "10-pair-linear": pairLinear(0),
  "10-quadratics": quadratics(0),
  "10-ap": arithmeticProgressions(0),
};
