import type { ContentItem } from "./types";
import {
  buildChapterDrill,
  cycle,
  PYTHAGOREAN_TRIPLES,
  round2,
} from "./drill-utils";

function triangles9(index: number): ContentItem[] {
  const ratioTriples: [number, number, number][] = [
    [1, 2, 3], [1, 3, 5], [2, 3, 4], [2, 3, 5], [3, 4, 5],
    [1, 1, 2], [2, 2, 5], [1, 2, 6], [1, 4, 5], [1, 5, 6],
    [3, 5, 7], [2, 5, 8], [1, 3, 6], [1, 3, 8], [2, 6, 7],
    [1, 4, 10], [2, 4, 6], [1, 1, 4], [3, 7, 8], [4, 5, 6],
    [3, 4, 6], [2, 3, 7], [4, 6, 7], [3, 8, 9], [5, 6, 8],
    [2, 7, 9], [4, 7, 10], [5, 8, 9], [3, 10, 11],
  ];
  return buildChapterDrill("9-triangles", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const x = 18 + (v % 7);
        const c = 2 + Math.floor(v / 7);
        const d = 180 - 7 * x - 2 * c;
        const base = 2 * x + c;
        const vertex = 3 * x + d;
        return {
          prompt: `In an isosceles triangle, each base angle is (2x + ${c})° and the vertex angle is (3x ${d >= 0 ? "+" : "−"} ${Math.abs(d)})°. Find x and all three angles.`,
          answer: `x = ${x}; base angles = ${base}° each, vertex angle = ${vertex}°`,
          hints: ["The two base angles are equal, so their sum is 2(2x + c).", "The three angles add to 180°."],
          solution: `2(2x + ${c}) + (3x ${d >= 0 ? "+" : "−"} ${Math.abs(d)}) = 180 gives 7x + ${2 * c + d} = 180, so x = ${x}. The base angles are ${base}° each and the vertex angle is ${vertex}°.`,
          label: "3-mark · isosceles triangle",
        };
      }
      case 1: {
        const [a, b, c] = cycle(ratioTriples, v);
        const total = a + b + c;
        const scale = 180 / total;
        const largest = scale * c;
        const middle = scale * b;
        const smallest = scale * a;
        return {
          prompt: `The angles of a triangle are in the ratio ${a} : ${b} : ${c}. The largest angle is ${largest}°. Find the other two angles and classify the triangle.`,
          answer: `${smallest}° and ${middle}°; ${largest === 90 ? "right-angled" : largest > 90 ? "obtuse-angled" : "acute-angled"} triangle`,
          hints: [`The largest angle corresponds to ${c} parts.`, "Find the value of one part, then find the other angles."],
          solution: `One part = ${largest}/${c} = ${scale}°. The other angles are ${a} × ${scale}° = ${smallest}° and ${b} × ${scale}° = ${middle}°. Since the largest angle is ${largest}°, the triangle is ${largest === 90 ? "right-angled" : largest > 90 ? "obtuse-angled" : "acute-angled"}.`,
          label: "3-mark · angles in a ratio",
        };
      }
      case 2: {
        const kind = v % 4;
        if (kind === 0) {
          const a = 5 + v;
          const b = 6 + v;
          const angle = 50 + 2 * (v % 10);
          return {
            prompt: `In triangles ABC and PQR, AB = PQ = ${a} cm, AC = PR = ${b} cm and ∠A = ∠P = ${angle}°. Prove that ΔABC ≅ ΔPQR by the SAS criterion, and hence prove that BC = QR and ∠B = ∠Q.`,
            answer: `ΔABC ≅ ΔPQR by SAS; therefore BC = QR and ∠B = ∠Q.`,
            hints: ["The equal angle lies between the two pairs of equal sides.", "Corresponding parts of congruent triangles are equal."],
            solution: `In ΔABC and ΔPQR, AB = PQ = ${a} cm, AC = PR = ${b} cm and the included ∠A = ∠P = ${angle}°. Hence ΔABC ≅ ΔPQR by SAS. Corresponding parts of congruent triangles are equal, so BC = QR and ∠B = ∠Q.`,
            label: "4-mark · congruence proof",
          };
        }
        if (kind === 1) {
          const angleA = 40 + 2 * (v % 8);
          const angleB = 55 + 2 * (v % 6);
          const side = 5 + v;
          return {
            prompt: `In triangles ABC and PQR, ∠A = ∠P = ${angleA}°, ∠B = ∠Q = ${angleB}° and AB = PQ = ${side} cm. Prove that ΔABC ≅ ΔPQR by the ASA criterion, and hence prove that AC = PR.`,
            answer: `ΔABC ≅ ΔPQR by ASA; therefore AC = PR.`,
            hints: [`The equal side AB lies between the angles A and B.`, "Corresponding parts of congruent triangles are equal."],
            solution: `In ΔABC and ΔPQR, ∠A = ∠P = ${angleA}°, ∠B = ∠Q = ${angleB}° and the included side AB = PQ = ${side} cm. Hence ΔABC ≅ ΔPQR by ASA. Corresponding parts of congruent triangles are equal, so AC = PR (and also BC = QR).`,
            label: "4-mark · congruence proof",
          };
        }
        if (kind === 2) {
          const a = 5 + v;
          const b = 7 + v;
          const c = 9 + v;
          return {
            prompt: `In triangles ABC and PQR, AB = PQ = ${a} cm, BC = QR = ${b} cm and CA = RP = ${c} cm. Prove that ΔABC ≅ ΔPQR by the SSS criterion, and hence prove that ∠A = ∠P.`,
            answer: `ΔABC ≅ ΔPQR by SSS; therefore ∠A = ∠P.`,
            hints: ["All three pairs of corresponding sides are equal.", "Corresponding parts of congruent triangles are equal."],
            solution: `In ΔABC and ΔPQR, AB = PQ = ${a} cm, BC = QR = ${b} cm and CA = RP = ${c} cm. Hence ΔABC ≅ ΔPQR by SSS. Corresponding parts of congruent triangles are equal, so ∠A = ∠P (and similarly for the other angles).`,
            label: "4-mark · congruence proof",
          };
        }
        const hypotenuse = 13 + v;
        const leg = 5 + v;
        return {
          prompt: `In right triangles ABC and PQR, ∠B = ∠Q = 90°, AC = PR = ${hypotenuse} cm and AB = PQ = ${leg} cm. Prove that ΔABC ≅ ΔPQR by the RHS criterion, and hence prove that BC = QR.`,
          answer: `ΔABC ≅ ΔPQR by RHS; therefore BC = QR.`,
          hints: ["Both triangles are right-angled, with equal hypotenuses and one pair of equal legs.", "Corresponding parts of congruent triangles are equal."],
          solution: `In right triangles ABC and PQR, ∠B = ∠Q = 90°, the hypotenuse AC = PR = ${hypotenuse} cm and the leg AB = PQ = ${leg} cm. Hence ΔABC ≅ ΔPQR by RHS. Corresponding parts of congruent triangles are equal, so BC = QR (and ∠A = ∠P).`,
          label: "4-mark · congruence proof",
        };
      }
      case 3: {
        const a = 4 + (v % 7);
        const b = a + 3 + (v % 5);
        const maxThird = a + b - 1;
        const minThird = b - a + 1;
        return {
          prompt: `Two sides of a triangle are ${a} cm and ${b} cm. Find the range of values of the third side. If the third side is a whole number, find its greatest and least possible values.`,
          answer: `${b - a} cm < third side < ${a + b} cm; greatest = ${maxThird} cm, least = ${minThird} cm`,
          hints: ["The sum of any two sides must exceed the third side.", "The third side must also be greater than the difference of the two given sides."],
          solution: `The triangle inequality requires ${b} − ${a} < c < ${b} + ${a}, that is ${b - a} < c < ${a + b}. For a whole-number third side, the greatest value is ${maxThird} cm and the least is ${minThird} cm.`,
          label: "4-mark · triangle inequality",
        };
      }
      default: {
        const [a, b, c] = cycle(PYTHAGOREAN_TRIPLES, v);
        return {
          prompt: `In right triangle ABC, ∠B = 90°, AB = ${a} cm and BC = ${b} cm. Find AC and the length of the perpendicular from B to AC.`,
          answer: `AC = ${c} cm, perpendicular = ${round2((a * b) / c)} cm`,
          hints: ["Use Pythagoras' theorem for AC.", "The perpendicular from the right angle to the hypotenuse is ab/c."],
          solution: `AC = √(${a}² + ${b}²) = ${c} cm. The perpendicular = ${a} × ${b}/${c} = ${round2((a * b) / c)} cm.`,
          label: "5-mark · right triangle",
        };
      }
    }
  }, 145);
}

