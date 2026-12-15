import type { ContentItem } from "./types";
import {
  buildChapterDrill,
  cycle,
  gcd,
  PYTHAGOREAN_TRIPLES,
  round2,
} from "./drill-utils";

function triangles10(index: number): ContentItem[] {
  return buildChapterDrill("10-triangles", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const ad = 2 + (v % 4);
        const db = 3 + (v % 5);
        const ratio = 1 + (v % 5);
        const scale = v >= 20 ? 2 : 1;
        const ae = ad * ratio;
        const ec = db * ratio;
        return {
          prompt: `In triangle ABC, DE is parallel to BC. If AD = ${ad * scale} cm, DB = ${db * scale} cm and AE = ${ae * scale} cm, find EC.`,
          answer: `${ec * scale} cm`,
          hints: ["Use the Basic Proportionality Theorem.", "AD/DB = AE/EC."],
          solution: `By the Basic Proportionality Theorem, AD/DB = AE/EC. So ${ad * scale}/${db * scale} = ${ae * scale}/EC, giving EC = ${ec * scale} cm.`,
          label: "4-mark · Basic Proportionality Theorem",
        };
      }
      case 1: {
        const a = 2 + v;
        const b = 3 + v;
        return {
          prompt: `If ΔABC ~ ΔPQR and AB/PQ = ${a}/${b}, find ar(ΔABC) : ar(ΔPQR).`,
          answer: `${a * a} : ${b * b}`,
          hints: ["The ratio of areas of similar triangles is the square of the ratio of corresponding sides.", `Square ${a}/${b}.`],
          solution: `ar(ΔABC)/ar(ΔPQR) = (${a}/${b})² = ${a * a}/${b * b}, so the ratio is ${a * a} : ${b * b}.`,
          label: "3-mark · areas of similar triangles",
        };
      }
      case 2: {
        const [a, b, c] = cycle(PYTHAGOREAN_TRIPLES, v);
        return {
          prompt: `In a right triangle, the two legs are ${a} cm and ${b} cm. Find the hypotenuse.`,
          answer: `${c} cm`,
          hints: ["Use Pythagoras' theorem.", `Hypotenuse² = ${a}² + ${b}².`],
          solution: `Hypotenuse = √(${a}² + ${b}²) = √${a * a + b * b} = ${c} cm.`,
          label: "3-mark · Pythagoras",
        };
      }
      case 3: {
        const ab = 2 + (v % 4);
        const bc = 3 + (v % 5);
        const ratio = 1 + (v % 4);
        const scale = v >= 20 ? 2 : 1;
        const pq = ab * ratio;
        const qr = bc * ratio;
        return {
          prompt: `ΔABC ~ ΔPQR. If AB = ${ab * scale} cm, BC = ${bc * scale} cm and PQ = ${pq * scale} cm, find QR and the ratio of the areas of the two triangles.`,
          answer: `QR = ${qr * scale} cm, ar(ΔABC) : ar(ΔPQR) = 1 : ${ratio * ratio}`,
          hints: ["Corresponding sides of similar triangles are proportional.", "The area ratio is the square of the side ratio."],
          solution: `BC/QR = AB/PQ gives ${bc * scale}/QR = ${ab * scale}/${pq * scale}, so QR = ${qr * scale} cm. The side ratio is 1:${ratio}, so ar(ΔABC):ar(ΔPQR) = 1:${ratio * ratio}.`,
          label: "5-mark · similarity and area",
        };
      }
      default: {
        const [a, b, c] = cycle(PYTHAGOREAN_TRIPLES, v);
        const altitude = (a * b) / c;
        const first = (a * a) / c;
        const second = (b * b) / c;
        return {
          prompt: `A right triangle has legs ${a} cm and ${b} cm. Find the altitude drawn to the hypotenuse and the two segments into which it divides the hypotenuse.`,
          answer: `Altitude = ${round2(altitude)} cm, segments = ${round2(first)} cm and ${round2(second)} cm`,
          hints: ["The altitude to the hypotenuse is ab/c.", "Each leg is the geometric mean of the hypotenuse and the adjacent segment."],
          solution: `The hypotenuse is ${c} cm. The altitude is ${a} × ${b}/${c} = ${round2(altitude)} cm. The segments are ${a}²/${c} = ${round2(first)} cm and ${b}²/${c} = ${round2(second)} cm.`,
          label: "4-mark · altitude to hypotenuse",
        };
      }
    }
  }, 145);
}

