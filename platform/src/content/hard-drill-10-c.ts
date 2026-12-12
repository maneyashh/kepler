import type { ContentItem, DataTable } from "./types";
import {
  buildChapterDrill,
  cycle,
  gcd,
  round2,
} from "./drill-utils";

const PI = 22 / 7;

function areasCircles(index: number): ContentItem[] {
  return buildChapterDrill("10-area-circles", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const r = 7 * (1 + (v % 3));
        const theta = 30 + 15 * (v % 7);
        const area = (theta / 360) * PI * r * r;
        return {
          prompt: `Find the area of a sector of a circle of radius ${r} cm with central angle ${theta}°. (Take π = 22/7.)`,
          answer: `${round2(area)} cm²`,
          hints: ["Sector area = (θ/360) × πr².", `Here θ = ${theta}° and r = ${r} cm.`],
          solution: `Area = (${theta}/360) × (22/7) × ${r}² = ${round2(area)} cm².`,
          label: "3-mark · sector area",
        };
      }
      case 1: {
        const r = 7 * (1 + (v % 3));
        const theta = 30 + 15 * (v % 7);
        const arc = (theta / 360) * 2 * PI * r;
        return {
          prompt: `Find the length of an arc of a circle of radius ${r} cm which subtends an angle of ${theta}° at the centre. (Take π = 22/7.)`,
          answer: `${round2(arc)} cm`,
          hints: ["Arc length = (θ/360) × 2πr.", `Substitute θ = ${theta}° and r = ${r} cm.`],
          solution: `Arc length = (${theta}/360) × 2 × (22/7) × ${r} = ${round2(arc)} cm.`,
          label: "3-mark · arc length",
        };
      }
      case 2: {
        const r = 14 * (1 + v);
        const sector = (PI * r * r) / 4;
        const triangle = (r * r) / 2;
        const area = sector - triangle;
        return {
          prompt: `A chord of a circle of radius ${r} cm subtends a right angle at the centre. Find the area of the minor segment. (Take π = 22/7.)`,
          answer: `${round2(area)} cm²`,
          hints: ["Area of segment = area of sector − area of triangle.", "For a right angle, the triangle is a right isosceles triangle."],
          solution: `Sector area = (90/360) × (22/7) × (${r})² = ${round2(sector)} cm². Triangle area = ½(${r})(${r}) = ${round2(triangle)} cm². Segment area = ${round2(area)} cm².`,
          label: "5-mark · segment area",
        };
      }
      case 3: {
        const side = 14 * (1 + v);
        const circle = (PI * side * side) / 4;
        const area = side * side - circle;
        return {
          prompt: `A circle is inscribed in a square of side ${side} cm. Find the area of the shaded region between the square and the circle. (Take π = 22/7.)`,
          answer: `${round2(area)} cm²`,
          hints: ["The diameter of the circle equals the side of the square.", "Subtract the circle area from the square area."],
          solution: `Square area = ${side}² = ${side * side} cm². Circle radius = ${side / 2} cm, so circle area = (22/7)(${side / 2})² = ${round2(circle)} cm². Shaded area = ${round2(area)} cm².`,
          label: "5-mark · shaded region",
        };
      }
      default: {
        const r = 7 * (1 + (v % 3));
        const theta = 60 + 15 * (v % 5);
        const arc = (theta / 360) * 2 * PI * r;
        const rate = 15 + 5 * (v % 4);
        const cost = arc * rate;
        return {
          prompt: `A sector of radius ${r} cm has central angle ${theta}°. Find the cost of fencing its curved edge at ₹${rate} per cm. (Take π = 22/7.)`,
          answer: `₹${round2(cost)}`,
          hints: ["Find the arc length first.", `Cost = arc length × ₹${rate}.`],
          solution: `Arc length = (${theta}/360) × 2 × (22/7) × ${r} = ${round2(arc)} cm. Cost = ${round2(arc)} × ${rate} = ₹${round2(cost)}.`,
          label: "4-mark · cost of fencing",
        };
      }
    }
  });
}