function quadrilaterals(index: number): ContentItem[] {
  return buildChapterDrill("9-quadrilaterals", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const x = 8 + v;
        const p = 20 + 2 * (v % 8);
        const q = 180 - 5 * x - p;
        const first = 2 * x + p;
        const second = 3 * x + q;
        return {
          prompt: `In parallelogram ABCD, ∠A = (2x + ${p})° and ∠B = (3x + ${q})°. Find x and all four angles of the parallelogram.`,
          answer: `x = ${x}; the angles are ${first}°, ${second}°, ${first}° and ${second}°`,
          hints: ["Adjacent angles of a parallelogram are supplementary.", "Opposite angles of a parallelogram are equal."],
          solution: `∠A + ∠B = 180°, so (2x + ${p}) + (3x + ${q}) = 180. Hence 5x + ${p + q} = 180, giving x = ${x}. Then ∠A = 2(${x}) + ${p} = ${first}° and ∠B = 3(${x}) + ${q} = ${second}°. Opposite angles are equal, so the four angles are ${first}°, ${second}°, ${first}° and ${second}°.`,
          label: "3-mark · parallelogram angles",
        };
      }
      case 1: {
        const t = v + 2;
        const b = 3 + (v % 4);
        const de = 2 * t + b;
        const bc = 4 * t + 2 * b;
        return {
          prompt: `In triangle ABC, D and E are the midpoints of AB and AC. If DE = (2x + ${b}) cm and BC = (3x + ${2 * b + t}) cm, find x and the length of BC.`,
          answer: `x = ${t}; BC = ${bc} cm`,
          hints: ["Use the midpoint theorem: BC = 2 DE.", "Form an equation in x and solve it."],
          solution: `By the midpoint theorem, BC = 2 DE. Hence 3x + ${2 * b + t} = 2(2x + ${b}) = 4x + ${2 * b}. So x = ${t}. Then BC = 3(${t}) + ${2 * b + t} = ${bc} cm (twice DE = ${de} cm).`,
          label: "3-mark · midpoint theorem",
        };
      }
      case 2: {
        const [a, b, c] = cycle(PYTHAGOREAN_TRIPLES, v);
        const d1 = 2 * a;
        const d2 = 2 * b;
        const area = (d1 * d2) / 2;
        return {
          prompt: `The area of a rhombus is ${area} cm² and one diagonal is ${d1} cm. Find the other diagonal, the side of the rhombus and its perimeter.`,
          answer: `Other diagonal = ${d2} cm, side = ${c} cm, perimeter = ${4 * c} cm`,
          hints: ["Area of a rhombus = ½ d₁ d₂.", "The diagonals bisect each other at right angles; use Pythagoras for the side."],
          solution: `Area = ½ × ${d1} × d₂ = ${area}, so d₂ = ${d2} cm. The half-diagonals are ${a} cm and ${b} cm. Since they meet at right angles, side = √(${a}² + ${b}²) = ${c} cm. Perimeter = 4 × ${c} = ${4 * c} cm.`,
          label: "4-mark · rhombus",
        };
      }
      case 3: {
        const ad = 4 + (v % 9);
        const ab = ad + 2 + (v % 7);
        const ec = ab - ad;
        return {
          prompt: `In parallelogram ABCD, AB = ${ab} cm and AD = ${ad} cm. The bisector of ∠DAB meets DC at E. Find DE and EC, justifying each step.`,
          answer: `DE = ${ad} cm and EC = ${ec} cm`,
          hints: ["AB is parallel to DC, so use alternate angles.", "Show that triangle ADE is isosceles."],
          solution: `Since AB ∥ DC, ∠DEA = ∠EAB (alternate angles). Also ∠DAE = ∠EAB because AE bisects ∠DAB. Hence ∠DAE = ∠DEA, so triangle ADE is isosceles and DE = DA = ${ad} cm. Opposite sides of a parallelogram are equal, so DC = AB = ${ab} cm. Therefore EC = DC − DE = ${ab} − ${ad} = ${ec} cm.`,
          label: "4-mark · angle bisector in a parallelogram",
        };
      }
      default: {
        const [a, b, c] = cycle(PYTHAGOREAN_TRIPLES, v);
        const d1 = 2 * a;
        const d2 = 2 * b;
        const area = (d1 * d2) / 2;
        return {
          prompt: `The diagonals AC and BD of quadrilateral ABCD bisect each other at right angles. If AC = ${d1} cm and BD = ${d2} cm, prove that ABCD is a rhombus. Hence find its area and perimeter.`,
          answer: `ABCD is a rhombus; area = ${area} cm², perimeter = ${4 * c} cm`,
          hints: ["Diagonals that bisect each other make a parallelogram.", "A parallelogram with perpendicular diagonals is a rhombus; all four right triangles are congruent."],
          solution: `Since the diagonals bisect each other, ABCD is a parallelogram. Let them meet at O. The four right triangles AOB, BOC, COD and DOA have OA = OC = ${a} cm, OB = OD = ${b} cm and a common right angle, so they are congruent (SAS). Hence AB = BC = CD = DA = √(${a}² + ${b}²) = ${c} cm, so ABCD is a rhombus. Area = ½ × ${d1} × ${d2} = ${area} cm² and perimeter = 4 × ${c} = ${4 * c} cm.`,
          label: "5-mark · rhombus proof",
        };
      }
    }
  });
}