function coordinate10(index: number): ContentItem[] {
  return buildChapterDrill("10-coordinate", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const [a, b, c] = cycle(PYTHAGOREAN_TRIPLES, v);
        const x1 = v + 1;
        const y1 = v + 2;
        const x2 = x1 + a;
        const y2 = y1 + b;
        return {
          prompt: `Find the distance between the points (${x1}, ${y1}) and (${x2}, ${y2}).`,
          answer: `${c} units`,
          hints: ["Use the distance formula.", `The differences are ${a} and ${b}.`],
          solution: `Distance = √((${x2} − ${x1})² + (${y2} − ${y1})²) = √(${a}² + ${b}²) = ${c} units.`,
          label: "3-mark · distance formula",
        };
      }
      case 1: {
        const m = 1 + v;
        const n = 2 + v;
        const ax = 1;
        const ay = 2;
        const dx = (m + n) * 2;
        const dy = (m + n) * 3;
        const bx = ax + dx;
        const by = ay + dy;
        const px = (m * bx + n * ax) / (m + n);
        const py = (m * by + n * ay) / (m + n);
        return {
          prompt: `Find the coordinates of the point P which divides the line segment joining A(${ax}, ${ay}) and B(${bx}, ${by}) internally in the ratio ${m} : ${n}.`,
          answer: `(${px}, ${py})`,
          hints: ["Use the section formula.", "P = ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n))."],
          solution: `P = ((${m}×${bx} + ${n}×${ax})/${m + n}, (${m}×${by} + ${n}×${ay})/${m + n}) = (${px}, ${py}).`,
          label: "4-mark · section formula",
        };
      }
      case 2: {
        const base = 2 * (v + 2);
        const height = v + 5;
        const area = (base * height) / 2;
        return {
          prompt: `Find the area of the triangle whose vertices are (0, 0), (${base}, 0) and (${v + 1}, ${height}).`,
          answer: `${area} square units`,
          hints: ["Use the coordinate area formula or take the base on the x-axis.", `The base is ${base} and the height is ${height}.`],
          solution: `Area = ½ × ${base} × ${height} = ${area} square units.`,
          label: "3-mark · area of a triangle",
        };
      }
      case 3: {
        const p = 1 + (v % 5);
        const q = 1 + (v % 4);
        const ax = 1;
        const ay = 2;
        const bx = ax + p;
        const by = ay + q;
        const k = ax + 2 * p;
        const cy = ay + 2 * q;
        return {
          prompt: `Find k if the points A(${ax}, ${ay}), B(${bx}, ${by}) and C(k, ${cy}) are collinear.`,
          answer: `k = ${k}`,
          hints: ["Collinear points have equal slopes.", "Equate the slope of AB and the slope of AC."],
          solution: `Slope AB = (${by} − ${ay})/(${bx} − ${ax}) = ${q}/${p}. Slope AC = (${cy} − ${ay})/(k − ${ax}) = ${2 * q}/(k − ${ax}). Equating gives k = ${k}.`,
          label: "4-mark · collinearity",
        };
      }
      default: {
        const r = 1 + v;
        const p = 2;
        const q = 2 * r;
        const x = (p * p + q * q) / (2 * p);
        return {
          prompt: `Find the point on the x-axis which is equidistant from A(0, 0) and B(${p}, ${q}).`,
          answer: `(${x}, 0)`,
          hints: ["Let the point be (x, 0).", "Equate the squares of the distances to A and B."],
          solution: `Let P = (x, 0). Then PA² = PB² gives x² = (x − ${p})² + ${q}². Solving, x = ${x}. So P = (${x}, 0).`,
          label: "5-mark · locus on an axis",
        };
      }
    }
  });
}