function surfaceVolume(index: number): ContentItem[] {
  return buildChapterDrill("10-surface-volume", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const r = 7 * (1 + (v % 3));
        const h = 10 + 2 * v;
        const csa = 2 * PI * r * h;
        const tsa = 2 * PI * r * (r + h);
        const volume = PI * r * r * h;
        return {
          prompt: `A cylinder has radius ${r} cm and height ${h} cm. Find its curved surface area, total surface area and volume. (Take π = 22/7.)`,
          answer: `CSA = ${round2(csa)} cm², TSA = ${round2(tsa)} cm², volume = ${round2(volume)} cm³`,
          hints: ["CSA = 2πrh, TSA = 2πr(r + h), volume = πr²h.", `Substitute r = ${r} and h = ${h}.`],
          solution: `CSA = 2π(${r})(${h}) = ${round2(csa)} cm². TSA = 2π(${r})(${r} + ${h}) = ${round2(tsa)} cm². Volume = π(${r})²(${h}) = ${round2(volume)} cm³.`,
          label: "3-mark · cylinder",
        };
      }
      case 1: {
        const r = 7 * (1 + v);
        const volume = (4 / 3) * PI * r * r * r;
        const surface = 4 * PI * r * r;
        return {
          prompt: `Find the volume and total surface area of a sphere of radius ${r} cm. (Take π = 22/7.)`,
          answer: `Volume = ${round2(volume)} cm³, surface area = ${round2(surface)} cm²`,
          hints: ["Volume = (4/3)πr³ and surface area = 4πr².", `Substitute r = ${r}.`],
          solution: `Volume = (4/3)π(${r})³ = ${round2(volume)} cm³. Surface area = 4π(${r})² = ${round2(surface)} cm².`,
          label: "3-mark · sphere",
        };
      }
      case 2: {
        const r = 7 * (1 + (v % 3));
        const h = 10 + 2 * v;
        const area = 2 * PI * r * h + 3 * PI * r * r;
        return {
          prompt: `A solid is made by placing a hemisphere on top of a cylinder of radius ${r} cm and height ${h} cm. The cylinder is closed at the bottom. Find the total surface area of the solid. (Take π = 22/7.)`,
          answer: `${round2(area)} cm²`,
          hints: ["The curved surface of the cylinder is 2πrh.", "Add the curved surface of the hemisphere, 2πr², and the base, πr²."],
          solution: `TSA = 2π(${r})(${h}) + 2π(${r})² + π(${r})² = ${round2(area)} cm².`,
          label: "5-mark · cylinder and hemisphere",
        };
      }
      case 3: {
        const R = 14 + 7 * (v % 2);
        const r = 7;
        const h = 6 + v;
        const volume = (PI * h * (R * R + R * r + r * r)) / 3;
        return {
          prompt: `A frustum has radii ${R} cm and ${r} cm and height ${h} cm. Find its volume. (Take π = 22/7.)`,
          answer: `${round2(volume)} cm³`,
          hints: ["Volume of a frustum = (1/3)πh(R² + Rr + r²).", `Substitute R = ${R}, r = ${r} and h = ${h}.`],
          solution: `V = (1/3)π(${h})(${R}² + ${R}(${r}) + ${r}²) = ${round2(volume)} cm³.`,
          label: "5-mark · frustum",
        };
      }
      default: {
        const small = 1 + v;
        const factor = 2 + v;
        const big = small * factor;
        const count = factor ** 3;
        return {
          prompt: `A solid sphere of radius ${big} cm is melted and recast into smaller spheres of radius ${small} cm. How many smaller spheres are formed?`,
          answer: String(count),
          hints: ["Volume is conserved.", "The number is (R/r)³."],
          solution: `Number = (${big}/${small})³ = ${factor}³ = ${count}.`,
          label: "4-mark · melting and recasting",
        };
      }
    }
  });
}

const FREQUENCY_SETS: number[][] = [
  [3, 5, 7, 4, 2], [4, 6, 8, 5, 3], [5, 7, 9, 6, 4], [2, 4, 6, 8, 5],
  [6, 8, 10, 7, 5], [3, 6, 9, 6, 3], [4, 7, 10, 8, 4], [5, 8, 12, 9, 5],
  [2, 5, 8, 7, 4], [6, 9, 12, 10, 6], [3, 7, 11, 9, 5], [4, 8, 12, 10, 6],
  [5, 9, 13, 11, 7], [2, 6, 10, 9, 6], [7, 10, 14, 12, 8], [3, 8, 13, 11, 7],
  [4, 9, 14, 12, 8], [6, 10, 15, 13, 9], [5, 10, 16, 14, 10],
];