const PARALLEL_CHORD_PAIRS: [number, number, number, number, number][] = [
  [25, 7, 24, 15, 20],
  [65, 16, 63, 25, 60],
  [85, 13, 84, 36, 77],
  [125, 44, 117, 75, 100],
  [145, 17, 144, 24, 143],
  [50, 14, 48, 30, 40],
  [65, 16, 63, 33, 56],
  [85, 36, 77, 40, 75],
  [100, 28, 96, 60, 80],
  [125, 35, 120, 75, 100],
  [13, 5, 12, 12, 5],
  [17, 8, 15, 15, 8],
  [25, 15, 20, 20, 15],
  [29, 20, 21, 21, 20],
  [37, 12, 35, 35, 12],
  [41, 9, 40, 40, 9],
  [53, 28, 45, 45, 28],
  [61, 11, 60, 60, 11],
  [65, 25, 60, 33, 56],
];

function circles9(index: number): ContentItem[] {
  return buildChapterDrill("9-circles", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const [half, inner, radius] = cycle(PYTHAGOREAN_TRIPLES, v);
        return {
          prompt: `Two concentric circles have radii ${radius} cm and ${inner} cm. Find the length of the chord of the larger circle that touches the smaller circle.`,
          answer: `${2 * half} cm`,
          hints: ["The radius drawn to the point of contact is perpendicular to the chord.", "The perpendicular from the centre bisects the chord; use Pythagoras."],
          solution: `Let the chord touch the smaller circle at P. Then OP = ${inner} cm and OP ⟂ chord. So OP bisects the chord at P. If Q is an end of the chord, OQ = ${radius} cm and PQ = √(${radius}² − ${inner}²) = ${half} cm. Hence the chord is 2 × ${half} = ${2 * half} cm.`,
          label: "3-mark · chord of a concentric circle",
        };
      }
      case 1: {
        const x = 6 + v;
        const p = 10 + 5 * (v % 5);
        const q = 180 - 5 * x - p;
        const angleA = 2 * x + p;
        const angleC = 3 * x + q;
        return {
          prompt: `In cyclic quadrilateral ABCD, ∠A = (2x + ${p})° and ∠C = (3x + ${q})°. Find x, ∠A and ∠C.`,
          answer: `x = ${x}; ∠A = ${angleA}°, ∠C = ${angleC}°`,
          hints: ["Opposite angles of a cyclic quadrilateral are supplementary.", "Form the equation ∠A + ∠C = 180°."],
          solution: `Opposite angles of a cyclic quadrilateral are supplementary, so (2x + ${p}) + (3x + ${q}) = 180. Hence 5x + ${p + q} = 180 and x = ${x}. Then ∠A = 2(${x}) + ${p} = ${angleA}° and ∠C = 3(${x}) + ${q} = ${angleC}°.`,
          label: "3-mark · cyclic quadrilateral",
        };
      }
      case 2: {
        const x = 20 + (v % 12);
        const p = 10 + 2 * (v % 5);
        const q = 180 - 5 * x - p;
        const angleB = 3 * x + p;
        const angleD = 2 * x + q;
        const angleA = 60 + 5 * (v % 7);
        const angleC = 180 - angleA;
        return {
          prompt: `In cyclic quadrilateral ABCD, ∠B = (3x + ${p})°, ∠D = (2x + ${q})° and ∠A = ${angleA}°. Find x and all four angles of the quadrilateral.`,
          answer: `x = ${x}; ∠A = ${angleA}°, ∠B = ${angleB}°, ∠C = ${angleC}°, ∠D = ${angleD}°`,
          hints: ["Both pairs of opposite angles of a cyclic quadrilateral are supplementary.", "Use ∠B + ∠D = 180° first, then ∠A + ∠C = 180°."],
          solution: `Since ∠B + ∠D = 180°, (3x + ${p}) + (2x + ${q}) = 180, so 5x + ${p + q} = 180 and x = ${x}. Hence ∠B = ${angleB}° and ∠D = ${angleD}°. Also ∠A + ∠C = 180°, so ∠C = 180° − ${angleA}° = ${angleC}°.`,
          label: "4-mark · cyclic quadrilateral angles",
        };
      }
      case 3: {
        const x = 10 + v;
        const p = 10 + 5 * (v % 4);
        const q = 2 * x + p;
        const angle = 5 * x + p;
        return {
          prompt: `In a circle with centre O, AB and CD are equal chords. If ∠AOB = (5x + ${p})° and ∠COD = (3x + ${q})°, find x and ∠AOB. Hence prove that equal chords of a circle are equidistant from the centre.`,
          answer: `x = ${x}; ∠AOB = ${angle}°; equal chords are equidistant from the centre.`,
          hints: ["Equal chords subtend equal angles at the centre.", "Draw perpendiculars from O to AB and CD and use congruent right triangles."],
          solution: `Equal chords subtend equal angles at the centre, so 5x + ${p} = 3x + ${q}. Hence 2x = ${q - p} and x = ${x}. Then ∠AOB = 5(${x}) + ${p} = ${angle}°. For the proof, draw OM ⟂ AB and ON ⟂ CD. Right triangles OMA and ONC have equal hypotenuses OA = OC (radii) and equal angles at O (halves of equal central angles), so they are congruent. Hence OM = ON, that is, the chords are equidistant from the centre.`,
          label: "4-mark · equal chords",
        };
      }
      default: {
        const [radius, half1, dist1, half2, dist2] = cycle(PARALLEL_CHORD_PAIRS, v);
        return {
          prompt: `A circle has radius ${radius} cm. Two parallel chords of lengths ${2 * half1} cm and ${2 * half2} cm are drawn in it. Find the distance between the chords when they lie (i) on the same side of the centre, (ii) on opposite sides of the centre.`,
          answer: `(i) ${Math.abs(dist1 - dist2)} cm, (ii) ${dist1 + dist2} cm`,
          hints: ["The perpendicular from the centre bisects each chord.", "Find each chord's distance from the centre using Pythagoras, then add or subtract."],
          solution: `Half-chords are ${half1} cm and ${half2} cm. Their distances from the centre are √(${radius}² − ${half1}²) = ${dist1} cm and √(${radius}² − ${half2}²) = ${dist2} cm. On the same side the distance between the chords is |${dist1} − ${dist2}| = ${Math.abs(dist1 - dist2)} cm. On opposite sides it is ${dist1} + ${dist2} = ${dist1 + dist2} cm.`,
          label: "5-mark · parallel chords",
        };
      }
    }
  });
}