function trigonometry(index: number): ContentItem[] {
  const evaluations: { prompt: string; answer: string; solution: string }[] = [
    { prompt: "Evaluate sin 30° + cos 60°.", answer: "1", solution: "1/2 + 1/2 = 1." },
    { prompt: "Evaluate tan 45° + cot 45°.", answer: "2", solution: "1 + 1 = 2." },
    { prompt: "Evaluate sin² 30° + cos² 30°.", answer: "1", solution: "Identity sin²θ + cos²θ = 1." },
    { prompt: "Evaluate 2 sin 30° cos 30°.", answer: "√3/2", solution: "2 × 1/2 × √3/2 = √3/2." },
    { prompt: "Evaluate sec² 45° − tan² 45°.", answer: "1", solution: "sec²θ − tan²θ = 1." },
    { prompt: "Evaluate cosec 30° − cot 45°.", answer: "1", solution: "2 − 1 = 1." },
    { prompt: "Evaluate sin 60° cos 30° + cos 60° sin 30°.", answer: "1", solution: "sin(60° + 30°) = sin 90° = 1." },
    { prompt: "Evaluate tan 30° tan 60°.", answer: "1", solution: "(1/√3) × √3 = 1." },
    { prompt: "Evaluate sin 45° cos 45°.", answer: "1/2", solution: "(1/√2)(1/√2) = 1/2." },
    { prompt: "Evaluate 2 cos² 60° − 1.", answer: "−1/2", solution: "2(1/4) − 1 = −1/2." },
    { prompt: "Evaluate sin 90° − 2 cos 60°.", answer: "0", solution: "1 − 2(1/2) = 0." },
    { prompt: "Evaluate sec 60° − tan 45°.", answer: "1", solution: "2 − 1 = 1." },
    { prompt: "Evaluate 2 sin² 45° − 1.", answer: "0", solution: "2(1/2) − 1 = 0." },
    { prompt: "Evaluate cos² 30° − sin² 30°.", answer: "1/2", solution: "3/4 − 1/4 = 1/2." },
    { prompt: "Evaluate 3 tan² 30° + 1.", answer: "2", solution: "3(1/3) + 1 = 2." },
    { prompt: "Evaluate 4 sin² 60° − 3.", answer: "0", solution: "4(3/4) − 3 = 0." },
    { prompt: "Evaluate 2 cosec² 45°.", answer: "4", solution: "2(√2)² = 4." },
    { prompt: "Evaluate 5 cos² 60° + 4 sec² 30°.", answer: "79/12", solution: "5(1/4) + 4(4/3) = 5/4 + 16/3 = 79/12." },
    { prompt: "Evaluate 2 sin 30° + 3 cos 60° − tan 45°.", answer: "1.5", solution: "1 + 1.5 − 1 = 1.5." },
    { prompt: "Evaluate 3 cosec² 60° − 2 sec² 45°.", answer: "0", solution: "3(4/3) − 2(2) = 4 − 4 = 0." },
    { prompt: "Evaluate sin 45° sec 45°.", answer: "1", solution: "(1/√2) × √2 = 1." },
    { prompt: "Evaluate 2 cos² 45°.", answer: "1", solution: "2(1/2) = 1." },
    { prompt: "Evaluate tan² 60° − 3.", answer: "0", solution: "(√3)² − 3 = 3 − 3 = 0." },
    { prompt: "Evaluate sin 60° ÷ cos 30°.", answer: "1", solution: "(√3/2) ÷ (√3/2) = 1." },
    { prompt: "Evaluate 3 sin² 45° + 1.", answer: "5/2", solution: "3(1/2) + 1 = 5/2." },
    { prompt: "Evaluate 4 cos² 30° − 3.", answer: "0", solution: "4(3/4) − 3 = 0." },
    { prompt: "Evaluate sec 30° cos 30°.", answer: "1", solution: "(2/√3)(√3/2) = 1." },
    { prompt: "Evaluate tan 60° cot 60°.", answer: "1", solution: "√3 × 1/√3 = 1." },
    { prompt: "Evaluate 2 sin² 60° + cos² 60°.", answer: "7/4", solution: "2(3/4) + 1/4 = 7/4." },
  ];
  return buildChapterDrill("10-trigonometry", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const item = cycle(evaluations, v);
        return {
          prompt: item.prompt,
          answer: item.answer,
          hints: ["Use the standard trigonometric values.", "Substitute and simplify."],
          solution: item.solution,
          label: "3-mark · standard angles",
        };
      }
      case 1: {
        const [a, b, c] = cycle(PYTHAGOREAN_TRIPLES, v);
        return {
          prompt: `If sin θ = ${a}/${c}, find cos θ and tan θ, where θ is acute.`,
          answer: `cos θ = ${b}/${c}, tan θ = ${a}/${b}`,
          hints: ["Use sin²θ + cos²θ = 1.", "tan θ = sin θ/cos θ."],
          solution: `cos θ = √(1 − ${a * a}/${c * c}) = ${b}/${c}. Hence tan θ = (${a}/${c})/(${b}/${c}) = ${a}/${b}.`,
          label: "3-mark · trigonometric ratios",
        };
      }
      case 2: {
        const a = 1 + (v % 3);
        const b = 1 + (v % 2);
        const p = 5 + (v % 5);
        const q = 3 + (v % 5);
        const x = (90 + p - q) / (a + b);
        const coef = (coefficient: number) => (coefficient === 1 ? "x" : `${coefficient}x`);
        return {
          prompt: `Solve for x: sin(${coef(a)} − ${p}°) = cos(${coef(b)} + ${q}°), where the angles involved are acute.`,
          answer: `x = ${round2(x)}°`,
          hints: ["Use sin A = cos B when A + B = 90°.", "Form a linear equation in x."],
          solution: `sin(${coef(a)} − ${p}°) = cos(${coef(b)} + ${q}°) implies (${coef(a)} − ${p}) + (${coef(b)} + ${q}) = 90. So ${a + b}x = ${90 + p - q}, giving x = ${round2(x)}°.`,
          label: "4-mark · complementary angles",
        };
      }
      case 3: {
        const [a, b] = cycle(PYTHAGOREAN_TRIPLES, v);
        const numerator = a + b;
        const denominator = a - b;
        const g = gcd(Math.abs(numerator), Math.abs(denominator));
        const sign = denominator < 0 ? "−" : "";
        const answer =
          Math.abs(denominator) / g === 1
            ? `${sign}${Math.abs(numerator) / g}`
            : `${sign}${Math.abs(numerator) / g}/${Math.abs(denominator) / g}`;
        return {
          prompt: `If tan θ = ${a}/${b}, find the value of (sin θ + cos θ)/(sin θ − cos θ).`,
          answer,
          hints: ["Write sin θ and cos θ using the given tangent.", "Divide numerator and denominator by cos θ."],
          solution: `Divide numerator and denominator by cos θ: the expression equals (tan θ + 1)/(tan θ − 1) = (${a}/${b} + 1)/(${a}/${b} − 1) = ${answer}.`,
          label: "5-mark · ratio manipulation",
        };
      }
      default: {
        const [a, b, c] = cycle(PYTHAGOREAN_TRIPLES, v);
        const numerator = c + b;
        const denominator = c - b;
        const g = gcd(numerator, denominator);
        const answer =
          denominator / g === 1
            ? String(numerator / g)
            : `${numerator / g}/${denominator / g}`;
        return {
          prompt: `If sin θ = ${a}/${c}, find the value of (1 + cos θ)/(1 − cos θ).`,
          answer,
          hints: ["Find cos θ using sin²θ + cos²θ = 1.", "Substitute the value and simplify."],
          solution: `cos θ = ${b}/${c}. Then (1 + cos θ)/(1 − cos θ) = (1 + ${b}/${c})/(1 − ${b}/${c}) = (${c + b})/(${c - b}) = ${answer}.`,
          label: "5-mark · identity application",
        };
      }
    }
  }, 145);
}

