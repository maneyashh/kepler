import type { ContentItem, Grade, ScienceDiagramName } from "./types";

export type ScienceCaseStudy = {
  item: ContentItem;
  chapterTitle: string;
  chapterId: string;
};

function caseStudy(input: {
  id: string;
  grade: Grade;
  chapterId: string;
  chapterTitle: string;
  prompt: string;
  answer: string;
  solution: string;
  hints: string[];
  diagram?: ScienceDiagramName;
}): ScienceCaseStudy {
  return {
    chapterId: input.chapterId,
    chapterTitle: input.chapterTitle,
    item: {
      id: input.id,
      type: "worked",
      difficulty: 4,
      prompt: input.prompt,
      answer: { display: input.answer, accepted: [input.answer] },
      hints: input.hints,
      solution: input.solution,
      marks: 4,
      source: "Kepler case study · original",
      label: "4-mark · case-based",
      scienceDiagram: input.diagram,
    },
  };
}

/**
 * Section E needs a long stem that a student has to read and unpack, not a
 * one-line recall question. These are written as four-part case studies and
 * deliberately mix a data/comprehension step with a calculation or explanation.
 */
export const scienceCaseStudiesByGrade: Record<Grade, ScienceCaseStudy[]> = {
  9: [
    caseStudy({
      id: "9-sci-case-motion",
      grade: 9,
      chapterId: "9-motion",
      chapterTitle: "Motion",
      prompt:
        "A delivery van starts from rest at a depot and accelerates uniformly at 2 m/s² for 5 s. It then travels at the speed it has reached for the next 10 s. Finally, the driver brakes uniformly and stops in 4 s. (a) Find the maximum speed of the van. (b) Find the distance covered during acceleration. (c) Find the distance covered at constant speed. (d) Find the retardation during braking. Show the equation used at each step.",
      answer: "(a) 10 m/s (b) 25 m (c) 100 m (d) 2.5 m/s²",
      solution:
        "(a) v = u + at = 0 + 2 × 5 = 10 m/s. (b) s = ut + ½at² = 0 + ½ × 2 × 25 = 25 m. (c) Constant speed 10 m/s for 10 s gives s = 10 × 10 = 100 m. (d) Taking the braking phase, 0 = 10 + a × 4, so a = −2.5 m/s². The retardation is 2.5 m/s².",
      hints: [
        "Use v = u + at for the acceleration phase, then the same speed for the constant-speed phase.",
        "For braking, the final velocity is zero and the initial velocity is the maximum speed.",
      ],
    }),
    caseStudy({
      id: "9-sci-case-matter",
      grade: 9,
      chapterId: "9-matter-surroundings",
      chapterTitle: "Matter in Our Surroundings",
      prompt:
        "A student heats 100 g of ice at −10 °C in a beaker and records the temperature every 30 s. The temperature rises to 0 °C, stays at 0 °C for some time, rises again to 100 °C, and then stays at 100 °C while steam forms. (a) Explain why the temperature does not change at 0 °C. (b) Name the process taking place at 100 °C. (c) Why does the steam at 100 °C cause a more severe burn than water at 100 °C? (d) State one change the student would observe in the particle arrangement as the ice becomes water.",
      answer:
        "(a) Latent heat of fusion breaks the ice lattice. (b) Boiling/vaporisation. (c) Steam releases latent heat of vaporisation on condensing. (d) Particles move from fixed positions to sliding past one another.",
      solution:
        "At 0 °C the supplied energy is used as latent heat of fusion to overcome the forces holding the ice lattice, so it does not raise kinetic energy. At 100 °C the water boils, absorbing latent heat of vaporisation. Steam at 100 °C condenses on skin and releases this latent heat, so it transfers much more energy than water at the same temperature. In the liquid, particles are still close but can slide past one another instead of vibrating about fixed positions.",
      hints: [
        "A temperature plateau means the energy is changing the arrangement, not the average kinetic energy.",
        "Think about what happens when 100 °C steam touches cooler skin.",
      ],
    }),
    caseStudy({
      id: "9-sci-case-separation",
      grade: 9,
      chapterId: "9-matter-pure",
      chapterTitle: "Is Matter Around Us Pure?",
      prompt:
        "A sample of muddy water contains sand, dissolved salt and some cooking oil. A student wants to recover clean water and dry salt. (a) Which technique should be used first to remove the sand? (b) Why can the salt not be removed by the same technique? (c) How can the oil be separated after the sand is removed? (d) Describe how the student can finally recover solid salt from the remaining water.",
      answer:
        "(a) Filtration. (b) Salt is dissolved and passes through the filter. (c) Separating funnel/decantation. (d) Evaporation or crystallisation.",
      solution:
        "Filtration traps the insoluble sand as residue while salt water passes through as filtrate. Dissolved salt particles are too small to be caught by filter paper. After filtration, oil and water are immiscible and form layers, so a separating funnel can drain the lower water layer. Evaporating the water (or crystallising) leaves the dissolved salt behind as solid.",
      hints: [
        "Separate insoluble material before trying to separate dissolved material.",
        "Oil and water do not mix; they form layers.",
      ],
    }),
  ],
  10: [
    caseStudy({
      id: "10-sci-case-electricity",
      grade: 10,
      chapterId: "10-electricity",
      chapterTitle: "Electricity",
      prompt:
        "A household has a 1500 W electric iron, a 100 W bulb and a 750 W heater connected to a 220 V supply. The iron is used for 30 minutes, the bulb for 5 hours and the heater for 2 hours in one day. (a) Calculate the current drawn by the iron when it is on. (b) Find the total energy consumed by the three appliances in one day, in kWh. (c) If electricity costs ₹6 per kWh, find the daily cost. (d) State one reason why the iron and heater use thicker connecting wires than the bulb.",
      answer: "(a) 6.82 A (b) 2.75 kWh (c) ₹16.50 (d) They carry larger currents.",
      solution:
        "(a) I = P/V = 1500/220 = 6.82 A. (b) Iron: 1.5 kW × 0.5 h = 0.75 kWh; bulb: 0.1 × 5 = 0.5 kWh; heater: 0.75 × 2 = 1.5 kWh. Total = 2.75 kWh. (c) Cost = 2.75 × 6 = ₹16.50. (d) A larger current needs a thicker wire to keep resistance and heating low.",
      hints: [
        "Convert watts to kilowatts and minutes to hours before finding kWh.",
        "Use I = P/V for the current.",
      ],
    }),
    caseStudy({
      id: "10-sci-case-light",
      grade: 10,
      chapterId: "10-light",
      chapterTitle: "Light – Reflection and Refraction",
      prompt:
        "A concave mirror has a focal length of 15 cm. A candle 4 cm tall is placed 30 cm in front of it. (a) Calculate the image distance. (b) Find the magnification. (c) State whether the image is real or virtual and inverted or erect. (d) Where should the candle be placed to obtain an image of the same size as the object?",
      answer: "(a) −30 cm (b) −1 (c) Real, inverted, same size (d) At the centre of curvature, 30 cm from the mirror.",
      solution:
        "Using 1/v + 1/u = 1/f with u = −30 cm and f = −15 cm: 1/v = 1/−15 + 1/30 = −1/30, so v = −30 cm. Magnification m = −v/u = −(−30)/(−30) = −1. The negative image distance means a real image on the same side; negative magnification means inverted. A same-size real image is formed when the object is at C, 30 cm from the mirror.",
      hints: [
        "Use the sign convention: distances measured against the incident light are negative.",
        "A magnification of −1 means same size and inverted.",
      ],
      diagram: "ray-mirror",
    }),
    caseStudy({
      id: "10-sci-case-acids",
      grade: 10,
      chapterId: "10-acids-bases",
      chapterTitle: "Acids, Bases and Salts",
      prompt:
        "A student tests four solutions with pH paper and universal indicator. Solution A has pH 2, solution B has pH 7, solution C has pH 11 and solution D has pH 5. (a) Which solution is acidic but weakest? (b) Which solution could be sodium hydroxide? (c) What happens to the pH of solution A when it is diluted with water? (d) Write a balanced equation for the reaction between solution C and hydrochloric acid, taking solution C to be NaOH.",
      answer: "(a) D (pH 5) (b) C (c) It rises towards 7 (d) NaOH + HCl → NaCl + H₂O",
      solution:
        "Acidity increases as pH falls below 7, so A (pH 2) is strong and D (pH 5) is the weakest acid among the acidic samples. B is neutral (pH 7). C is basic, so it could be NaOH. Diluting an acid reduces the concentration of H⁺ ions and raises its pH towards 7, but it does not become basic. NaOH + HCl → NaCl + H₂O is a neutralisation reaction producing salt and water.",
      hints: [
        "pH below 7 is acidic, 7 is neutral and above 7 is basic.",
        "Diluting an acid moves its pH towards 7, never past it.",
      ],
      diagram: "ph-scale",
    }),
    caseStudy({
      id: "10-sci-case-carbon",
      grade: 10,
      chapterId: "10-carbon-compounds",
      chapterTitle: "Carbon and its Compounds",
      prompt:
        "Ethanol and ethanoic acid are both colourless liquids that mix with water. A student has unlabelled samples of the two. (a) Name one simple test that distinguishes them. (b) Write the equation for the reaction of ethanoic acid with sodium hydrogen carbonate. (c) What is observed in the test? (d) Why does ethanoic acid give an acidic solution while ethanol does not?",
      answer:
        "(a) Add sodium hydrogen carbonate. (b) CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂ (c) Brisk effervescence of CO₂. (d) Ethanoic acid releases H⁺ ions; ethanol does not.",
      solution:
        "Sodium hydrogen carbonate reacts with an acid to release carbon dioxide, so brisk effervescence identifies ethanoic acid. The balanced equation is CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂. Ethanoic acid is a carboxylic acid and donates H⁺ in water; ethanol is an alcohol and does not ionise to give H⁺.",
      hints: [
        "A carbonate or hydrogen carbonate test is the standard acid test.",
        "Only the compound with the carboxyl group behaves as an acid.",
      ],
      diagram: "carbon-structures",
    }),
  ],
};

export function scienceCaseStudyItems(grade: Grade) {
  return scienceCaseStudiesByGrade[grade];
}