function heron(index: number): ContentItem[] {
  const triples: [number, number, number, number][] = [
    [3, 25, 26, 36], [4, 13, 15, 24], [5, 29, 30, 72], [6, 25, 29, 60],
    [7, 15, 20, 42], [8, 26, 30, 96], [8, 29, 35, 84], [9, 10, 17, 36],
    [10, 17, 21, 84], [10, 35, 39, 168], [11, 13, 20, 66], [11, 25, 30, 132],
    [12, 17, 25, 90], [12, 39, 45, 216], [13, 14, 15, 84], [13, 20, 21, 126],
    [13, 30, 37, 180], [13, 37, 40, 240], [13, 40, 45, 252],
  ];
  return buildChapterDrill("9-heron", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const [a, b, c, area] = cycle(triples, v);
        const s = (a + b + c) / 2;
        return {
          prompt: `Find the area of a triangle with sides ${a} cm, ${b} cm and ${c} cm using Heron's formula.`,
          answer: `${area} cm²`,
          hints: ["First find the semi-perimeter s.", "Use area = √(s(s − a)(s − b)(s − c))."],
          solution: `s = (${a} + ${b} + ${c})/2 = ${s}. Area = √(${s} × ${s - a} × ${s - b} × ${s - c}) = √${s * (s - a) * (s - b) * (s - c)} = ${area} cm².`,
          label: "3-mark · Heron's formula",
        };
      }
      case 1: {
        const side = 2 * (2 + v);
        const k = (2 + v) ** 2;
        const area = k * Math.sqrt(3);
        return {
          prompt: `The area of an equilateral triangle is ${k}√3 cm². Find its side and perimeter.`,
          answer: `Side = ${side} cm, perimeter = ${3 * side} cm`,
          hints: ["Use area = (√3/4)a².", "Equate (√3/4)a² with the given area and solve for a."],
          solution: `(√3/4)a² = ${k}√3, so a² = ${4 * k} and a = ${side} cm. Perimeter = 3 × ${side} = ${3 * side} cm. (The area is ${round2(area)} cm².)`,
          label: "3-mark · equilateral triangle",
        };
      }
      case 2: {
        const [half, height, side] = cycle(PYTHAGOREAN_TRIPLES, v);
        const base = 2 * half;
        const area = half * height;
        return {
          prompt: `An isosceles triangle has base ${base} cm and area ${area} cm². Find its equal sides.`,
          answer: `${side} cm each`,
          hints: ["Area = ½ × base × height, so find the height first.", "The height bisects the base; use Pythagoras to find an equal side."],
          solution: `Height = 2 × ${area}/${base} = ${height} cm. The height bisects the base, so each half-base is ${half} cm. Equal side = √(${height}² + ${half}²) = ${side} cm.`,
          label: "4-mark · isosceles triangle",
        };
      }
      case 3: {
        const diagonal = 2 * (5 + v);
        const offset1 = 2 + (v % 5);
        const offset2 = 3 + (v % 6);
        const area = (diagonal * (offset1 + offset2)) / 2;
        const rate = 4 + (v % 5);
        const cost = area * rate;
        return {
          prompt: `A quadrilateral field has a diagonal of ${diagonal} m and the perpendicular offsets from the opposite vertices to the diagonal are ${offset1} m and ${offset2} m. Find its area and the cost of levelling it at ₹${rate} per m².`,
          answer: `Area = ${area} m², cost = ₹${cost}`,
          hints: ["Split the quadrilateral into two triangles along the diagonal.", "Area = ½ × diagonal × (sum of offsets)."],
          solution: `Area = ½ × ${diagonal} × (${offset1} + ${offset2}) = ${area} m². Cost = ${area} × ${rate} = ₹${cost}.`,
          label: "5-mark · quadrilateral field",
        };
      }
      default: {
        const [a, b, c, area] = cycle(triples, v);
        const s = (a + b + c) / 2;
        const rate = 5 + (v % 6);
        const cost = area * rate;
        return {
          prompt: `A triangular field has sides ${a} m, ${b} m and ${c} m. Find the cost of levelling it at ₹${rate} per m².`,
          answer: `₹${cost}`,
          hints: ["Find the area using Heron's formula.", `Multiply the area by ₹${rate}.`],
          solution: `s = (${a} + ${b} + ${c})/2 = ${s}. Area = √(${s} × ${s - a} × ${s - b} × ${s - c}) = ${area} m². Cost = ${area} × ${rate} = ₹${cost}.`,
          label: "5-mark · cost of levelling",
        };
      }
    }
  });
}