function applications(index: number): ContentItem[] {
  return buildChapterDrill("10-app-trig", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const distance = 10 + 5 * v;
        const angle = cycle([30, 45, 60], v);
        const factor = angle === 30 ? 1 / Math.sqrt(3) : angle === 45 ? 1 : Math.sqrt(3);
        const height = distance * factor;
        return {
          prompt: `The angle of elevation of the top of a tower from a point ${distance} m away on the ground is ${angle}°. Find the height of the tower.`,
          answer: `${round2(height)} m`,
          hints: ["Draw a right triangle with the tower as the opposite side.", `Use tan ${angle}° = height/distance.`],
          solution: `tan ${angle}° = h/${distance}, so h = ${distance} tan ${angle}° = ${round2(height)} m.`,
          label: "3-mark · height of a tower",
        };
      }
      case 1: {
        const distance = 10 + 5 * v;
        const height = (distance * Math.sqrt(3)) / 2;
        return {
          prompt: `From a point on the ground, the angle of elevation of the top of a tower is 30°. On moving ${distance} m towards the tower, the angle becomes 60°. Find the height of the tower.`,
          answer: `${round2(height)} m`,
          hints: ["Let the height be h and the original distance be x.", "Use tan 30° and tan 60° to form two equations."],
          solution: `Let the height be h and the original distance be x. Then h/x = tan 30° and h/(x − ${distance}) = tan 60°. Solving gives h = ${round2(height)} m.`,
          label: "5-mark · two angles of elevation",
        };
      }
      case 2: {
        const length = 10 + 2 * v;
        const angle = cycle([30, 45, 60], v);
        const factor = angle === 30 ? 0.5 : angle === 45 ? 1 / Math.sqrt(2) : Math.sqrt(3) / 2;
        const height = length * factor;
        return {
          prompt: `A ladder ${length} m long reaches a window at a height h when it makes an angle of ${angle}° with the ground. Find h.`,
          answer: `${round2(height)} m`,
          hints: ["The ladder is the hypotenuse.", `Use sin ${angle}° = h/length.`],
          solution: `sin ${angle}° = h/${length}, so h = ${length} sin ${angle}° = ${round2(height)} m.`,
          label: "3-mark · ladder problem",
        };
      }
      case 3: {
        const width = 20 + 5 * v;
        const height = width / (Math.sqrt(3) + 1 / Math.sqrt(3));
        return {
          prompt: `Two poles of equal height stand on opposite sides of a road ${width} m wide. From a point between them on the road, the angles of elevation of their tops are 30° and 60°. Find the height of each pole.`,
          answer: `${round2(height)} m`,
          hints: ["Let the height be h and the distances from the point be x and width − x.", "Use tan 30° and tan 60°."],
          solution: `Let the distances be x and ${width} − x. Then h/x = tan 30° and h/(${width} − x) = tan 60°. Solving gives h = ${round2(height)} m.`,
          label: "5-mark · two poles",
        };
      }
      default: {
        const height = 20 + 5 * v;
        const distance = height * Math.sqrt(3);
        return {
          prompt: `From the top of a building ${height} m high, the angle of depression of a car on the ground is 30°. Find the distance of the car from the foot of the building.`,
          answer: `${round2(distance)} m`,
          hints: ["The angle of depression equals the angle of elevation from the car.", `Use tan 30° = ${height}/distance.`],
          solution: `tan 30° = ${height}/d, so d = ${height}/tan 30° = ${round2(distance)} m.`,
          label: "4-mark · angle of depression",
        };
      }
    }
  });
}