const CLASSES = ["0–10", "10–20", "20–30", "30–40", "40–50"];
const MIDS = [5, 15, 25, 35, 45];

function tableFor(frequencies: number[], missingIndex?: number): DataTable {
  return {
    caption: "Frequency distribution",
    headers: ["Class", "Frequency"],
    rows: frequencies.map((f, index) => [CLASSES[index], index === missingIndex ? "x" : String(f)]),
  };
}

function statistics(index: number): ContentItem[] {
  return buildChapterDrill("10-statistics", (i) => {
    const v = Math.floor(i / 5);
    const frequencies = cycle(FREQUENCY_SETS, v);
    const total = frequencies.reduce((sum, f) => sum + f, 0);
    const weighted = frequencies.reduce((sum, f, idx) => sum + f * MIDS[idx], 0);
    const mean = weighted / total;
    switch (i % 5) {
      case 0: {
        return {
          prompt: `Find the mean of the following distribution.`,
          answer: `${round2(mean)}`,
          table: tableFor(frequencies),
          hints: ["Find the class marks.", "Use mean = Σfixi/Σfi."],
          solution: `The class marks are 5, 15, 25, 35, 45. Σfi = ${total} and Σfixi = ${weighted}. Mean = ${weighted}/${total} = ${round2(mean)}.`,
          label: "4-mark · mean of grouped data",
        };
      }
      case 1: {
        const cumulative: number[] = [];
        let running = 0;
        frequencies.forEach((f) => {
          running += f;
          cumulative.push(running);
        });
        const target = total / 2;
        const medianClass = cumulative.findIndex((c) => c >= target);
        const before = medianClass === 0 ? 0 : cumulative[medianClass - 1];
        const f = frequencies[medianClass];
        const L = medianClass * 10;
        const median = L + ((target - before) / f) * 10;
        return {
          prompt: `Find the median of the following distribution.`,
          answer: `${round2(median)}`,
          table: tableFor(frequencies),
          hints: ["Prepare the cumulative frequency column.", "Find the median class where cumulative frequency reaches N/2."],
          solution: `N/2 = ${total}/2 = ${target}. The median class is ${CLASSES[medianClass]}. Median = ${L} + ((${target} − ${before})/${f}) × 10 = ${round2(median)}.`,
          label: "5-mark · median of grouped data",
        };
      }
      case 2: {
        let modal = 0;
        frequencies.forEach((f, idx) => {
          if (f > frequencies[modal]) modal = idx;
        });
        const f1 = frequencies[modal];
        const f0 = modal === 0 ? 0 : frequencies[modal - 1];
        const f2 = modal === frequencies.length - 1 ? 0 : frequencies[modal + 1];
        const L = modal * 10;
        const mode = L + ((f1 - f0) / (2 * f1 - f0 - f2)) * 10;
        return {
          prompt: `Find the mode of the following distribution.`,
          answer: `${round2(mode)}`,
          table: tableFor(frequencies),
          hints: ["Identify the modal class with the highest frequency.", "Use mode = L + (f1 − f0)/(2f1 − f0 − f2) × h."],
          solution: `The modal class is ${CLASSES[modal]} with frequency ${f1}. Mode = ${L} + (${f1} − ${f0})/(2(${f1}) − ${f0} − ${f2}) × 10 = ${round2(mode)}.`,
          label: "5-mark · mode of grouped data",
        };
      }
      case 3: {
        let known = frequencies.slice(0, 4);
        let knownCount = known.reduce((sum, f) => sum + f, 0);
        let knownWeighted = known.reduce((sum, f, idx) => sum + f * MIDS[idx], 0);
        let targetMean = 0;
        let missing = 0;
        for (let m = 22; m <= 44; m += 1) {
          const numerator = m * knownCount - knownWeighted;
          const denominator = 45 - m;
          if (denominator <= 0 || numerator % denominator !== 0) continue;
          const x = numerator / denominator;
          if (x >= 1 && x <= 40) {
            targetMean = m;
            missing = x;
            break;
          }
        }
        if (!targetMean) {
          known = [3, 5, 7, 4];
          knownCount = 19;
          knownWeighted = 405;
          const fallbackMean = [27, 30, 35][v % 3];
          missing = (fallbackMean * knownCount - knownWeighted) / (45 - fallbackMean);
          targetMean = fallbackMean;
        }
        const table = tableFor([...known, missing], 4);
        return {
          prompt: `The mean of the following distribution is ${targetMean}. Find the missing frequency x.`,
          answer: `x = ${missing}`,
          table,
          hints: ["Use mean = Σfixi/Σfi.", "Form an equation in x and solve."],
          solution: `With the missing frequency x, Σfi = ${knownCount} + x and Σfixi = ${knownWeighted} + 45x. Setting the mean equal to ${targetMean} gives ${knownWeighted} + 45x = ${targetMean}(${knownCount} + x), so x = ${missing}.`,
          label: "4-mark · missing frequency",
        };
      }
      default: {
        const mode = 20 + v;
        const median = 18 + v / 2;
        const mean = (3 * median - mode) / 2;
        return {
          prompt: `For a distribution, the mode is ${mode} and the median is ${round2(median)}. Using the empirical relationship, find the mean.`,
          answer: `${round2(mean)}`,
          hints: ["Use 3 median = mode + 2 mean.", "Rearrange to find the mean."],
          solution: `3(${round2(median)}) = ${mode} + 2 mean, so mean = (3 × ${round2(median)} − ${mode})/2 = ${round2(mean)}.`,
          label: "3-mark · empirical relationship",
        };
      }
    }
  });
}

