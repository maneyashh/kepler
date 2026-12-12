import type { ContentItem } from "./types";

const MASTER = "Kepler Master · original";

function grand(
  id: string,
  prompt: string,
  answer: string,
  hints: string[],
  solution: string,
  extra: Partial<ContentItem> = {},
): ContentItem {
  return {
    id,
    type: "worked",
    difficulty: 5,
    prompt,
    answer: { display: answer, accepted: [answer] },
    hints,
    solution,
    marks: 8,
    source: MASTER,
    label: "8-mark · grand problem",
    ...extra,
  };
}

/**
 * The Master Paper is deliberately beyond the board blueprint. It is a
 * 10-problem, 80-mark, three-hour paper built from non-routine problems that
 * reward genuine reasoning rather than formula recall. Full worked solutions
 * are included, so it remains a study paper rather than a trick.
 */
export const masterPaperItems: ContentItem[] = [
  grand(
    "master-1",
    "Prove that √2 + √3 is irrational.",
    "√2 + √3 is irrational.",
    [
      "Assume the sum is rational and square it.",
      "Use the fact that √6 would then be rational.",
      "Show that √6 is irrational because 6 is not a perfect square.",
    ],
    "Suppose √2 + √3 = q ∈ Q. Squaring gives 5 + 2√6 = q², so √6 = (q² − 5)/2 is rational. But √6 is irrational: if √6 = a/b in lowest terms, then 6b² = a², so 2 and 3 divide a, hence 6 divides a, and then 6 divides b, contradicting coprimality. Therefore √2 + √3 is irrational.",
  ),
  grand(
    "master-2",
    "If α and β are the roots of x² − 5x + 3 = 0, find α⁴ + β⁴ and α⁵ + β⁵ without finding α and β.",
    "α⁴ + β⁴ = 343, α⁵ + β⁵ = 1475",
    [
      "Let Sₙ = αⁿ + βⁿ.",
      "Use Sₙ = 5Sₙ₋₁ − 3Sₙ₋₂.",
      "Compute S₀ = 2, S₁ = 5, then work upward.",
    ],
    "Here α + β = 5 and αβ = 3. Let Sₙ = αⁿ + βⁿ. Since α and β satisfy x² = 5x − 3, we get Sₙ = 5Sₙ₋₁ − 3Sₙ₋₂. Now S₀ = 2, S₁ = 5, S₂ = 5(5) − 3(2) = 19, S₃ = 5(19) − 3(5) = 80, S₄ = 5(80) − 3(19) = 343 and S₅ = 5(343) − 3(80) = 1475. Hence α⁴ + β⁴ = 343 and α⁵ + β⁵ = 1475.",
    { diagram: "parabola" },
  ),
  grand(
    "master-3",
    "A boat covers 30 km upstream and 44 km downstream in 10 hours. It covers 40 km upstream and 55 km downstream in 13 hours. Find the speed of the boat in still water and the speed of the stream.",
    "Boat = 8 km/h, stream = 3 km/h",
    [
      "Let the upstream speed be u and the downstream speed be d.",
      "Form two equations using time = distance/speed.",
      "Solve for u and d, then use b = (d + u)/2 and s = (d − u)/2.",
    ],
    "Let upstream speed = u and downstream speed = d. Then 30/u + 44/d = 10 and 40/u + 55/d = 13. Put X = 1/u and Y = 1/d. Solving 30X + 44Y = 10 and 40X + 55Y = 13 gives X = 1/5 and Y = 1/11. So u = 5 km/h and d = 11 km/h. Hence boat speed = (11 + 5)/2 = 8 km/h and stream speed = (11 − 5)/2 = 3 km/h.",
  ),
  grand(
    "master-4",
    "Find all values of k for which (k + 1)x² + 2(k + 3)x + (k + 8) = 0 has equal roots.",
    "k = 1/3 (with k ≠ −1)",
    [
      "Equal roots means the discriminant is zero.",
      "Compute D = b² − 4ac carefully.",
      "Check that the leading coefficient is not zero.",
    ],
    "For equal roots, D = [2(k + 3)]² − 4(k + 1)(k + 8) = 0. This gives 4[(k + 3)² − (k + 1)(k + 8)] = 0, so 4(k² + 6k + 9 − k² − 9k − 8) = 4(1 − 3k) = 0. Hence k = 1/3. Since k = 1/3 makes the leading coefficient 4/3 ≠ 0, this value is valid.",
  ),
  grand(
    "master-5",
    "The sum of the first 7 terms of an AP is 49 and the sum of the first 17 terms is 289. Find the sum of the first n terms and hence the sum of the first 30 terms.",
    "Sₙ = n², S₃₀ = 900",
    [
      "Use Sₙ = n/2[2a + (n − 1)d].",
      "S₇ = 49 gives a + 3d = 7.",
      "S₁₇ = 289 gives a + 8d = 17.",
    ],
    "S₇ = 7/2(2a + 6d) = 49, so a + 3d = 7. S₁₇ = 17/2(2a + 16d) = 289, so a + 8d = 17. Subtracting gives 5d = 10, so d = 2 and a = 1. Hence Sₙ = n/2[2 + 2(n − 1)] = n². Therefore S₃₀ = 30² = 900.",
  ),
  grand(
    "master-6",
    "In triangle ABC, D lies on BC such that BD : DC = 3 : 2. E lies on AD such that AE : ED = 2 : 1. Find ar(ΔABE) : ar(ΔABC).",
    "2 : 5",
    [
      "Use the fact that triangles with the same altitude have areas proportional to their bases.",
      "First compare ar(ΔABD) with ar(ΔABC).",
      "Then compare ar(ΔABE) with ar(ΔABD).",
    ],
    "Since BD : DC = 3 : 2, ar(ΔABD) = (3/5) ar(ΔABC). Since AE : ED = 2 : 1, ar(ΔABE) = (2/3) ar(ΔABD). Therefore ar(ΔABE) = (2/3)(3/5) ar(ΔABC) = (2/5) ar(ΔABC), so the ratio is 2 : 5.",
    { diagram: "similar-triangles" },
  ),
  grand(
    "master-7",
    "Find the ratio in which the line 3x + 4y = 7 divides the line segment joining A(1, 2) and B(4, 5). State whether the division is internal or external.",
    "4 : 25 externally",
    [
      "Let the point of intersection divide AB in the ratio k : 1.",
      "Write its coordinates using the section formula.",
      "Substitute into the line equation and solve for k.",
    ],
    "Let P divide AB in the ratio k : 1. Then P = ((4k + 1)/(k + 1), (5k + 2)/(k + 1)). Substituting into 3x + 4y = 7 gives 3(4k + 1) + 4(5k + 2) = 7(k + 1), so 12k + 3 + 20k + 8 = 7k + 7, giving 25k = −4 and k = −4/25. The negative ratio means the division is external, and the ratio is 4 : 25 externally.",
    { diagram: "coordinate-plane" },
  ),
  grand(
    "master-8",
    "Prove that (sin θ + cos θ)/(sin θ − cos θ) + (sin θ − cos θ)/(sin θ + cos θ) = 2/(2 sin²θ − 1), where sin θ ≠ ±cos θ.",
    "The identity holds for all θ with sin θ ≠ ±cos θ.",
    [
      "Take the LCM of the two fractions.",
      "Use (a + b)² + (a − b)² = 2(a² + b²).",
      "Use sin²θ + cos²θ = 1 to simplify the denominator.",
    ],
    "LHS = [(sin θ + cos θ)² + (sin θ − cos θ)²]/(sin²θ − cos²θ) = [2(sin²θ + cos²θ)]/(sin²θ − cos²θ) = 2/(sin²θ − cos²θ). Since sin²θ − cos²θ = sin²θ − (1 − sin²θ) = 2 sin²θ − 1, the identity follows.",
  ),
  grand(
    "master-9",
    "PA and PB are tangents from an external point P to a circle of radius 5 cm. If OP = 13 cm, find PA, sin(∠APB), and the area of quadrilateral OAPB.",
    "PA = 12 cm, sin(∠APB) = 120/169, area = 60 cm²",
    [
      "OA is perpendicular to PA, so triangle OAP is right-angled.",
      "Use Pythagoras to find PA.",
      "If ∠APO = θ, then sin(∠APB) = sin 2θ.",
    ],
    "In right triangle OAP, PA = √(13² − 5²) = 12 cm. Let ∠APO = θ. Then sin θ = 5/13 and cos θ = 12/13, so sin(∠APB) = sin 2θ = 2(5/13)(12/13) = 120/169. The quadrilateral OAPB is made of two congruent right triangles, each of area ½ × 5 × 12 = 30 cm², so its area is 60 cm².",
    { diagram: "circle-tangents" },
  ),
  grand(
    "master-10",
    "A bag contains 5 red, 4 blue and 3 green balls. Three balls are drawn at random without replacement. Find the probability of getting exactly two red balls and one blue ball.",
    "2/11",
    [
      "Count the total number of ways to choose 3 balls from 12.",
      "Count the ways to choose 2 red balls from 5 and 1 blue ball from 4.",
      "Divide the favourable count by the total count.",
    ],
    "Total ways = C(12, 3) = 220. Favourable ways = C(5, 2) × C(4, 1) = 10 × 4 = 40. Probability = 40/220 = 2/11.",
  ),
];

export const MASTER_PAPER_ID = "10-kepler-master";