function circles10(index: number): ContentItem[] {
  return buildChapterDrill("10-circles", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const [r, t, d] = cycle(PYTHAGOREAN_TRIPLES, v);
        return {
          prompt: `A tangent is drawn from a point ${d} cm away from the centre of a circle of radius ${r} cm. Find the length of the tangent.`,
          answer: `${t} cm`,
          hints: ["The radius is perpendicular to the tangent at the point of contact.", "Use Pythagoras' theorem."],
          solution: `Tangent length = √(${d}² − ${r}²) = √${d * d - r * r} = ${t} cm.`,
          label: "3-mark · tangent length",
        };
      }
      case 1: {
        const theta = 100 + 4 * v;
        const angle = 180 - theta;
        return {
          prompt: `Two tangents PA and PB are drawn to a circle from an external point P. If ∠AOB = ${theta}°, find ∠APB.`,
          answer: `${angle}°`,
          hints: ["OAPB is a cyclic quadrilateral.", "The angle at the centre and the angle between the tangents are supplementary."],
          solution: `∠APB = 180° − ∠AOB = 180° − ${theta}° = ${angle}°.`,
          label: "4-mark · angle between tangents",
        };
      }
      case 2: {
        const theta = 60 + 4 * v;
        return {
          prompt: `PA and PB are tangents to a circle with centre O from an external point P. If ∠APB = ${theta}°, find ∠AOP and ∠APO.`,
          answer: `∠AOP = ${90 - theta / 2}°, ∠APO = ${theta / 2}°`,
          hints: ["OP bisects the angle between the tangents.", "OA is perpendicular to PA."],
          solution: `OP bisects ∠APB, so ∠APO = ${theta}°/2 = ${theta / 2}°. Since OA ⊥ PA, ∠AOP = 90° − ${theta / 2}° = ${90 - theta / 2}°.`,
          label: "5-mark · tangent geometry",
        };
      }
      case 3: {
        const a = 5 + v;
        const b = 6 + (v % 4);
        const c = 7 + (v % 5);
        const d = a + c - b;
        return {
          prompt: `A quadrilateral ABCD circumscribes a circle. If AB = ${a} cm, BC = ${b} cm and CD = ${c} cm, find DA.`,
          answer: `${d} cm`,
          hints: ["Use the tangent property: AB + CD = BC + DA.", "Substitute the given sides."],
          solution: `For a circumscribed quadrilateral, AB + CD = BC + DA. So ${a} + ${c} = ${b} + DA, giving DA = ${d} cm.`,
          label: "4-mark · circumscribed quadrilateral",
        };
      }
      default: {
        const [r, half, R] = cycle(PYTHAGOREAN_TRIPLES, v);
        const chord = 2 * half;
        return {
          prompt: `A chord of the larger of two concentric circles is tangent to the smaller circle. If the radii are ${R} cm and ${r} cm, find the length of the chord.`,
          answer: `${chord} cm`,
          hints: ["The radius to the point of contact is perpendicular to the chord.", "The perpendicular from the centre bisects the chord."],
          solution: `Half the chord is √(${R}² − ${r}²) = ${half} cm. So the chord is ${chord} cm.`,
          label: "5-mark · concentric circles",
        };
      }
    }
  });
}

export const hardDrill10B: Record<string, ContentItem[]> = {
  "10-triangles": triangles10(0),
  "10-coordinate": coordinate10(0),
  "10-trigonometry": trigonometry(0),
  "10-app-trig": applications(0),
  "10-circles": circles10(0),
};