function combinations(n: number, r: number) {
  let result = 1;
  for (let i = 1; i <= r; i += 1) result = (result * (n - r + i)) / i;
  return result;
}

function simplify(numerator: number, denominator: number) {
  const g = gcd(numerator, denominator);
  return `${numerator / g}/${denominator / g}`;
}

function probability(index: number): ContentItem[] {
  const cardPrompts = [
    ["a red card", "26/52 = 1/2"],
    ["a black king", "2/52 = 1/26"],
    ["a face card", "12/52 = 3/13"],
    ["an ace", "4/52 = 1/13"],
    ["a spade", "13/52 = 1/4"],
    ["a red face card", "6/52 = 3/26"],
    ["a card of hearts", "13/52 = 1/4"],
    ["a queen of diamonds", "1/52"],
    ["a number card", "36/52 = 9/13"],
    ["numbered 2, 3 or 4", "12/52 = 3/13"],
    ["a jack, a queen or a king", "12/52 = 3/13"],
    ["a jack or a queen", "8/52 = 2/13"],
    ["a red ace", "2/52 = 1/26"],
    ["a club or a king", "16/52 = 4/13"],
    ["a black face card", "6/52 = 3/26"],
    ["a diamond or a heart", "26/52 = 1/2"],
    ["a card which is not a king", "48/52 = 12/13"],
    ["a card which is neither red nor a queen", "24/52 = 6/13"],
    ["a card numbered 3, 6 or 9", "12/52 = 3/13"],
  ];
  const diceEvents: { label: string; test: (a: number, b: number) => boolean }[] = [
    { label: "the sum of the numbers is 2", test: (a, b) => a + b === 2 },
    { label: "the sum of the numbers is 3", test: (a, b) => a + b === 3 },
    { label: "the sum of the numbers is 4", test: (a, b) => a + b === 4 },
    { label: "the sum of the numbers is 5", test: (a, b) => a + b === 5 },
    { label: "the sum of the numbers is 6", test: (a, b) => a + b === 6 },
    { label: "the sum of the numbers is 7", test: (a, b) => a + b === 7 },
    { label: "the sum of the numbers is 8", test: (a, b) => a + b === 8 },
    { label: "the sum of the numbers is 9", test: (a, b) => a + b === 9 },
    { label: "the sum of the numbers is 10", test: (a, b) => a + b === 10 },
    { label: "the sum of the numbers is 11", test: (a, b) => a + b === 11 },
    { label: "the sum of the numbers is 12", test: (a, b) => a + b === 12 },
    { label: "the sum of the numbers is even", test: (a, b) => (a + b) % 2 === 0 },
    { label: "the sum of the numbers is odd", test: (a, b) => (a + b) % 2 === 1 },
    { label: "the sum of the numbers is prime", test: (a, b) => [2, 3, 5, 7, 11].includes(a + b) },
    { label: "the sum of the numbers is greater than 9", test: (a, b) => a + b > 9 },
    { label: "the sum of the numbers is less than 5", test: (a, b) => a + b < 5 },
    { label: "both numbers are equal", test: (a, b) => a === b },
    { label: "the sum of the numbers is a multiple of 3", test: (a, b) => (a + b) % 3 === 0 },
    { label: "the product of the numbers is even", test: (a, b) => (a * b) % 2 === 0 },
  ];
  const coinPairs: [number, number][] = [
    [2, 0], [2, 1], [2, 2], [3, 0], [3, 1], [3, 2], [3, 3],
    [4, 1], [4, 2], [4, 3], [5, 2], [5, 3], [5, 4], [6, 3],
    [6, 4], [7, 3], [7, 4], [7, 5], [8, 4],
  ];
  return buildChapterDrill("10-probability", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const [event, answer] = cycle(cardPrompts, v);
        return {
          prompt: `A card is drawn at random from a well-shuffled deck of 52 playing cards. Find the probability that the card is ${event}.`,
          answer,
          hints: ["Count the favourable outcomes.", "Divide by the total number of cards, 52."],
          solution: `There are ${answer.split("/")[0].split(" ")[0]} favourable outcomes out of 52, so the probability is ${answer}.`,
          label: "3-mark · playing cards",
        };
      }
      case 1: {
        const event = cycle(diceEvents, v);
        let count = 0;
        for (let a = 1; a <= 6; a += 1) {
          for (let b = 1; b <= 6; b += 1) if (event.test(a, b)) count += 1;
        }
        return {
          prompt: `Two fair dice are thrown together. Find the probability that ${event.label}.`,
          answer: simplify(count, 36),
          hints: ["List all 36 equally likely outcomes.", `Count the outcomes where ${event.label}.`],
          solution: `There are ${count} favourable outcomes out of 36, so the probability is ${simplify(count, 36)}.`,
          label: "3-mark · dice",
        };
      }
      case 2: {
        const [n, k] = cycle(coinPairs, v);
        const favourable = combinations(n, k);
        const total = 2 ** n;
        const event =
          k === 0
            ? "getting no heads"
            : k === n
              ? "getting all heads"
              : `getting exactly ${k} head${k === 1 ? "" : "s"}`;
        return {
          prompt: `${n} fair coins are tossed together. Find the probability of ${event}.`,
          answer: simplify(favourable, total),
          hints: ["The total number of outcomes is 2^n.", "Use combinations to count the favourable outcomes."],
          solution: `Total outcomes = ${total}. Favourable outcomes = C(${n}, ${k}) = ${favourable}. Probability = ${simplify(favourable, total)}.`,
          label: "4-mark · coins",
        };
      }
      case 3: {
        const red = 3 + (v % 5);
        const blue = 4 + (v % 4);
        const green = 2 + (v % 3);
        const total = red + blue + green;
        return {
          prompt: `A bag contains ${red} red, ${blue} blue and ${green} green balls. One ball is drawn at random. Find the probability that it is not blue.`,
          answer: simplify(red + green, total),
          hints: [`Total balls = ${total}.`, `Favourable balls = ${red + green}.`],
          solution: `P(not blue) = (${red} + ${green})/${total} = ${simplify(red + green, total)}.`,
          label: "3-mark · bag of balls",
        };
      }
      default: {
        const n = 2 + v;
        const total = 2 ** n;
        const favourable = total - 1;
        return {
          prompt: `${n} fair coins are tossed together. Find the probability of getting at least one head.`,
          answer: simplify(favourable, total),
          hints: ["Use the complement: no head means all tails.", "P(at least one head) = 1 − P(no head)."],
          solution: `P(no head) = 1/${total}. So P(at least one head) = 1 − 1/${total} = ${simplify(favourable, total)}.`,
          label: "4-mark · at least one",
        };
      }
    }
  });
}

export const hardDrill10C: Record<string, ContentItem[]> = {
  "10-area-circles": areasCircles(0),
  "10-surface-volume": surfaceVolume(0),
  "10-statistics": statistics(0),
  "10-probability": probability(0),
};

