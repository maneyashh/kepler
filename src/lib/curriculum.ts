import type { Concept } from "./types";

export const CONCEPTS: Concept[] = [
  {
    id: "fraction-meaning",
    name: "What a fraction is",
    subject: "Math",
    cluster: "Fractions",
    description:
      "A fraction is a relationship between a part and a whole — not two separate whole numbers stacked on top of each other.",
    bigIdea:
      "The denominator tells you how many equal pieces the whole is cut into. The numerator tells you how many of those pieces you have.",
    prerequisites: [],
    difficulty: 2,
    position: { x: 29, y: 36 },
    size: 1.3,
  },
  {
    id: "equivalent-fractions",
    name: "Equivalent fractions",
    subject: "Math",
    cluster: "Fractions",
    description:
      "Different fractions can name the same amount. Multiplying or dividing the top and bottom by the same number keeps the value.",
    bigIdea:
      "1/2, 2/4, and 4/8 are different descriptions of the same point on the number line.",
    prerequisites: ["fraction-meaning"],
    difficulty: 2,
    position: { x: 41, y: 27 },
    size: 1.15,
  },
  {
    id: "comparing-fractions",
    name: "Comparing fractions",
    subject: "Math",
    cluster: "Fractions",
    description:
      "Comparing fractions means reasoning about size, not about which denominator is numerically larger.",
    bigIdea:
      "More cuts means smaller pieces. When the numerators are the same, the fraction with the larger denominator is actually smaller.",
    prerequisites: ["fraction-meaning", "equivalent-fractions"],
    difficulty: 3,
    position: { x: 21, y: 29 },
    size: 1.1,
  },
  {
    id: "adding-fractions",
    name: "Adding fractions",
    subject: "Math",
    cluster: "Fractions",
    description:
      "Fractions can only be added when the pieces are the same size. Finding a common denominator makes the pieces comparable.",
    bigIdea:
      "You cannot add thirds and halves directly. Rename them as sixths, then add the number of equal pieces.",
    prerequisites: ["equivalent-fractions"],
    difficulty: 3,
    position: { x: 43, y: 42 },
    size: 1.05,
  },
  {
    id: "fraction-decimal",
    name: "Fractions and decimals",
    subject: "Math",
    cluster: "Fractions",
    description:
      "Fractions and decimals are two languages for the same value. Converting between them reveals size quickly.",
    bigIdea:
      "1/4 = 0.25 = 25%. The same amount can be written in several forms.",
    prerequisites: ["fraction-meaning"],
    difficulty: 2,
    position: { x: 53, y: 32 },
    size: 0.95,
  },
  {
    id: "decimal-percent",
    name: "Decimals and percent",
    subject: "Math",
    cluster: "Fractions",
    description:
      "Percent means 'per hundred'. A percent is a fraction with a denominator of 100 and a decimal with two places.",
    bigIdea: "25% = 25/100 = 0.25. Percent is a scale, not a separate kind of number.",
    prerequisites: ["fraction-decimal"],
    difficulty: 2,
    position: { x: 63, y: 24 },
    size: 0.9,
  },
  {
    id: "ratio-reasoning",
    name: "Ratio reasoning",
    subject: "Math",
    cluster: "Fractions",
    description:
      "A ratio compares two quantities multiplicatively. It is not the same as a fraction of a whole.",
    bigIdea:
      "A ratio of 2:3 describes a relationship. Scaling both parts keeps the relationship, even when the totals change.",
    prerequisites: ["comparing-fractions"],
    difficulty: 3,
    position: { x: 16, y: 54 },
    size: 0.95,
  },
  {
    id: "linear-relationships",
    name: "Linear relationships",
    subject: "Math",
    cluster: "Fractions",
    description:
      "A constant rate of change creates a straight line. Slope is the ratio of vertical change to horizontal change.",
    bigIdea:
      "Every linear relationship has a constant rate. The graph is a picture of that rate.",
    prerequisites: ["ratio-reasoning"],
    difficulty: 4,
    position: { x: 27, y: 62 },
    size: 0.8,
  },
  {
    id: "photosynthesis",
    name: "Photosynthesis",
    subject: "Science",
    cluster: "Living Systems",
    description:
      "Plants use light energy to turn carbon dioxide and water into glucose and oxygen. They make their own food.",
    bigIdea:
      "A plant is not eating soil. It is a solar-powered factory: light + CO2 + water → glucose + oxygen.",
    prerequisites: [],
    difficulty: 2,
    position: { x: 69, y: 28 },
    size: 1.3,
  },
  {
    id: "cellular-respiration",
    name: "Cellular respiration",
    subject: "Science",
    cluster: "Living Systems",
    description:
      "Cells release energy from glucose by combining it with oxygen, producing carbon dioxide and water.",
    bigIdea:
      "Photosynthesis stores energy; cellular respiration releases it. They are complementary, not the same process.",
    prerequisites: ["photosynthesis"],
    difficulty: 3,
    position: { x: 79, y: 38 },
    size: 1.05,
  },
  {
    id: "carbon-cycle",
    name: "The carbon cycle",
    subject: "Science",
    cluster: "Living Systems",
    description:
      "Carbon moves between the atmosphere, living things, soil, and water through photosynthesis, respiration, and decomposition.",
    bigIdea:
      "Carbon is not created or destroyed. It changes location and form, cycling through living and nonliving systems.",
    prerequisites: ["photosynthesis", "cellular-respiration"],
    difficulty: 3,
    position: { x: 66, y: 42 },
    size: 1.0,
  },
  {
    id: "ecosystem-energy",
    name: "Energy in ecosystems",
    subject: "Science",
    cluster: "Living Systems",
    description:
      "Energy enters ecosystems as sunlight and moves through food webs, with most energy lost as heat at each step.",
    bigIdea:
      "Food chains are energy pathways. Only a small fraction of energy reaches each higher level.",
    prerequisites: ["carbon-cycle"],
    difficulty: 4,
    position: { x: 82, y: 24 },
    size: 0.95,
  },
  {
    id: "genetics",
    name: "Genes and inheritance",
    subject: "Science",
    cluster: "Living Systems",
    description:
      "Genes are instructions passed from parents. Different versions of a gene can produce different traits.",
    bigIdea:
      "Inheritance is not a blend. Organisms receive discrete instructions from each parent.",
    prerequisites: ["cellular-respiration"],
    difficulty: 4,
    position: { x: 86, y: 48 },
    size: 0.8,
  },
  {
    id: "inference",
    name: "Inference",
    subject: "Reading",
    cluster: "Reading",
    description:
      "An inference is a conclusion built from evidence plus background knowledge. It is not a random guess.",
    bigIdea:
      "Strong readers do not just find evidence; they explain what the evidence implies.",
    prerequisites: [],
    difficulty: 2,
    position: { x: 48, y: 70 },
    size: 1.2,
  },
  {
    id: "evidence",
    name: "Using evidence",
    subject: "Reading",
    cluster: "Reading",
    description:
      "Evidence is a detail from the text that supports a claim. The best evidence is relevant, precise, and sufficient.",
    bigIdea:
      "A claim without evidence is an opinion. Evidence without explanation is just a quotation.",
    prerequisites: ["inference"],
    difficulty: 2,
    position: { x: 58, y: 77 },
    size: 1.05,
  },
  {
    id: "thesis",
    name: "Building a thesis",
    subject: "Reading",
    cluster: "Reading",
    description:
      "A thesis is a debatable claim that can be supported by evidence. It organizes an entire piece of writing.",
    bigIdea:
      "A thesis is not a topic. It is a specific, arguable idea that the rest of the writing must earn.",
    prerequisites: ["evidence"],
    difficulty: 3,
    position: { x: 43, y: 82 },
    size: 1.0,
  },
  {
    id: "author-purpose",
    name: "Author's purpose",
    subject: "Reading",
    cluster: "Reading",
    description:
      "Authors make choices to inform, persuade, entertain, or reflect. Purpose shapes tone, structure, and evidence.",
    bigIdea:
      "Reading closely means asking why the author made this choice, for this audience, right now.",
    prerequisites: ["inference"],
    difficulty: 3,
    position: { x: 63, y: 65 },
    size: 0.95,
  },
  {
    id: "rhetoric",
    name: "Rhetorical choices",
    subject: "Reading",
    cluster: "Reading",
    description:
      "Writers use repetition, contrast, imagery, and appeals to move an audience. These choices can be analyzed, not just felt.",
    bigIdea:
      "Rhetoric is design. Every choice is doing a job for a particular audience and purpose.",
    prerequisites: ["thesis", "author-purpose"],
    difficulty: 4,
    position: { x: 72, y: 84 },
    size: 0.8,
  },
];

export const CONCEPT_BY_ID = Object.fromEntries(
  CONCEPTS.map((concept) => [concept.id, concept]),
) as Record<string, Concept>;

export const SUBJECTS = ["Math", "Science", "Reading"] as const;

export function getConcept(id: string): Concept {
  return CONCEPT_BY_ID[id] ?? CONCEPTS[0];
}

export function conceptsBySubject(subject: string) {
  return CONCEPTS.filter((concept) => concept.subject === subject);
}
