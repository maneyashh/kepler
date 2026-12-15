import { scienceStudy9 } from "./science-9";
import { scienceStudy10 } from "./science-10";

export type Formula = {
  name: string;
  formula: string;
  note?: string;
};

export type MindBranch = {
  title: string;
  leaves: string[];
};

export type ShortNote = {
  heading: string;
  points: string[];
};

export type StudyDiagram = {
  name: import("./types").ScienceDiagramName;
  caption: string;
  note: string;
};

export type ChapterStudy = {
  overview: string[];
  keyIdeas: string[];
  formulas: Formula[];
  branches: MindBranch[];
  examTips: string[];
  /** Compact revision bullets for the last day before a test. */
  shortNotes?: ShortNote[];
  /** Diagrams a student should be able to draw and label from memory. */
  diagrams?: StudyDiagram[];
};

/**
 * Authored chapter notes, formula sheets and mind-map branches. These are
 * deliberately written as study material, not generated at request time.
 */
const mathsStudyByChapter: Record<string, ChapterStudy> = {
  "9-number-systems": {
    overview: [
      "Number Systems is the grammar of every later chapter. You need to move confidently between fractions, terminating and recurring decimals, surds and powers.",
      "The board loves one-line classification questions, rationalisation and exponent simplification. Most marks are lost by treating every square root as irrational or by breaking the exponent laws.",
    ],
    keyIdeas: [
      "A rational number can be written as p/q with q ≠ 0; its decimal either terminates or recurs.",
      "A surd is an irrational root of a rational number, such as √2 or √7.",
      "Rationalise a denominator by multiplying by the conjugate.",
      "The exponent laws work for integer and fractional powers when the base is positive.",
    ],
    formulas: [
      { name: "Square of a root", formula: "(√a)² = a", note: "For a ≥ 0." },
      { name: "Product of roots", formula: "√a × √b = √(ab)", note: "Split perfect-square factors first." },
      { name: "Exponent product", formula: "aᵐ × aⁿ = aᵐ⁺ⁿ" },
      { name: "Exponent quotient", formula: "aᵐ ÷ aⁿ = aᵐ⁻ⁿ" },
      { name: "Power of a power", formula: "(aᵐ)ⁿ = aᵐⁿ" },
      { name: "Rationalising", formula: "1/(√a + √b) = (√a − √b)/(a − b)" },
    ],
    branches: [
      { title: "Rational numbers", leaves: ["p/q form", "Terminating decimals", "Recurring decimals", "Density on the number line"] },
      { title: "Irrational numbers", leaves: ["Non-terminating, non-recurring", "Surds", "π and √2", "Proof by contradiction"] },
      { title: "Surds", leaves: ["Simplify √50", "Add like surds", "Rationalise denominators", "Conjugates"] },
      { title: "Exponents", leaves: ["Integral powers", "Fractional powers", "Laws of indices", "Negative exponents"] },
    ],
    examTips: [
      "Show the prime factorisation when proving a decimal terminates.",
      "For 2-mark surd questions, rationalise before substituting values.",
    ],
  },
  "9-polynomials": {
    overview: [
      "Polynomials connects algebraic expressions with graphs and factors. The key skills are identifying degree, substituting values, using the remainder theorem and factorising with identities.",
      "Board questions often combine factor theorem with a “find k” condition, so practise substituting and equating to zero.",
    ],
    keyIdeas: [
      "The degree is the highest power of the variable with a non-zero coefficient.",
      "A zero of p(x) is a value a with p(a) = 0.",
      "Remainder theorem: dividing by x − a leaves p(a).",
      "Factor theorem: x − a is a factor exactly when p(a) = 0.",
    ],
    formulas: [
      { name: "Remainder theorem", formula: "p(x) ÷ (x − a) leaves p(a)" },
      { name: "Factor theorem", formula: "p(a) = 0 ⇔ (x − a) is a factor" },
      { name: "Square of a sum", formula: "(a + b)² = a² + 2ab + b²" },
      { name: "Difference of squares", formula: "a² − b² = (a − b)(a + b)" },
      { name: "Sum of cubes", formula: "a³ + b³ = (a + b)(a² − ab + b²)" },
      { name: "Difference of cubes", formula: "a³ − b³ = (a − b)(a² + ab + b²)" },
    ],
    branches: [
      { title: "Basics", leaves: ["Terms and coefficients", "Degree", "Monomial, binomial, trinomial", "Value of a polynomial"] },
      { title: "Zeros", leaves: ["Meaning of a zero", "Number of zeros", "Graphical interpretation", "Verify a zero"] },
      { title: "Remainder theorem", leaves: ["Long division", "Substitution shortcut", "Find the remainder", "Unknown coefficients"] },
      { title: "Factorisation", leaves: ["Common factors", "Split the middle term", "Algebraic identities", "Factor theorem"] },
    ],
    examTips: [
      "Write p(a) clearly before concluding a factor; examiners award the substitution step.",
      "Check factorisation by expanding one line.",
    ],
  },
  "9-coordinate": {
    overview: [
      "Coordinate Geometry turns position into numbers. You need the axes, quadrants, signs and the language of abscissa and ordinate.",
      "Most questions are quick: identify the quadrant, plot points, or find a coordinate on an axis. Accuracy in signs is everything.",
    ],
    keyIdeas: [
      "The horizontal axis is x and the vertical axis is y.",
      "A point is written as (x, y): x is the abscissa and y is the ordinate.",
      "Quadrant signs are (+, +), (−, +), (−, −), (+, −) in order I to IV.",
      "Points on the x-axis have y = 0; points on the y-axis have x = 0.",
    ],
    formulas: [
      { name: "Point notation", formula: "(x, y)" },
      { name: "x-axis condition", formula: "y = 0" },
      { name: "y-axis condition", formula: "x = 0" },
      { name: "Distance from y-axis", formula: "|x|" },
      { name: "Distance from x-axis", formula: "|y|" },
    ],
    branches: [
      { title: "The plane", leaves: ["x-axis", "y-axis", "Origin", "Ordered pairs"] },
      { title: "Quadrants", leaves: ["I (+, +)", "II (−, +)", "III (−, −)", "IV (+, −)"] },
      { title: "Coordinates", leaves: ["Abscissa", "Ordinate", "Points on axes", "Signs"] },
      { title: "Plotting", leaves: ["Scale", "Horizontal move", "Vertical move", "Reading a graph"] },
    ],
    examTips: [
      "Circle the axes and label the quadrant before plotting.",
      "Write coordinates in the order (x, y), never (y, x).",
    ],
  },
  "9-linear-equations": {
    overview: [
      "A linear equation in two variables has infinitely many solutions, which form a straight line. You need to test ordered pairs, draw graphs and translate word problems.",
      "The board often gives a graph or a pair of conditions and asks for the point of intersection or a real-life value.",
    ],
    keyIdeas: [
      "The standard form is ax + by + c = 0.",
      "Every solution is a point on the line.",
      "A line parallel to the y-axis has equation x = a; parallel to the x-axis has y = b.",
      "Word problems become two equations with two unknowns.",
    ],
    formulas: [
      { name: "Standard form", formula: "ax + by + c = 0" },
      { name: "Vertical line", formula: "x = a" },
      { name: "Horizontal line", formula: "y = b" },
      { name: "Check a solution", formula: "Substitute both coordinates" },
      { name: "Elimination", formula: "Make a coefficient equal, then add or subtract" },
    ],
    branches: [
      { title: "Solutions", leaves: ["Ordered pairs", "Infinitely many", "Graph is a line", "Check by substitution"] },
      { title: "Graphs", leaves: ["Table of values", "Intercepts", "Vertical and horizontal lines", "Intersection"] },
      { title: "Word problems", leaves: ["Define variables", "Form two equations", "Solve", "Check context"] },
      { title: "Applications", leaves: ["Ages", "Money", "Geometry", "Speed"] },
    ],
    examTips: [
      "For graph questions, plot at least two clear points and label the line.",
      "Define variables in words before writing equations.",
    ],
  },
  "9-euclid": {
    overview: [
      "Euclid's Geometry is about the starting assumptions of geometry: definitions, axioms and postulates. The chapter is short but vocabulary-heavy.",
      "Board questions are usually MCQ or one-mark: identify an axiom, count postulates, or explain why two lines cannot have two intersection points.",
    ],
    keyIdeas: [
      "Axioms are common notions; postulates are specific geometric assumptions.",
      "Euclid gave five postulates and five axioms.",
      "Two distinct points determine exactly one line.",
      "The whole is greater than its part.",
    ],
    formulas: [
      { name: "Postulate 1", formula: "A straight line can be drawn between any two points" },
      { name: "Postulate 2", formula: "A terminated line can be produced indefinitely" },
      { name: "Postulate 3", formula: "A circle can be drawn with any centre and radius" },
      { name: "Postulate 4", formula: "All right angles are equal" },
      { name: "Postulate 5", formula: "The parallel postulate" },
    ],
    branches: [
      { title: "Definitions", leaves: ["Point", "Line", "Surface", "Boundary"] },
      { title: "Axioms", leaves: ["Equality", "Addition and subtraction", "Coincidence", "Whole and part"] },
      { title: "Postulates", leaves: ["Line", "Extension", "Circle", "Right angles", "Parallels"] },
      { title: "Reasoning", leaves: ["Deduction", "Counterexample", "Unique line", "Equivalent formulations"] },
    ],
    examTips: [
      "Learn the exact wording of the five postulates.",
      "Do not call a postulate an axiom in a one-mark answer.",
    ],
  },
  "9-lines-angles": {
    overview: [
      "Lines and Angles is the angle toolkit for triangles and quadrilaterals. You need linear pairs, vertically opposite angles, parallel-line angles and the triangle angle sum.",
      "Questions rarely ask for a definition; they give a diagram and ask you to justify each step. Name the property you use.",
    ],
    keyIdeas: [
      "A linear pair adds to 180°.",
      "Vertically opposite angles are equal.",
      "Alternate interior angles are equal when lines are parallel; co-interior angles add to 180°.",
      "The exterior angle of a triangle equals the sum of the two interior opposite angles.",
    ],
    formulas: [
      { name: "Linear pair", formula: "∠1 + ∠2 = 180°" },
      { name: "Triangle angle sum", formula: "∠A + ∠B + ∠C = 180°" },
      { name: "Exterior angle", formula: "Exterior = sum of two interior opposite angles" },
      { name: "Parallel lines", formula: "Corresponding angles are equal" },
      { name: "Co-interior", formula: "Co-interior angles sum to 180°" },
    ],
    branches: [
      { title: "Angle pairs", leaves: ["Complementary", "Supplementary", "Linear pair", "Vertically opposite"] },
      { title: "Parallel lines", leaves: ["Corresponding", "Alternate interior", "Co-interior", "Transversal"] },
      { title: "Triangles", leaves: ["Angle sum", "Exterior angle", "Remote interior angles", "Isosceles base angles"] },
      { title: "Proof language", leaves: ["Given", "To prove", "Construction", "Reason"] },
    ],
    examTips: [
      "Write the angle property as the reason for every equality.",
      "Mark equal angles on the diagram before solving.",
    ],
  },
  "9-triangles": {
    overview: [
      "Triangles is the first serious proof chapter. Congruence criteria let you transfer equal sides and angles; isosceles and inequality results then follow.",
      "The board mixes a short proof with a numerical angle or side question, so practise writing the congruence statement in the correct order.",
    ],
    keyIdeas: [
      "Congruence criteria: SSS, SAS, ASA, AAS and RHS.",
      "CPCT: corresponding parts of congruent triangles are equal.",
      "Angles opposite equal sides of a triangle are equal.",
      "The sum of any two sides is greater than the third side.",
    ],
    formulas: [
      { name: "Angle sum", formula: "∠A + ∠B + ∠C = 180°" },
      { name: "Triangle inequality", formula: "a + b > c" },
      { name: "Isosceles", formula: "Equal sides ⇔ equal opposite angles" },
      { name: "Congruence", formula: "SSS, SAS, ASA, AAS, RHS" },
      { name: "CPCT", formula: "Corresponding parts are equal" },
    ],
    branches: [
      { title: "Congruence", leaves: ["SSS", "SAS", "ASA/AAS", "RHS"] },
      { title: "Proofs", leaves: ["Given", "Common side", "Vertical angles", "CPCT"] },
      { title: "Isosceles", leaves: ["Base angles", "Vertex angle", "Bisector", "Symmetry"] },
      { title: "Inequalities", leaves: ["Triangle inequality", "Longest side", "Shortest side", "Existence check"] },
    ],
    examTips: [
      "Write vertices in corresponding order, e.g. △ABC ≅ △DEF.",
      "For RHS, state the right angle and the hypotenuse explicitly.",
    ],
  },
  "9-quadrilaterals": {
    overview: [
      "Quadrilaterals extends triangle reasoning to four-sided figures. Parallelogram properties and the midpoint theorem are the two engines of the chapter.",
      "Proof questions usually ask you to show a quadrilateral is a parallelogram, or to use midpoints to find a length.",
    ],
    keyIdeas: [
      "A parallelogram has both pairs of opposite sides parallel and equal.",
      "Its diagonals bisect each other.",
      "A quadrilateral is a parallelogram if one pair of opposite sides is equal and parallel.",
      "The midpoint theorem: the segment joining midpoints is parallel to the third side and half its length.",
    ],
    formulas: [
      { name: "Parallelogram opposite sides", formula: "AB = CD, AD = BC" },
      { name: "Parallelogram opposite angles", formula: "∠A = ∠C, ∠B = ∠D" },
      { name: "Diagonals", formula: "Diagonals bisect each other" },
      { name: "Midpoint theorem", formula: "DE = ½ BC and DE ∥ BC" },
      { name: "Angle sum", formula: "∠A + ∠B + ∠C + ∠D = 360°" },
    ],
    branches: [
      { title: "Parallelogram", leaves: ["Opposite sides", "Opposite angles", "Diagonals", "Tests"] },
      { title: "Special quadrilaterals", leaves: ["Rectangle", "Rhombus", "Square", "Trapezium"] },
      { title: "Midpoint theorem", leaves: ["Midpoints", "Parallel", "Half length", "Converse"] },
      { title: "Proofs", leaves: ["Diagonal split", "Congruent triangles", "CPCT", "Angle sum"] },
    ],
    examTips: [
      "Draw the diagonal that creates two congruent triangles.",
      "For midpoint questions, write the theorem before substituting lengths.",
    ],
  },
  "9-circles": {
    overview: [
      "Circles is about chords, arcs and angles. Equal chords, perpendicular from the centre, cyclic quadrilaterals and angles in the same segment cover most board questions.",
      "A diagram is not optional: mark the centre, radii and equal chords before writing a proof.",
    ],
    keyIdeas: [
      "The perpendicular from the centre to a chord bisects the chord.",
      "Equal chords are equidistant from the centre and subtend equal angles there.",
      "The angle in a semicircle is 90°.",
      "Opposite angles of a cyclic quadrilateral are supplementary.",
    ],
    formulas: [
      { name: "Chord bisector", formula: "Perpendicular from centre bisects chord" },
      { name: "Semicircle", formula: "Angle in a semicircle = 90°" },
      { name: "Same segment", formula: "Angles in the same segment are equal" },
      { name: "Cyclic quadrilateral", formula: "Opposite angles sum to 180°" },
      { name: "Equal chords", formula: "Equal chords ⇔ equal central angles" },
    ],
    branches: [
      { title: "Chords", leaves: ["Perpendicular bisector", "Equal chords", "Distance from centre", "Congruent arcs"] },
      { title: "Angles", leaves: ["Central angle", "Inscribed angle", "Same segment", "Semicircle"] },
      { title: "Cyclic quadrilaterals", leaves: ["Opposite angles", "Exterior angle", "Tests", "Diagonals"] },
      { title: "Proofs", leaves: ["Radii", "Isosceles triangles", "Congruence", "Angle chase"] },
    ],
    examTips: [
      "Join the centre to the chord endpoints to create isosceles triangles.",
      "For cyclic quadrililateral questions, label the opposite angle pair first.",
    ],
  },
  "9-heron": {
    overview: [
      "Heron's Formula computes the area of any triangle from its three sides, without needing a height. It also unlocks quadrilaterals by splitting them into triangles.",
      "The arithmetic is the trap: compute the semi-perimeter carefully and keep the square root until the final step.",
    ],
    keyIdeas: [
      "Semi-perimeter s = (a + b + c)/2.",
      "Area = √[s(s − a)(s − b)(s − c)].",
      "An equilateral triangle has area (√3/4)a².",
      "Split a quadrilateral along a diagonal and add the two triangle areas.",
    ],
    formulas: [
      { name: "Semi-perimeter", formula: "s = (a + b + c)/2" },
      { name: "Heron's formula", formula: "Area = √[s(s−a)(s−b)(s−c)]" },
      { name: "Equilateral area", formula: "Area = (√3/4)a²" },
      { name: "Rhombus area", formula: "Area = ½ d₁ d₂" },
      { name: "Quadrilateral", formula: "Area = area of △ABD + area of △BCD" },
    ],
    branches: [
      { title: "Triangle area", leaves: ["Semi-perimeter", "Heron's formula", "Equilateral", "Check units"] },
      { title: "Quadrilaterals", leaves: ["Diagonal split", "Two Heron calculations", "Rhombus", "Trapezium"] },
      { title: "Applications", leaves: ["Field area", "Cost of levelling", "Painting", "Fencing"] },
      { title: "Accuracy", leaves: ["Simplify surds", "Use brackets", "Round at the end", "Unit conversion"] },
    ],
    examTips: [
      "Keep the exact surd until the final line; premature rounding loses marks.",
      "For a quadrilateral, state which diagonal you used and why.",
    ],
  },
  "9-surface-volume": {
    overview: [
      "Surface Areas and Volumes is formula-driven, but the marks come from choosing the right surface. Curved, total and volume are different questions.",
      "Draw the solid, label the dimensions and decide whether the top or bottom is included before substituting.",
    ],
    keyIdeas: [
      "Cube: TSA = 6a², volume = a³.",
      "Cuboid: TSA = 2(lb + bh + hl), volume = lbh.",
      "Cylinder: CSA = 2πrh, TSA = 2πr(r + h), volume = πr²h.",
      "Sphere: TSA = 4πr², volume = 4/3πr³.",
    ],
    formulas: [
      { name: "Cube TSA", formula: "6a²" },
      { name: "Cube volume", formula: "a³" },
      { name: "Cuboid TSA", formula: "2(lb + bh + hl)" },
      { name: "Cylinder CSA", formula: "2πrh" },
      { name: "Cylinder volume", formula: "πr²h" },
      { name: "Sphere volume", formula: "4/3πr³" },
    ],
    branches: [
      { title: "Cube and cuboid", leaves: ["TSA", "LSA", "Volume", "Diagonal"] },
      { title: "Cylinder", leaves: ["CSA", "TSA", "Volume", "Hollow pipe"] },
      { title: "Cone and sphere", leaves: ["Slant height", "CSA", "Volume", "Hemisphere"] },
      { title: "Applications", leaves: ["Cost", "Capacity", "Painting", "Melting/recasting"] },
    ],
    examTips: [
      "Write the formula before substituting numbers.",
      "Use π = 22/7 only when the radius is a multiple of 7, unless told otherwise.",
    ],
  },
  "9-statistics": {
    overview: [
      "Statistics is about summarising data honestly. You need range, class marks, and the three averages: mean, median and mode.",
      "Board questions often give a small frequency table; read the frequencies as counts, not values.",
    ],
    keyIdeas: [
      "Range = maximum − minimum.",
      "Class mark = (lower limit + upper limit)/2.",
      "Mean = sum of observations ÷ number of observations.",
      "For an even number of ordered values, median is the average of the two middle values.",
    ],
    formulas: [
      { name: "Range", formula: "Maximum − minimum" },
      { name: "Class mark", formula: "(lower + upper)/2" },
      { name: "Mean", formula: "Σx / n" },
      { name: "Median (odd n)", formula: "Middle value" },
      { name: "Median (even n)", formula: "Average of two middle values" },
      { name: "Mode", formula: "Most frequent value" },
    ],
    branches: [
      { title: "Data", leaves: ["Raw data", "Frequency", "Class intervals", "Range"] },
      { title: "Graphs", leaves: ["Bar graph", "Histogram", "Frequency polygon", "Reading scales"] },
      { title: "Averages", leaves: ["Mean", "Median", "Mode", "Which average?"] },
      { title: "Interpretation", leaves: ["Outliers", "Spread", "Comparison", "Conclusion"] },
    ],
    examTips: [
      "Arrange data before finding the median.",
      "Show the sum and the count in the mean calculation.",
    ],
  },

  "10-real-numbers": {
    overview: [
      "Real Numbers is the proof chapter of Class 10. HCF and LCM by prime factorisation, the Fundamental Theorem of Arithmetic, and irrationality proofs are the core.",
      "The board expects clear reasoning, especially in “prove √2 is irrational” and “show that a number is composite” questions.",
    ],
    keyIdeas: [
      "Every composite number has a unique prime factorisation.",
      "HCF × LCM = product of the two positive integers.",
      "A rational number has a terminating decimal only if its denominator is of the form 2ᵐ5ⁿ.",
      "Irrationality is usually proved by contradiction.",
    ],
    formulas: [
      { name: "HCF × LCM", formula: "HCF(a,b) × LCM(a,b) = a × b" },
      { name: "Factor count", formula: "If n = pᵃqᵇ, factors = (a+1)(b+1)" },
      { name: "Terminating decimal", formula: "Denominator = 2ᵐ5ⁿ" },
      { name: "Euclid's lemma", formula: "p | ab ⇒ p | a or p | b" },
      { name: "Prime factorisation", formula: "n = p₁ᵃ¹ p₂ᵃ² …" },
    ],
    branches: [
      { title: "HCF and LCM", leaves: ["Prime factorisation", "Euclid's algorithm", "Product rule", "Word problems"] },
      { title: "FTA", leaves: ["Unique factorisation", "Factor count", "Composite tests", "Applications"] },
      { title: "Irrationals", leaves: ["√2 proof", "√3 proof", "Contradiction", "Sum/product rules"] },
      { title: "Decimals", leaves: ["Terminating", "Recurring", "2ᵐ5ⁿ test", "Conversions"] },
    ],
    examTips: [
      "In irrationality proofs, state the assumption clearly and use p, q coprime.",
      "For HCF/LCM word problems, decide whether the answer is a grouping or a repetition.",
    ],
  },
  "10-polynomials": {
    overview: [
      "Polynomials links zeros, coefficients and factors. In Class 10 the key results are the sum and product of zeros and the division algorithm.",
      "Questions often give one zero or a relationship between zeros and ask for a coefficient or the polynomial.",
    ],
    keyIdeas: [
      "For ax² + bx + c, sum of zeros = −b/a and product = c/a.",
      "A quadratic polynomial is determined by its zeros up to a constant factor.",
      "Division algorithm: dividend = divisor × quotient + remainder.",
      "The degree of the remainder is less than the degree of the divisor.",
    ],
    formulas: [
      { name: "Sum of zeros", formula: "α + β = −b/a" },
      { name: "Product of zeros", formula: "αβ = c/a" },
      { name: "Quadratic from zeros", formula: "k[x² − (α+β)x + αβ]" },
      { name: "Division algorithm", formula: "p(x) = g(x)q(x) + r(x)" },
      { name: "Cubic relations", formula: "α+β+γ = −b/a, αβγ = −d/a" },
    ],
    branches: [
      { title: "Zeros", leaves: ["Meaning", "Sum", "Product", "Graph"] },
      { title: "Building polynomials", leaves: ["From zeros", "Unknown coefficient", "Scale factor", "Verify"] },
      { title: "Division", leaves: ["Long division", "Quotient", "Remainder", "Degree check"] },
      { title: "Applications", leaves: ["Area models", "Number problems", "Geometry", "Checking"] },
    ],
    examTips: [
      "Write α + β and αβ before substituting into a condition.",
      "Do not forget the arbitrary constant k when forming a polynomial from zeros.",
    ],
  },
  "10-pair-linear": {
    overview: [
      "Pair of Linear Equations is about solving two conditions at once. Graphs show the number of solutions; substitution and elimination find them.",
      "The board loves consistency questions and word problems about ages, fractions, and travel.",
    ],
    keyIdeas: [
      "Intersecting lines: one solution; parallel: no solution; coincident: infinitely many.",
      "For a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0, compare a₁/a₂, b₁/b₂, c₁/c₂.",
      "Elimination is usually faster than substitution when coefficients are close.",
      "Always check the solution in both original equations.",
    ],
    formulas: [
      { name: "Unique solution", formula: "a₁/a₂ ≠ b₁/b₂" },
      { name: "No solution", formula: "a₁/a₂ = b₁/b₂ ≠ c₁/c₂" },
      { name: "Infinite solutions", formula: "a₁/a₂ = b₁/b₂ = c₁/c₂" },
      { name: "Elimination", formula: "Equalise one coefficient, then add/subtract" },
      { name: "Cross-check", formula: "Substitute into both equations" },
    ],
    branches: [
      { title: "Graphs", leaves: ["Intersecting", "Parallel", "Coincident", "Number of solutions"] },
      { title: "Algebra", leaves: ["Substitution", "Elimination", "Cross-multiplication", "Check"] },
      { title: "Consistency", leaves: ["Ratios", "Unique", "No solution", "Infinite"] },
      { title: "Word problems", leaves: ["Ages", "Fractions", "Money", "Speed"] },
    ],
    examTips: [
      "For consistency, write the three ratios explicitly before concluding.",
      "Define variables and units in word problems; examiners award the formulation.",
    ],
  },
  "10-quadratics": {
    overview: [
      "Quadratic Equations is one of the highest-weight chapters. Factorisation, the quadratic formula and the discriminant cover almost every question.",
      "Word problems usually reduce to a quadratic after one substitution; reject negative or impossible roots in context.",
    ],
    keyIdeas: [
      "Standard form: ax² + bx + c = 0, a ≠ 0.",
      "Discriminant D = b² − 4ac decides the nature of roots.",
      "Roots are (−b ± √D)/2a.",
      "Sum = −b/a and product = c/a.",
    ],
    formulas: [
      { name: "Quadratic formula", formula: "x = (−b ± √(b² − 4ac))/2a" },
      { name: "Discriminant", formula: "D = b² − 4ac" },
      { name: "Two distinct real roots", formula: "D > 0" },
      { name: "Equal roots", formula: "D = 0" },
      { name: "No real roots", formula: "D < 0" },
      { name: "Sum and product", formula: "α + β = −b/a, αβ = c/a" },
    ],
    branches: [
      { title: "Solving", leaves: ["Factorisation", "Completing the square", "Formula", "Graph"] },
      { title: "Discriminant", leaves: ["D > 0", "D = 0", "D < 0", "Find k"] },
      { title: "Root relations", leaves: ["Sum", "Product", "Symmetric expressions", "Form equation"] },
      { title: "Word problems", leaves: ["Area", "Numbers", "Speed", "Age"] },
    ],
    examTips: [
      "Write the equation in standard form before identifying a, b, c.",
      "State why a root is rejected in a word problem.",
    ],
  },
  "10-ap": {
    overview: [
      "Arithmetic Progressions is pattern-spotting with formulas. You need the nth term, the sum of n terms and the ability to translate a story into a and d.",
      "Most errors come from using n instead of n − 1, or from misreading “first 20 terms” as “up to term 20”.",
    ],
    keyIdeas: [
      "Common difference d = aₙ − aₙ₋₁.",
      "nth term aₙ = a + (n − 1)d.",
      "Sum Sₙ = n/2[2a + (n − 1)d] = n/2(a + l).",
      "Three terms in AP can be taken as a − d, a, a + d.",
    ],
    formulas: [
      { name: "nth term", formula: "aₙ = a + (n − 1)d" },
      { name: "Sum", formula: "Sₙ = n/2[2a + (n − 1)d]" },
      { name: "Sum with last term", formula: "Sₙ = n/2(a + l)" },
      { name: "Common difference", formula: "d = a₂ − a₁" },
      { name: "Three-term trick", formula: "a − d, a, a + d" },
    ],
    branches: [
      { title: "Terms", leaves: ["First term", "Common difference", "nth term", "Which term?"] },
      { title: "Sums", leaves: ["First n terms", "Last term form", "Given sum", "Number of terms"] },
      { title: "Applications", leaves: ["Savings", "Seats", "Stacks", "Multiples"] },
      { title: "Checks", leaves: ["n is a positive integer", "Units", "Reject impossible n", "Verify a term"] },
    ],
    examTips: [
      "Write a and d first; most solutions become one substitution.",
      "If n comes out fractional, the term does not exist.",
    ],
  },
  "10-triangles": {
    overview: [
      "Triangles in Class 10 is similarity and Pythagoras. The basic proportionality theorem, area ratios and the Pythagorean theorem are the big three.",
      "Proofs need a diagram and a clear correspondence between vertices.",
    ],
    keyIdeas: [
      "Similar triangles have equal corresponding angles and proportional sides.",
      "BPT: a line parallel to one side divides the other two sides proportionally.",
      "The ratio of areas of similar triangles is the square of the ratio of corresponding sides.",
      "Pythagoras: in a right triangle, hypotenuse² = sum of squares of the other two sides.",
    ],
    formulas: [
      { name: "Similarity", formula: "AB/DE = BC/EF = CA/FD" },
      { name: "Area ratio", formula: "Area₁/Area₂ = (side₁/side₂)²" },
      { name: "BPT", formula: "AD/DB = AE/EC when DE ∥ BC" },
      { name: "Pythagoras", formula: "AC² = AB² + BC²" },
      { name: "Converse", formula: "If AC² = AB² + BC², ∠B = 90°" },
    ],
    branches: [
      { title: "Similarity", leaves: ["AA", "SSS", "SAS", "Correspondence"] },
      { title: "BPT", leaves: ["Parallel line", "Ratio", "Converse", "Midpoint"] },
      { title: "Areas", leaves: ["Square of side ratio", "Medians", "Altitudes", "Proof"] },
      { title: "Pythagoras", leaves: ["Right triangle", "Converse", "Triplets", "Applications"] },
    ],
    examTips: [
      "Name the triangles in corresponding order before writing ratios.",
      "For area-ratio questions, square the side ratio; do not square the areas.",
    ],
  },
  "10-coordinate": {
    overview: [
      "Coordinate Geometry gives exact answers about distance and division. The distance formula, section formula and midpoint formula cover the chapter.",
      "Keep surds exact and check whether the question asks for a length, a coordinate or a ratio.",
    ],
    keyIdeas: [
      "Distance between two points comes from Pythagoras.",
      "The midpoint is the average of the coordinates.",
      "The section formula weights the endpoints by the ratio.",
      "A point on the x-axis has y = 0; on the y-axis, x = 0.",
    ],
    formulas: [
      { name: "Distance", formula: "√[(x₂−x₁)² + (y₂−y₁)²]" },
      { name: "Midpoint", formula: "((x₁+x₂)/2, (y₁+y₂)/2)" },
      { name: "Section formula", formula: "((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n))" },
      { name: "Distance from origin", formula: "√(x² + y²)" },
      { name: "Collinearity", formula: "Area of triangle = 0" },
    ],
    branches: [
      { title: "Distance", leaves: ["Formula", "Origin", "Surd answers", "Collinearity"] },
      { title: "Midpoint", leaves: ["Average", "Find endpoint", "Diagonals", "Symmetry"] },
      { title: "Section", leaves: ["Ratio", "Internal division", "Unknown ratio", "Centroid"] },
      { title: "Geometry", leaves: ["Triangle types", "Parallelogram", "Circle", "Proofs"] },
    ],
    examTips: [
      "Write the formula before substituting; it carries method marks.",
      "If a ratio is asked, let it be k : 1 and solve.",
    ],
  },
  "10-trigonometry": {
    overview: [
      "Introduction to Trigonometry builds ratios from a right triangle and then identities from those ratios. Standard angles (30°, 45°, 60°) must be instant.",
      "The board mixes evaluation, identity proof and “find the value” questions. Show every identity substitution.",
    ],
    keyIdeas: [
      "sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent.",
      "Reciprocals: cosec, sec, cot.",
      "sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.",
      "Standard-angle values come from the 30-60-90 and 45-45-90 triangles.",
    ],
    formulas: [
      { name: "Pythagorean identity", formula: "sin²θ + cos²θ = 1" },
      { name: "Secant identity", formula: "1 + tan²θ = sec²θ" },
      { name: "Cosecant identity", formula: "1 + cot²θ = cosec²θ" },
      { name: "Tangent ratio", formula: "tan θ = sin θ / cos θ" },
      { name: "Standard values", formula: "sin 30° = 1/2, cos 30° = √3/2, tan 45° = 1" },
    ],
    branches: [
      { title: "Ratios", leaves: ["sin", "cos", "tan", "Reciprocals"] },
      { title: "Standard angles", leaves: ["0°", "30°", "45°", "60°", "90°"] },
      { title: "Identities", leaves: ["Pythagorean", "Secant", "Cosecant", "Simplification"] },
      { title: "Right triangles", leaves: ["Opposite", "Adjacent", "Hypotenuse", "Find a side"] },
    ],
    examTips: [
      "Learn the table by deriving it from the two special triangles.",
      "When proving an identity, start from the more complicated side.",
    ],
  },
  "10-app-trig": {
    overview: [
      "Applications of Trigonometry turns heights and distances into right-triangle problems. The angle of elevation is measured up from the horizontal; depression is measured down.",
      "Draw a clean diagram, mark the right angle and label the known side before choosing sin, cos or tan.",
    ],
    keyIdeas: [
      "Angle of elevation: horizontal up to the object.",
      "Angle of depression: horizontal down to the object.",
      "The angle of elevation from A to B equals the angle of depression from B to A.",
      "Use tan when the opposite and adjacent sides are involved.",
    ],
    formulas: [
      { name: "tan θ", formula: "opposite / adjacent" },
      { name: "sin θ", formula: "opposite / hypotenuse" },
      { name: "cos θ", formula: "adjacent / hypotenuse" },
      { name: "45° triangle", formula: "height = horizontal distance" },
      { name: "30°/60° triangle", formula: "sides in ratio 1 : √3 : 2" },
    ],
    branches: [
      { title: "Angles", leaves: ["Elevation", "Depression", "Horizontal", "Line of sight"] },
      { title: "Diagrams", leaves: ["Tower", "Ladder", "Observer", "Two positions"] },
      { title: "Ratios", leaves: ["tan for heights", "sin for ladders", "cos for distances", "Special angles"] },
      { title: "Word problems", leaves: ["Height", "Distance", "Shadow", "Moving object"] },
    ],
    examTips: [
      "Mark the observer's eye height separately from the object height.",
      "For two-position problems, draw both triangles and label the shared height.",
    ],
  },
  "10-circles": {
    overview: [
      "Circles in Class 10 is about tangents. A tangent touches at one point and is perpendicular to the radius there; two tangents from an external point are equal.",
      "Proof questions often use the right angles at the points of contact and congruent triangles.",
    ],
    keyIdeas: [
      "A tangent is perpendicular to the radius at the point of contact.",
      "Two tangents from an external point are equal in length.",
      "The angle between two tangents is supplementary to the angle between the radii.",
      "A tangent never crosses the circle.",
    ],
    formulas: [
      { name: "Tangent length", formula: "√(d² − r²)" },
      { name: "Two tangents", formula: "PA = PB" },
      { name: "Angle between radii", formula: "180° − angle between tangents" },
      { name: "Right angle", formula: "OA ⟂ PA" },
      { name: "Perimeter", formula: "Sum of tangent segments" },
    ],
    branches: [
      { title: "Tangent", leaves: ["Definition", "Perpendicular radius", "Point of contact", "Length"] },
      { title: "Two tangents", leaves: ["Equal lengths", "Congruent triangles", "Angle bisector", "Quadrilateral"] },
      { title: "Proofs", leaves: ["Right angles", "CPCT", "Pythagoras", "Angle chase"] },
      { title: "Applications", leaves: ["Circles touching", "Tangents from a point", "Perimeter", "Radius"] },
    ],
    examTips: [
      "Draw the radii to the points of contact; the right angles unlock the proof.",
      "For tangent length, use the right triangle with the radius and the line from the centre.",
    ],
  },
  "10-area-circles": {
    overview: [
      "Areas Related to Circles is about fractions of a circle. A sector is a slice; a segment is a slice minus a triangle.",
      "Use π = 22/7 when the radius is a multiple of 7, and keep units squared for area.",
    ],
    keyIdeas: [
      "A sector of angle θ is θ/360 of the whole circle.",
      "Arc length is the same fraction of the circumference.",
      "Area of a segment = area of sector − area of triangle.",
      "A quadrant is a sector of 90°.",
    ],
    formulas: [
      { name: "Sector area", formula: "(θ/360)πr²" },
      { name: "Arc length", formula: "(θ/360)2πr" },
      { name: "Segment area", formula: "sector area − triangle area" },
      { name: "Quadrant area", formula: "¼πr²" },
      { name: "Semicircle perimeter", formula: "πr + 2r" },
    ],
    branches: [
      { title: "Sector", leaves: ["Angle", "Area", "Arc length", "Perimeter"] },
      { title: "Segment", leaves: ["Minor", "Major", "Triangle subtraction", "Angle at centre"] },
      { title: "Combinations", leaves: ["Quadrant", "Semicircle", "Ring", "Shaded region"] },
      { title: "Units", leaves: ["cm²", "m²", "Perimeter vs area", "π choice"] },
    ],
    examTips: [
      "For shaded regions, subtract the unshaded part from the whole.",
      "Write the fraction θ/360 before substituting; it prevents arithmetic slips.",
    ],
  },
  "10-surface-volume": {
    overview: [
      "Surface Areas and Volumes asks you to combine solids. Recasting conserves volume; painting or plating uses surface area.",
      "Draw the combined solid and decide which faces are exposed before adding or subtracting areas.",
    ],
    keyIdeas: [
      "Volume is conserved when a solid is melted and recast.",
      "For a combination, add volumes; subtract only for a hollowed part.",
      "CSA counts only curved surfaces; TSA includes flat faces.",
      "Keep π symbolic until the final simplification when possible.",
    ],
    formulas: [
      { name: "Sphere volume", formula: "4/3πr³" },
      { name: "Hemisphere volume", formula: "2/3πr³" },
      { name: "Cone volume", formula: "1/3πr²h" },
      { name: "Cylinder volume", formula: "πr²h" },
      { name: "Sphere surface", formula: "4πr²" },
      { name: "Cone CSA", formula: "πrl" },
    ],
    branches: [
      { title: "Solids", leaves: ["Cube", "Cylinder", "Cone", "Sphere"] },
      { title: "Combinations", leaves: ["Cone + cylinder", "Hemisphere + cylinder", "Add volumes", "Exposed surfaces"] },
      { title: "Recasting", leaves: ["Volume conserved", "Find height", "Find radius", "Number of solids"] },
      { title: "Applications", leaves: ["Capacity", "Cost", "Paint", "Water flow"] },
    ],
    examTips: [
      "For recasting, equate volumes immediately and cancel π.",
      "For combined solids, mark which surfaces are hidden before adding areas.",
    ],
  },
  "10-statistics": {
    overview: [
      "Statistics in Class 10 moves to grouped data. You need the mean, median and mode of a frequency distribution and the meaning of the modal class.",
      "The formulas are straightforward but table discipline matters: write class marks and cumulative frequencies clearly.",
    ],
    keyIdeas: [
      "Mean of grouped data uses class marks: x̄ = Σfx / Σf.",
      "Median class is the class containing the (n/2)th observation.",
      "Modal class has the highest frequency.",
      "Cumulative frequency helps locate the median class.",
    ],
    formulas: [
      { name: "Grouped mean", formula: "x̄ = Σfx / Σf" },
      { name: "Median", formula: "l + [(n/2 − cf)/f] × h" },
      { name: "Mode", formula: "l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h" },
      { name: "Class mark", formula: "(lower + upper)/2" },
      { name: "Cumulative frequency", formula: "Running total of frequencies" },
    ],
    branches: [
      { title: "Mean", leaves: ["Direct method", "Class marks", "Σfx", "Assumed mean"] },
      { title: "Median", leaves: ["Cumulative frequency", "Median class", "Formula", "Even/odd n"] },
      { title: "Mode", leaves: ["Modal class", "Formula", "Frequency difference", "Interpretation"] },
      { title: "Tables", leaves: ["Class limits", "Class size", "Frequency", "Check totals"] },
    ],
    examTips: [
      "Make a table with class, frequency, class mark and fx before calculating.",
      "Do not confuse the modal class with the mode value.",
    ],
  },
  "10-probability": {
    overview: [
      "Probability measures how likely an event is on a scale from 0 to 1. Class 10 questions use coins, dice, cards and bags.",
      "The complement is often the fastest route: P(not E) = 1 − P(E).",
    ],
    keyIdeas: [
      "P(E) = favourable outcomes / total equally likely outcomes.",
      "0 ≤ P(E) ≤ 1.",
      "P(sure event) = 1 and P(impossible event) = 0.",
      "P(E) + P(not E) = 1.",
    ],
    formulas: [
      { name: "Classical probability", formula: "P(E) = favourable / total" },
      { name: "Complement", formula: "P(not E) = 1 − P(E)" },
      { name: "Sure event", formula: "P = 1" },
      { name: "Impossible event", formula: "P = 0" },
      { name: "Cards", formula: "52 cards: 4 suits × 13" },
    ],
    branches: [
      { title: "Basics", leaves: ["Sample space", "Equally likely", "Favourable outcomes", "Range"] },
      { title: "Coins and dice", leaves: ["One coin", "Two coins", "One die", "Two dice"] },
      { title: "Cards", leaves: ["Suits", "Face cards", "Aces", "Red/black"] },
      { title: "Complement", leaves: ["At least one", "Not E", "1 − P(E)", "Shortcut"] },
    ],
    examTips: [
      "List the sample space for two coins or two dice; do not guess.",
      "For “at least one”, use the complement unless the list is tiny.",
    ],
  },
};

/**
 * One lookup for every subject. Science notes are authored in the same shape
 * as maths notes, so the notes and mind-map pages do not need a special case.
 */
export const studyByChapter: Record<string, ChapterStudy> = {
  ...mathsStudyByChapter,
  ...scienceStudy9,
  ...scienceStudy10,
};