function surfaceVolume9(index: number): ContentItem[] {
  return buildChapterDrill("9-surface-volume", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const k = 1 + (v % 4);
        const h = 6 + v;
        const r = 7 * k;
        const csa = 44 * k * h;
        const volume = 154 * k * k * h;
        return {
          prompt: `The curved surface area of a cylinder is ${csa} cm² and its height is ${h} cm. Find its radius and volume. (Take π = 22/7.)`,
          answer: `Radius = ${r} cm, volume = ${volume} cm³`,
          hints: ["Use CSA = 2πrh to find the radius.", "Then use volume = πr²h."],
          solution: `CSA = 2πrh = 2 × (22/7) × r × ${h} = ${csa}, so r = ${r} cm. Volume = πr²h = (22/7) × ${r}² × ${h} = ${volume} cm³.`,
          label: "3-mark · cylinder",
        };
      }
      case 1: {
        const first = v < 10;
        const k = first ? 1 + v : 1 + (v - 10);
        const r = first ? 7 * k : 24 * k;
        const h = first ? 24 * k : 7 * k;
        const slant = 25 * k;
        const volume = first ? 1232 * k * k * k : 4224 * k * k * k;
        return {
          prompt: `A cone has volume ${volume} cm³ and height ${h} cm. Find its radius and slant height. (Take π = 22/7.)`,
          answer: `Radius = ${r} cm, slant height = ${slant} cm`,
          hints: ["Use volume = (1/3)πr²h to find r².", "Slant height = √(r² + h²)."],
          solution: `(1/3)πr²h = ${volume}, so (1/3) × (22/7) × r² × ${h} = ${volume}, giving r² = ${r * r} and r = ${r} cm. Slant height = √(${r}² + ${h}²) = √${r * r + h * h} = ${slant} cm.`,
          label: "3-mark · cone",
        };
      }
      case 2: {
        const k = 1 + (v % 4);
        const h = 8 + v;
        const r = 7 * k;
        const tsa = 44 * k * h + 462 * k * k;
        return {
          prompt: `A solid is formed by placing a hemispherical dome of radius ${r} cm on top of a cylinder of the same radius and height ${h} cm. Find the total surface area of the solid, including the base of the cylinder. (Take π = 22/7.)`,
          answer: `${tsa} cm²`,
          hints: ["The cylinder contributes its curved surface and one circular base.", "The hemispherical dome contributes 2πr²."],
          solution: `Curved surface of cylinder = 2πrh = 2 × (22/7) × ${r} × ${h} = ${44 * k * h} cm². Base circle = πr² = (22/7) × ${r}² = ${154 * k * k} cm². Curved surface of hemisphere = 2πr² = ${308 * k * k} cm². Total = ${44 * k * h} + ${154 * k * k} + ${308 * k * k} = ${tsa} cm².`,
          label: "4-mark · cylinder and hemisphere",
        };
      }
      case 3: {
        const a = 2 + (v % 3);
        const b = 1 + (v % Math.max(1, a - 1));
        const h = 8 + v;
        const outer = 7 * a;
        const inner = 7 * b;
        const volume = 154 * (a * a - b * b) * h;
        const density = 2 + (v % 4);
        const mass = volume * density;
        return {
          prompt: `A hollow cylindrical pipe has external radius ${outer} cm, internal radius ${inner} cm and length ${h} cm. Find the volume of metal used and the mass of the pipe if 1 cm³ of the metal weighs ${density} g.`,
          answer: `Volume = ${volume} cm³, mass = ${mass} g`,
          hints: ["Volume of metal = πh(R² − r²).", "Mass = volume × density."],
          solution: `Volume = πh(R² − r²) = (22/7) × ${h} × (${outer}² − ${inner}²) = (22/7) × ${h} × ${outer * outer - inner * inner} = ${volume} cm³. Mass = ${volume} × ${density} = ${mass} g.`,
          label: "5-mark · hollow cylinder",
        };
      }
      default: {
        const k = 1 + (v % 3);
        const h = 10 + v;
        const r = 7 * k;
        const coneHeight = 24 * k;
        const slant = 25 * k;
        const area = 44 * k * h + 550 * k * k;
        const rate = 5 + (v % 5);
        const cost = area * rate;
        return {
          prompt: `A tent is in the shape of a cylinder of radius ${r} m and height ${h} m, surmounted by a cone of the same radius and height ${coneHeight} m. Find the area of the canvas required for the curved surfaces and the cost of the canvas at ₹${rate} per m². (Take π = 22/7.)`,
          answer: `Area = ${area} m², cost = ₹${cost}`,
          hints: ["Canvas covers the curved surface of the cylinder and the lateral surface of the cone.", "The slant height of the cone is √(r² + H²)."],
          solution: `Slant height of the cone = √(${r}² + ${coneHeight}²) = ${slant} m. Cylinder curved surface = 2πrh = 2 × (22/7) × ${r} × ${h} = ${44 * k * h} m². Cone lateral surface = πrl = (22/7) × ${r} × ${slant} = ${550 * k * k} m². Total canvas = ${area} m². Cost = ${area} × ${rate} = ₹${cost}.`,
          label: "5-mark · tent",
        };
      }
    }
  });
}

const MISSING_FREQ_SETS: [number, number, number, number, number, number][] = [
  [7, 18, 9, 15, 1, 27],
  [7, 18, 10, 13, 2, 27],
  [8, 18, 6, 17, 1, 27],
  [8, 18, 7, 15, 2, 27],
  [8, 17, 8, 16, 1, 27],
  [8, 18, 8, 13, 3, 27],
  [8, 17, 9, 14, 2, 27],
  [8, 18, 9, 11, 4, 27],
  [8, 16, 10, 15, 1, 27],
  [8, 17, 10, 12, 3, 27],
  [8, 18, 10, 9, 5, 27],
  [5, 18, 10, 16, 1, 28],
  [6, 18, 7, 18, 1, 28],
  [6, 18, 8, 16, 2, 28],
  [6, 17, 9, 17, 1, 28],
  [6, 18, 9, 14, 3, 28],
  [6, 17, 10, 15, 2, 28],
  [6, 18, 10, 12, 4, 28],
  [7, 18, 5, 18, 2, 28],
];

function statistics9(index: number): ContentItem[] {
  return buildChapterDrill("9-statistics", (i) => {
    const v = Math.floor(i / 5);
    switch (i % 5) {
      case 0: {
        const values = [5, 10, 15, 20, 25];
        const frequencies = [2 + v, 3 + (v % 4), 4 + (v % 3), 5, 1];
        const total = frequencies.reduce((sum, f) => sum + f, 0);
        const weighted = values.reduce((sum, value, index) => sum + value * frequencies[index], 0);
        const mean = weighted / total;
        return {
          prompt: "Find the mean of the following frequency distribution using the direct method.",
          answer: round2(mean),
          hints: ["Multiply each observation by its frequency.", "Divide the total of these products by the total frequency."],
          solution: `Σf = ${frequencies.join(" + ")} = ${total}. Σfx = ${values.map((value, index) => `${value} × ${frequencies[index]}`).join(" + ")} = ${weighted}. Mean = ${weighted}/${total} = ${round2(mean)}.`,
          label: "3-mark · mean of a frequency distribution",
          table: {
            headers: ["Observation", "Frequency"],
            rows: values.map((value, index) => [String(value), String(frequencies[index])]),
          },
        };
      }
      case 1: {
        const x = 8 + v;
        const median = x + 7;
        return {
          prompt: `The median of the following observations, arranged in ascending order, is ${median}: 5, 12, x + 4, x + 10, 40, 48. Find x.`,
          answer: `x = ${x}`,
          hints: ["There are six observations, so the median is the average of the third and fourth.", "Add the two middle expressions and divide by 2."],
          solution: `The third and fourth observations are x + 4 and x + 10. Their average is ((x + 4) + (x + 10))/2 = x + 7. Hence x + 7 = ${median}, so x = ${x}.`,
          label: "3-mark · median with an unknown",
        };
      }
      case 2: {
        const a = 2 + (v % 4);
        const b = 3 + (v % 5);
        const c = 4 + (v % 3);
        const d = 2 + (v % 6);
        const f = 3 * a + 2 * b + c;
        const values = [10, 20, 30, 40, 50];
        return {
          prompt: "The mean of the following frequency distribution is 40. Find the missing frequency f.",
          answer: `f = ${f}`,
          hints: ["Let the total frequency be N and the total of fx be S.", "Use S/N = 40 and simplify; the frequency at 40 cancels out."],
          solution: `Let N = ${a} + ${b} + ${c} + ${d} + f and S = 10(${a}) + 20(${b}) + 30(${c}) + 40(${d}) + 50f. Since S/N = 40, we get 10(${a}) + 20(${b}) + 30(${c}) + 50f = 40(${a} + ${b} + ${c} + f). Hence 10f = 30(${a}) + 20(${b}) + 10(${c}), so f = 3(${a}) + 2(${b}) + ${c} = ${f}.`,
          label: "4-mark · missing frequency from the mean",
          table: {
            headers: ["Observation", "Frequency"],
            rows: [
              ["10", String(a)],
              ["20", String(b)],
              ["30", String(c)],
              ["40", String(d)],
              ["50", "f"],
            ],
          },
        };
      }
      case 3: {
        const mean = 16 + v;
        const firstMean = mean - 3;
        const lastMean = mean + 2;
        return {
          prompt: `The mean of 25 observations is ${mean}. The mean of the first 10 observations is ${firstMean}. Find the mean of the remaining 15 observations.`,
          answer: `${lastMean}`,
          hints: ["Find the total of all 25 observations.", "Subtract the total of the first 10 observations from it."],
          solution: `Total of 25 observations = 25 × ${mean} = ${25 * mean}. Total of the first 10 = 10 × ${firstMean} = ${10 * firstMean}. Total of the remaining 15 = ${25 * mean} − ${10 * firstMean} = ${15 * lastMean}. Their mean = ${15 * lastMean}/15 = ${lastMean}.`,
          label: "4-mark · combined mean",
        };
      }
      default: {
        const [a, f1, c, f2, e, mean] = cycle(MISSING_FREQ_SETS, v);
        return {
          prompt: `The mean of the following frequency distribution is ${mean} and its total frequency is 50. Find the missing frequencies f₁ and f₂.`,
          answer: `f₁ = ${f1}, f₂ = ${f2}`,
          hints: ["Form one equation from the total frequency.", "Form a second equation from the mean, then solve the pair."],
          solution: `Total frequency: ${a} + f₁ + ${c} + f₂ + ${e} = 50, so f₁ + f₂ = ${50 - a - c - e}. Total of fx: 10(${a}) + 20f₁ + 30(${c}) + 40f₂ + 50(${e}) = 50 × ${mean} = ${50 * mean}. This simplifies to 20f₁ + 40f₂ = ${50 * mean - 10 * a - 30 * c - 50 * e}. Solving with f₁ + f₂ = ${50 - a - c - e} gives f₂ = ${f2} and f₁ = ${f1}.`,
          label: "5-mark · two missing frequencies",
          table: {
            headers: ["Observation", "Frequency"],
            rows: [
              ["10", String(a)],
              ["20", "f₁"],
              ["30", String(c)],
              ["40", "f₂"],
              ["50", String(e)],
            ],
          },
        };
      }
    }
  });
}

export const hardDrill9B: Record<string, ContentItem[]> = {
  "9-triangles": triangles9(0),
  "9-quadrilaterals": quadrilaterals(0),
  "9-circles": circles9(0),
  "9-heron": heron(0),
  "9-surface-volume": surfaceVolume9(0),
  "9-statistics": statistics9(0),
};

