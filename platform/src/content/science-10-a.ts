import { quick, type ScienceChapterSpec } from "./science-utils";

/** Class 10 Science: chemical reactions, acids and bases, metals and carbon. */
export const science10A: ScienceChapterSpec[] = [
  {
    id: "10-chemical-reactions",
    no: 1,
    title: "Chemical Reactions and Equations",
    subject: "chemistry",
    blurb: "Balancing equations, reaction families and the redox chemistry of everyday life.",
    weightage: 8,
    study: {
      overview: [
        "A chemical reaction is a rearrangement of atoms, not a disappearance of matter. The equation is the shorthand: correct formulae on both sides, coefficients that make every kind of atom balance, and state symbols that describe what is actually present.",
        "Once an equation is balanced, classify it. Combination, decomposition, displacement and double displacement cover most board questions, while oxidation and reduction cut across all of them. Corrosion and rancidity are the everyday faces of redox, and both are examined as applications rather than as definitions.",
      ],
      keyIdeas: [
        "A balanced equation has the same number of atoms of each element on both sides; only coefficients may change, never subscripts.",
        "State symbols (s), (l), (g) and (aq) record the physical state, and conditions such as heat or light are written above the arrow.",
        "Combination joins reactants into one product; decomposition splits one reactant into two or more products.",
        "In displacement a more reactive element pushes a less reactive one out of its compound; double displacement exchanges ions and often gives a precipitate.",
        "Oxidation is gain of oxygen or loss of hydrogen; reduction is loss of oxygen or gain of hydrogen. The oxidising agent is itself reduced.",
        "Corrosion is the slow attack of a metal by air and moisture; rancidity is the oxidation of fats and oils, producing an unpleasant smell and taste.",
      ],
      formulas: [
        { name: "Magnesium burning", formula: "2Mg + O₂ → 2MgO", note: "A white ash of magnesium oxide forms." },
        { name: "Steam on red-hot iron", formula: "3Fe + 4H₂O → Fe₃O₄ + 4H₂", note: "Iron reacts with steam, not with cold water." },
        { name: "Limestone decomposition", formula: "CaCO₃ → CaO + CO₂", note: "Strong heating; a thermal decomposition." },
        { name: "Zinc in copper sulphate", formula: "Zn + CuSO₄ → ZnSO₄ + Cu", note: "Blue colour fades as copper is displaced." },
        { name: "Silver nitrate and salt solution", formula: "AgNO₃ + NaCl → AgCl↓ + NaNO₃", note: "A white precipitate of silver chloride." },
        { name: "Electrolysis of water", formula: "2H₂O → 2H₂ + O₂", note: "Hydrogen and oxygen are produced in a 2 : 1 volume ratio." },
      ],
      branches: [
        { title: "Writing an equation", leaves: ["Word equation", "Correct formulae", "Balance every atom", "State symbols and conditions"] },
        { title: "Combination and decomposition", leaves: ["Two reactants, one product", "One reactant, two products", "Thermal, photolytic and electrolytic splitting", "Exothermic or endothermic"] },
        { title: "Displacement and exchange", leaves: ["Reactivity decides the winner", "Metal displacement", "Double displacement", "Precipitation"] },
        { title: "Redox and everyday change", leaves: ["Oxidation", "Reduction", "Corrosion of metals", "Rancidity of food"] },
      ],
      examTips: [
        "Balance metals first, then non-metals, then hydrogen, and check oxygen last. A final atom count in a small table prevents most errors.",
        "Never change a subscript to make an equation balance. Changing H₂O to H₂O₂ creates a different substance, not a balanced equation.",
        "For corrosion or rancidity questions, name the cause and one prevention method: oxygen and moisture for rust, oxygen for rancidity.",
      ],
      shortNotes: [
        {
          heading: "Balancing checklist",
          points: [
            "Write the correct formulae and count each element separately; treat a polyatomic ion such as SO₄ or NO₃ as one unit while it stays intact.",
            "Place coefficients in front of formulae, then re-count all atoms, including hydrogen and oxygen.",
            "Add state symbols only after the atoms balance, and check that the equation obeys conservation of mass.",
          ],
        },
        {
          heading: "Four reaction families",
          points: [
            "Combination: CaO + H₂O → Ca(OH)₂, two reactants forming one product.",
            "Decomposition: CaCO₃ → CaO + CO₂, one reactant splitting into two or more products.",
            "Displacement and double displacement: a more reactive metal takes the place of a less reactive one, as in Fe + CuSO₄ → FeSO₄ + Cu; ions may also exchange partners and form a precipitate, as in AgNO₃ + NaCl → AgCl↓ + NaNO₃.",
          ],
        },
        {
          heading: "Oxidation and reduction signals",
          points: [
            "Oxidation: gain of oxygen, loss of hydrogen or loss of electrons.",
            "Reduction: loss of oxygen, gain of hydrogen or gain of electrons.",
            "The oxidising agent is reduced; the reducing agent is oxidised. In CuO + H₂ → Cu + H₂O, CuO is the oxidising agent and H₂ is the reducing agent.",
          ],
        },
      ],
      diagrams: [
        {
          name: "electrolysis",
          caption: "Electrolysis of water: hydrogen at the cathode, oxygen at the anode",
          note: "The volume ratio is 2 : 1. Hydrogen burns with a pop; oxygen relights a glowing splint.",
        },
      ],
    },
    concepts: [
      {
        id: "10-reactions-balance",
        title: "Writing and balancing equations",
        outcome: "Write correct formulae, balance equations by inspection and check them atom by atom.",
        why: "Every later calculation, from moles to salt preparation, depends on a correctly balanced equation.",
        minutes: 14,
        misconceptions: [
          ["You may change subscripts to make an equation balance.", "Only coefficients may change; changing a subscript changes the substance itself."],
          ["A balanced equation must have equal numbers of molecules on both sides.", "It needs equal numbers of each kind of atom, not equal molecule counts."],
        ],
        worked: {
          problem: "Balance the equation Fe + H₂O → Fe₃O₄ + H₂.",
          steps: [
            "Count the atoms: Fe 1 on the left and 3 on the right; O 1 on the left and 4 on the right; H 2 on each side.",
            "Put 3 in front of Fe and 4 in front of H₂O: 3Fe + 4H₂O → Fe₃O₄ + H₂.",
            "The left now has 8 H atoms, so put 4 in front of H₂ on the right.",
            "Check: Fe 3 = 3, O 4 = 4, H 8 = 8.",
          ],
          answer: "3Fe + 4H₂O → Fe₃O₄ + 4H₂",
        },
        quick: [
          quick("When balancing a chemical equation, you may change only the", "coefficients in front of formulae", ["subscripts inside formulae", "symbols of the elements", "state symbols"], "Changing a subscript changes the compound.", "Coefficients multiply a whole formula; subscripts are part of the substance's identity and must not be altered."),
          quick("The correctly balanced equation for aluminium burning in oxygen is", "4Al + 3O₂ → 2Al₂O₃", ["2Al + 3O₂ → Al₂O₃", "4Al + O₂ → 2Al₂O", "Al + O₂ → AlO₂"], "Count aluminium and oxygen atoms on both sides.", "Four aluminium atoms and six oxygen atoms appear on each side of 4Al + 3O₂ → 2Al₂O₃."),
          quick("In 3Fe + 4H₂O → Fe₃O₄ + 4H₂, the number of hydrogen atoms on each side is", "8", ["4", "6", "12"], "Multiply the coefficient by the subscript in H₂.", "Four water molecules contain 4 × 2 = 8 hydrogen atoms, and 4H₂ contains 8 hydrogen atoms."),
          quick("The symbol (s) after a formula shows that the substance is", "a solid", ["dissolved in water", "a gas", "a liquid"], "The symbol is an abbreviation of the physical state.", "(s) stands for solid; (l) is liquid, (g) is gas and (aq) means dissolved in water."),
          quick("A balanced equation obeys the law of conservation of", "mass", ["energy only", "momentum only", "volume"], "Atoms are neither created nor destroyed in a reaction.", "Since the same atoms appear on both sides, the total mass is conserved."),
        ],
      },
      {
        id: "10-reactions-types",
        title: "Combination, decomposition and displacement",
        outcome: "Classify a reaction and predict its products from the reaction type.",
        why: "Board papers routinely ask you to identify the type and complete an equation, so classification must be automatic.",
        minutes: 13,
        misconceptions: [
          ["All decomposition reactions need heat.", "Decomposition can be driven by heat, light or electricity."],
          ["A displacement reaction always produces a gas.", "It produces a new element and a new compound; a gas appears only when the displaced element is a gas or a gas is formed."],
        ],
        worked: {
          problem: "Classify each reaction: (a) CaO + H₂O → Ca(OH)₂, (b) 2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂, (c) Zn + CuSO₄ → ZnSO₄ + Cu.",
          steps: [
            "In (a), two reactants combine to give one product, so it is a combination reaction.",
            "In (b), one reactant breaks into three products on heating, so it is a thermal decomposition reaction.",
            "In (c), zinc displaces copper from copper sulphate because zinc is more reactive, so it is a displacement reaction.",
          ],
          answer: "(a) combination; (b) thermal decomposition; (c) displacement",
        },
        quick: [
          quick("CaO + H₂O → Ca(OH)₂ is a", "combination reaction", ["decomposition reaction", "displacement reaction", "double displacement reaction"], "Two reactants become one product.", "Calcium oxide and water combine to form a single product, calcium hydroxide."),
          quick("Which reaction is a decomposition reaction?", "CaCO₃ → CaO + CO₂", ["CaO + CO₂ → CaCO₃", "Zn + CuSO₄ → ZnSO₄ + Cu", "AgNO₃ + NaCl → AgCl + NaNO₃"], "Look for one reactant splitting into more than one product.", "Calcium carbonate breaks into calcium oxide and carbon dioxide on heating."),
          quick("A more reactive metal displaces a less reactive metal from its", "salt solution", ["oxide only", "carbonate only", "hydroxide only"], "The less reactive metal leaves the solution as the metal.", "The more reactive metal enters the solution and the less reactive metal is deposited."),
          quick("The white precipitate in AgNO₃ + NaCl → AgCl + NaNO₃ is", "silver chloride", ["sodium chloride", "silver nitrate", "sodium nitrate"], "The precipitate is the insoluble product.", "Silver chloride is insoluble in water and appears as a white precipitate."),
          quick("The burning of natural gas is", "exothermic", ["endothermic", "photolytic", "electrolytic"], "Burning releases heat to the surroundings.", "Combustion releases energy, so the surroundings become warmer."),
        ],
      },
      {
        id: "10-reactions-redox",
        title: "Oxidation, reduction, corrosion and rancidity",
        outcome: "Identify what is oxidised and reduced, and explain corrosion and rancidity in electron terms.",
        why: "Redox links the chapter to metal extraction and to everyday problems such as rusting and stale food.",
        minutes: 13,
        misconceptions: [
          ["The oxidising agent is the substance that gets oxidised.", "The oxidising agent takes electrons or oxygen and is itself reduced."],
          ["Rancidity is caused by bacteria.", "It is mainly the oxidation of fats and oils by oxygen in the air."],
        ],
        worked: {
          problem: "For CuO + H₂ → Cu + H₂O, identify the substance oxidised, the substance reduced, the oxidising agent and the reducing agent.",
          steps: [
            "Copper(II) oxide loses oxygen and becomes copper, so CuO is reduced.",
            "Hydrogen gains oxygen and becomes water, so H₂ is oxidised.",
            "The substance that is reduced is the oxidising agent: CuO.",
            "The substance that is oxidised is the reducing agent: H₂.",
          ],
          answer: "Oxidised: H₂; reduced: CuO; oxidising agent: CuO; reducing agent: H₂",
        },
        quick: [
          quick("In CuO + H₂ → Cu + H₂O, the oxidising agent is", "CuO", ["H₂", "Cu", "H₂O"], "The agent that gives oxygen is itself reduced.", "CuO supplies oxygen to hydrogen and is reduced to copper, so CuO is the oxidising agent."),
          quick("In CuO + H₂ → Cu + H₂O, hydrogen is", "oxidised", ["reduced", "neither oxidised nor reduced", "the oxidising agent"], "Hydrogen gains oxygen in this reaction.", "Gain of oxygen is oxidation, so hydrogen is oxidised to water."),
          quick("Rusting of iron requires", "both oxygen and water", ["oxygen only", "water only", "carbon dioxide and water"], "Both a gas and moisture are needed.", "Iron rusts only when oxygen and water are both available; the product is hydrated iron(III) oxide."),
          quick("Rancidity is prevented by", "flushing the packet with nitrogen", ["adding water", "exposing the food to sunlight", "storing the food in an open container"], "Remove the gas that causes oxidation.", "Nitrogen is unreactive and displaces oxygen, slowing the oxidation of fats and oils."),
          quick("Which change is a reduction?", "Fe³⁺ → Fe²⁺", ["Fe → Fe²⁺ + 2e⁻", "H₂ → 2H⁺ + 2e⁻", "Zn → Zn²⁺ + 2e⁻"], "Reduction is gain of electrons.", "Iron(III) gains one electron to become iron(II), so it is reduced."),
        ],
      },
    ],
  },
  {
    id: "10-acids-bases",
    no: 2,
    title: "Acids, Bases and Salts",
    subject: "chemistry",
    blurb: "Ions in water, the pH scale, neutralisation and the salts we use every day.",
    weightage: 8,
    study: {
      overview: [
        "Acids and bases are defined by their behaviour in water. An acid releases hydrogen ions, H⁺, which are hydrated as H₃O⁺; a base releases hydroxide ions, OH⁻, or accepts H⁺. Indicators and the pH scale turn that chemistry into something you can see and measure.",
        "Neutralisation is the meeting of H⁺ and OH⁻ to form water, leaving a salt in solution. The salt family is fixed by the acid used, and many salts carry water of crystallisation in a definite ratio. Four named salts — baking soda, washing soda, bleaching powder and plaster of Paris — account for most of the application marks.",
      ],
      keyIdeas: [
        "Acid + metal → salt + hydrogen; acid + carbonate or bicarbonate → salt + water + carbon dioxide; acid + base → salt + water.",
        "pH below 7 is acidic, pH 7 is neutral and pH above 7 is basic. One pH unit represents a tenfold change in hydrogen-ion concentration.",
        "A strong acid ionises completely in water; a weak acid ionises only partly. Strength is not the same as concentration.",
        "Dilution lowers the hydrogen-ion concentration and moves the pH towards 7, but a dilute acid still has pH below 7.",
        "The salt name has two parts: the metal from the base and the second part from the acid, such as chloride, sulphate, nitrate or carbonate.",
        "Water of crystallisation is chemically combined water in a fixed ratio; heating a hydrated salt drives it off and changes the crystal.",
      ],
      formulas: [
        { name: "Hydrochloric acid and sodium hydroxide", formula: "HCl + NaOH → NaCl + H₂O", note: "A 1 : 1 neutralisation giving sodium chloride." },
        { name: "Sulphuric acid and sodium hydroxide", formula: "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O", note: "Two moles of base are needed per mole of acid." },
        { name: "Zinc and hydrochloric acid", formula: "Zn + 2HCl → ZnCl₂ + H₂", note: "Hydrogen burns with a pop." },
        { name: "Limestone and hydrochloric acid", formula: "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂", note: "Carbon dioxide turns limewater milky." },
        { name: "Baking soda and hydrochloric acid", formula: "NaHCO₃ + HCl → NaCl + H₂O + CO₂", note: "The reaction used in antacid fizzing." },
        { name: "Bleaching powder formation", formula: "Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O", note: "Calcium oxychloride, the active ingredient of bleaching powder." },
      ],
      branches: [
        { title: "Acids and bases", leaves: ["H⁺ in water", "OH⁻ in water", "Strong and weak", "Concentrated and dilute"] },
        { title: "Indicators and pH", leaves: ["Litmus", "Methyl orange", "Phenolphthalein", "pH 0 to 14"] },
        { title: "Neutralisation", leaves: ["Acid plus base", "Salt families", "Everyday examples", "Final pH"] },
        { title: "Salts and water", leaves: ["Water of crystallisation", "Baking soda", "Washing soda", "Plaster of Paris"] },
      ],
      examTips: [
        "When naming a salt, take the metal from the base and the second part from the acid: HCl gives chlorides, H₂SO₄ gives sulphates, HNO₃ gives nitrates.",
        "For dilution questions, say that the amount of H⁺ per unit volume falls, so pH rises towards 7. Do not say the acid becomes a base.",
        "Write the dot in hydrated salts. CuSO₄·5H₂O, Na₂CO₃·10H₂O and CaSO₄·½H₂O each contain water in a fixed ratio.",
      ],
      shortNotes: [
        {
          heading: "Indicator colours",
          points: [
            "Litmus: red in acid, blue in base; neutral litmus is purple.",
            "Methyl orange: red in acid, yellow in base, orange around neutral.",
            "Phenolphthalein: colourless in acid and neutral, pink in base.",
          ],
        },
        {
          heading: "pH values worth remembering",
          points: [
            "Gastric juice pH 1–2; lemon juice about 2; vinegar about 3; milk about 6.",
            "Pure water pH 7; blood about 7.4; baking soda about 9; soap about 10; dilute NaOH about 13.",
            "A lower pH means a higher H⁺ concentration; pH 2 is more acidic than pH 5.",
          ],
        },
        {
          heading: "Four named salts",
          points: [
            "Baking soda: NaHCO₃, used in antacids and baking powder; washing soda: Na₂CO₃·10H₂O, used in laundry and to soften hard water.",
            "Bleaching powder: CaOCl₂, used to disinfect water and bleach cloth.",
            "Plaster of Paris: CaSO₄·½H₂O, used for casts and moulds; it sets to gypsum on adding water.",
          ],
        },
      ],
      diagrams: [
        {
          name: "ph-scale",
          caption: "The pH scale from 0 to 14 with common substances marked",
          note: "Remember that the scale is logarithmic: each step is a tenfold change in H⁺ concentration.",
        },
        {
          name: "electrolysis",
          caption: "Electrolysis of concentrated brine: chlorine at the anode, hydrogen at the cathode",
          note: "Sodium hydroxide remains in solution; this is the industrial source of the three chemicals.",
        },
      ],
    },
    concepts: [
      {
        id: "10-acids-ph",
        title: "Acids, bases and the pH scale",
        outcome: "Classify solutions using indicators and pH, and distinguish strong from concentrated.",
        why: "pH is the language of acidity and appears in one-mark questions, practical work and every neutralisation problem.",
        minutes: 14,
        misconceptions: [
          ["A concentrated acid is always a strong acid.", "Strength is the extent of ionisation; concentration is the amount of acid per volume. Dilute hydrochloric acid is still a strong acid."],
          ["pH 0 means there is no acid.", "pH 0 is very strongly acidic; it means a high H⁺ concentration, not an absence of acid."],
        ],
        worked: {
          problem: "A solution of hydrochloric acid has pH 2. Explain what happens to its pH when it is diluted with water, and why the pH does not rise above 7.",
          steps: [
            "Dilution adds water and increases the total volume, so the number of H⁺ ions per unit volume falls.",
            "A lower H⁺ concentration means a higher pH, so the pH moves from 2 towards 7.",
            "Water itself contributes a very small amount of H⁺, so the diluted acid remains acidic; its pH approaches 7 but stays below it.",
          ],
          answer: "The pH rises towards 7, because H⁺ per unit volume falls; it remains below 7 because the solution is still acidic.",
        },
        quick: [
          quick("Acids release which ion in water?", "H⁺", ["OH⁻", "Na⁺", "O²⁻"], "The ion is hydrated as H₃O⁺.", "An acid donates a hydrogen ion to water, giving H₃O⁺, usually written simply as H⁺."),
          quick("Which pH represents the most acidic solution?", "pH 1", ["pH 5", "pH 7", "pH 10"], "Lower pH means more acidic.", "pH 1 has a higher H⁺ concentration than pH 5, 7 or 10."),
          quick("Phenolphthalein is", "colourless in acid and pink in base", ["red in acid and yellow in base", "blue in acid and red in base", "yellow in acid and blue in base"], "It is a common acid-base indicator.", "Phenolphthalein stays colourless in acidic and neutral solutions and turns pink when the solution is basic."),
          quick("A strong acid differs from a weak acid because it", "ionises completely in water", ["contains more hydrogen atoms", "is always more concentrated", "has a higher pH"], "Strength is about ionisation, not amount.", "A strong acid such as HCl ionises almost completely; a weak acid such as CH₃COOH ionises only partly."),
          quick("When an acidic solution is diluted, its pH", "moves towards 7", ["moves towards 0", "remains exactly the same", "becomes greater than 7"], "Dilution lowers the H⁺ concentration.", "Adding water reduces H⁺ per unit volume, so pH increases towards neutral but stays below 7."),
        ],
      },
      {
        id: "10-acids-neutralisation",
        title: "Neutralisation and salt families",
        outcome: "Write neutralisation equations and identify the salt produced from a given acid and base.",
        why: "The board asks for both the equation and the name of the salt; each part carries a mark.",
        minutes: 13,
        misconceptions: [
          ["Every salt is sodium chloride.", "A salt is any ionic compound formed from an acid and a base; its name depends on both reactants."],
          ["Neutralisation always leaves a solution of pH exactly 7.", "It produces a salt and water, but the final pH depends on the amounts and strengths used."],
        ],
        worked: {
          problem: "Write balanced equations for (a) hydrochloric acid with calcium hydroxide and (b) nitric acid with potassium hydroxide. Name each salt.",
          steps: [
            "For (a), calcium hydroxide has two OH⁻ groups, so two HCl are needed: 2HCl + Ca(OH)₂ → CaCl₂ + 2H₂O.",
            "The salt contains calcium and chloride, so it is calcium chloride.",
            "For (b), HNO₃ and KOH react in a 1 : 1 ratio: HNO₃ + KOH → KNO₃ + H₂O.",
            "The salt contains potassium and nitrate, so it is potassium nitrate.",
          ],
          answer: "(a) 2HCl + Ca(OH)₂ → CaCl₂ + 2H₂O, calcium chloride; (b) HNO₃ + KOH → KNO₃ + H₂O, potassium nitrate",
        },
        quick: [
          quick("Acid + base →", "salt + water", ["salt + hydrogen", "salt + carbon dioxide", "metal + water"], "This is the general neutralisation pattern.", "The H⁺ from the acid and OH⁻ from the base combine to form water, leaving the salt."),
          quick("HCl + NaOH →", "NaCl + H₂O", ["NaCl + H₂", "Na₂Cl + H₂O", "NaOCl + H₂"], "Hydrogen and hydroxide form water.", "One H⁺ and one OH⁻ make H₂O; Na⁺ and Cl⁻ make NaCl."),
          quick("H₂SO₄ + 2KOH →", "K₂SO₄ + 2H₂O", ["KSO₄ + H₂O", "K₂SO₄ + H₂", "KHSO₄ + H₂O"], "Sulphuric acid has two acidic hydrogens.", "Two KOH supply two OH⁻, neutralising both H⁺ and giving K₂SO₄ and two water molecules."),
          quick("The salt formed from HNO₃ and NaOH is", "sodium nitrate", ["sodium chloride", "sodium sulphate", "sodium carbonate"], "The acid decides the second part of the salt name.", "Nitric acid gives nitrates, so the salt is NaNO₃, sodium nitrate."),
          quick("Red litmus paper placed in sodium hydroxide solution", "turns blue", ["stays red", "turns colourless", "turns green"], "Sodium hydroxide is a base.", "Bases turn red litmus blue; the colour change shows that the solution is basic."),
        ],
      },
      {
        id: "10-acids-salts",
        title: "Salts, water of crystallisation and everyday chemicals",
        outcome: "Use the formulae of hydrated salts and explain the preparation and uses of four named salts.",
        why: "These salts are asked as direct applications: formula, chemical name, preparation or use.",
        minutes: 15,
        misconceptions: [
          ["The water in CuSO₄·5H₂O is just wetness.", "It is chemically combined in a fixed ratio and is lost on heating, leaving anhydrous CuSO₄."],
          ["Plaster of Paris and gypsum are the same substance.", "Plaster of Paris is the hemihydrate CaSO₄·½H₂O; gypsum is the dihydrate CaSO₄·2H₂O."],
        ],
        worked: {
          problem: "Calculate the percentage of water of crystallisation in CuSO₄·5H₂O. (Cu = 63.5, S = 32, O = 16, H = 1)",
          steps: [
            "Molar mass of CuSO₄·5H₂O = 63.5 + 32 + 4 × 16 + 5 × 18.",
            "= 63.5 + 32 + 64 + 90 = 249.5 g/mol.",
            "Mass of water in one formula unit = 5 × 18 = 90 g.",
            "Percentage of water = (90 / 249.5) × 100 ≈ 36.1%.",
          ],
          answer: "About 36.1%",
        },
        quick: [
          quick("The number of water molecules of crystallisation in CuSO₄·5H₂O is", "5", ["1", "2", "10"], "The number after the dot gives the count.", "The formula shows five water molecules combined with each copper(II) sulphate unit."),
          quick("Washing soda is", "Na₂CO₃·10H₂O", ["NaHCO₃", "NaCl", "NaOH"], "It is a hydrated carbonate of sodium.", "Washing soda is sodium carbonate decahydrate, Na₂CO₃·10H₂O."),
          quick("Baking soda is", "NaHCO₃", ["Na₂CO₃", "Na₂CO₃·10H₂O", "CaOCl₂"], "It is a hydrogen carbonate.", "Baking soda is sodium hydrogen carbonate, NaHCO₃."),
          quick("Plaster of Paris is", "CaSO₄·½H₂O", ["CaSO₄·2H₂O", "CaCO₃", "Ca(OH)₂"], "It is the hemihydrate of calcium sulphate.", "Heating gypsum drives off part of its water, leaving CaSO₄·½H₂O."),
          quick("Bleaching powder is", "CaOCl₂", ["CaCO₃", "Ca(OH)₂", "CaSO₄"], "It is made by passing chlorine over slaked lime.", "The product is calcium oxychloride, CaOCl₂, also called bleaching powder."),
        ],
      },
    ],
  },
  {
    id: "10-metals-nonmetals",
    no: 3,
    title: "Metals and Non-metals",
    subject: "chemistry",
    blurb: "Reactivity, extraction, ionic bonding, alloys and the fight against corrosion.",
    weightage: 8,
    study: {
      overview: [
        "Metals dominate the periodic table and the built world. Their lustre, malleability, ductility and conductivity come from a sea of delocalised electrons, while their chemistry is governed by how easily they lose those electrons. The reactivity series turns that tendency into an order you can use to predict reactions.",
        "Extraction follows the same order: the most reactive metals are held too tightly in their compounds for carbon to reduce them, so electrolysis is needed; moderately reactive metals are reduced by carbon or carbon monoxide; the least reactive metals are often found native. Ionic bonding, alloys and corrosion complete the chapter and connect it to construction, transport and food packaging.",
      ],
      keyIdeas: [
        "Metals are usually lustrous, malleable, ductile, sonorous and good conductors of heat and electricity; mercury is the only metal that is liquid at room temperature.",
        "The reactivity series is K > Na > Ca > Mg > Al > Zn > Fe > Pb > (H) > Cu > Hg > Ag > Au.",
        "Metals above hydrogen displace hydrogen from dilute acids; copper, silver and gold do not.",
        "Metal oxides are generally basic; aluminium oxide and zinc oxide are amphoteric and react with both acids and bases.",
        "Extraction method follows reactivity: electrolysis for highly reactive metals, carbon or carbon monoxide reduction for moderately reactive metals, native occurrence for the least reactive.",
        "Ionic compounds have high melting points and conduct electricity only when molten or dissolved, because only then are the ions free to move.",
        "An alloy is a homogeneous mixture of a metal with other elements; alloying usually increases hardness and improves corrosion resistance.",
      ],
      formulas: [
        { name: "Sodium and cold water", formula: "2Na + 2H₂O → 2NaOH + H₂", note: "Vigorous; sodium is stored under kerosene." },
        { name: "Iron and steam", formula: "3Fe + 4H₂O → Fe₃O₄ + 4H₂", note: "Iron needs steam, not cold water." },
        { name: "Roasting zinc sulphide", formula: "2ZnS + 3O₂ → 2ZnO + 2SO₂", note: "Heating a sulphide ore strongly in excess air." },
        { name: "Reduction of iron oxide", formula: "Fe₂O₃ + 3CO → 2Fe + 3CO₂", note: "Carbon monoxide reduces the oxide in the blast furnace." },
        { name: "Thermite reaction", formula: "2Al + Fe₂O₃ → Al₂O₃ + 2Fe", note: "Very exothermic; used to weld railway tracks." },
        { name: "Sodium chloride formation", formula: "2Na + Cl₂ → 2NaCl", note: "Electron transfer from sodium to chlorine gives an ionic solid." },
      ],
      branches: [
        { title: "Physical properties", leaves: ["Lustre", "Malleability", "Ductility", "Conduction and sonority"] },
        { title: "Chemical behaviour", leaves: ["With oxygen", "With water", "With dilute acids", "Displacement reactions"] },
        { title: "Extraction", leaves: ["Concentration of ore", "Roasting and calcination", "Reduction", "Electrolysis and refining"] },
        { title: "Protection and alloys", leaves: ["Alloys", "Galvanising", "Anodising", "Corrosion and rusting"] },
      ],
      examTips: [
        "Place the metal on the reactivity series before choosing an extraction method or predicting a displacement.",
        "For ionic conduction, write that the ions are fixed in the solid lattice but free to move when molten or in solution.",
        "In rusting questions, name both oxygen and water. In prevention, explain whether the method is a barrier or sacrificial protection.",
      ],
      shortNotes: [
        {
          heading: "Reactivity series",
          points: [
            "K > Na > Ca > Mg > Al > Zn > Fe > Pb > (H) > Cu > Hg > Ag > Au.",
            "Metals above hydrogen displace H₂ from dilute acids; those below do not.",
            "A metal higher in the series displaces a metal lower down from its salt solution.",
          ],
        },
        {
          heading: "Extraction routes",
          points: [
            "Highly reactive metals (K, Na, Ca, Mg, Al): electrolysis of the molten chloride or oxide.",
            "Moderately reactive metals (Zn, Fe, Pb): reduction of the oxide with carbon or carbon monoxide.",
            "Least reactive metals (Cu, Ag, Au): often found native; copper is also refined by electrolysis.",
          ],
        },
        {
          heading: "Alloys to know",
          points: [
            "Brass = copper + zinc; bronze = copper + tin.",
            "Solder = lead + tin; steel = iron + carbon.",
            "Stainless steel = iron + chromium + nickel + carbon; duralumin = aluminium + copper + magnesium + manganese.",
          ],
        },
      ],
      diagrams: [
        {
          name: "reactivity-series",
          caption: "The reactivity series with hydrogen marked as the reference for acid reactions",
          note: "Metals above hydrogen displace it from dilute acids; metals below hydrogen do not.",
        },
        {
          name: "ionic-bond",
          caption: "Electron transfer from sodium to chlorine forming sodium chloride",
          note: "Sodium loses one electron to become Na⁺; chlorine gains one to become Cl⁻; the ions attract electrostatically.",
        },
      ],
    },
    concepts: [
      {
        id: "10-metals-properties",
        title: "Metal properties and the reactivity series",
        outcome: "Relate the properties of metals to their reactions and use the reactivity series to predict displacement.",
        why: "Reactivity is the single organising idea for reactions, extraction and corrosion.",
        minutes: 13,
        misconceptions: [
          ["All metals react with cold water.", "Only very reactive metals such as sodium, potassium and calcium do; iron needs steam, and copper does not react."],
          ["Copper is more reactive than iron because it is used in electrical wires.", "Copper is less reactive than iron; it is chosen because it conducts well and resists corrosion."],
        ],
        worked: {
          problem: "Arrange Mg, Zn, Cu and Ag in decreasing order of reactivity. Which of them will displace copper from copper sulphate solution?",
          steps: [
            "Use the reactivity series: Mg > Zn > Fe > Pb > (H) > Cu > Ag.",
            "So the order is Mg > Zn > Cu > Ag.",
            "A metal can displace copper only if it is above copper in the series.",
            "Mg and Zn are above Cu, so both displace copper; Cu and Ag do not displace copper.",
          ],
          answer: "Mg > Zn > Cu > Ag; Mg and Zn displace copper.",
        },
        quick: [
          quick("Which is a physical property of metals?", "Malleability", ["Brittleness", "Poor conduction of heat", "A dull, non-reflecting surface"], "Think about hammering a metal into a sheet.", "Metals can be hammered into thin sheets because their layers of atoms can slide without breaking."),
          quick("The metal that is liquid at room temperature is", "mercury", ["gallium", "sodium", "lead"], "It is used in traditional thermometers.", "Mercury remains liquid at ordinary room temperature."),
          quick("Sodium reacts with cold water to give", "NaOH and H₂", ["Na₂O and H₂", "NaH and O₂", "Na₂O₂ and H₂O"], "The reaction is vigorous and the solution is basic.", "Sodium displaces hydrogen from water and forms sodium hydroxide: 2Na + 2H₂O → 2NaOH + H₂."),
          quick("Which metal does not react with dilute hydrochloric acid?", "Copper", ["Zinc", "Magnesium", "Iron"], "Use the position of hydrogen in the series.", "Copper lies below hydrogen, so it cannot displace H⁺ from dilute hydrochloric acid."),
          quick("Which oxide is amphoteric?", "Al₂O₃", ["Na₂O", "CaO", "CuO"], "It reacts with both acids and alkalis.", "Aluminium oxide reacts with acids to form aluminium salts and with alkalis to form aluminates."),
        ],
      },
      {
        id: "10-metals-extraction",
        title: "Extraction of metals and ionic bonding",
        outcome: "Choose an extraction route from the reactivity series and describe ionic bond formation.",
        why: "Extraction questions test the link between reactivity and method, while ionic bonding explains the properties of the resulting compounds.",
        minutes: 15,
        misconceptions: [
          ["Every ore can be reduced by carbon.", "Very reactive metals such as sodium and aluminium cannot be reduced by carbon; electrolysis is needed."],
          ["Ionic compounds conduct electricity in the solid state.", "Their ions are held in fixed positions in the lattice; conduction needs mobile ions."],
        ],
        worked: {
          problem: "Explain why sodium is extracted by electrolysis of molten sodium chloride, while iron is extracted by reduction with carbon monoxide.",
          steps: [
            "Sodium is high in the reactivity series, so it forms very stable compounds and holds its electrons strongly.",
            "Carbon is not reactive enough to remove oxygen or chlorine from sodium compounds; electrolysis supplies the required energy.",
            "Iron is lower in the series, so carbon monoxide can reduce iron(III) oxide to iron.",
            "The choice of method therefore follows the position of the metal in the reactivity series.",
          ],
          answer: "Sodium needs electrolysis because it is too reactive for carbon reduction; iron is less reactive and is reduced by CO.",
        },
        quick: [
          quick("Roasting is the heating of a sulphide ore", "strongly in excess air", ["in a limited supply of air", "with water", "with carbon only"], "The sulphide is converted to an oxide.", "Roasting uses excess air to oxidise the sulphide to an oxide and release sulphur dioxide."),
          quick("Calcination is the heating of a carbonate ore", "strongly in a limited supply of air", ["in excess air", "with water", "with hydrogen"], "The carbonate breaks down to an oxide.", "Calcination drives off carbon dioxide, leaving the metal oxide."),
          quick("The thermite reaction uses aluminium to reduce", "Fe₂O₃", ["NaCl", "CaO", "ZnS"], "The reaction is used to weld railway tracks.", "Aluminium is more reactive than iron and reduces iron(III) oxide in a highly exothermic reaction."),
          quick("Sodium chloride is held together by", "ionic bonds", ["covalent bonds", "metallic bonds", "hydrogen bonds"], "Electrons are transferred from sodium to chlorine.", "Na⁺ and Cl⁻ ions attract each other electrostatically throughout the lattice."),
          quick("An ionic compound conducts electricity when", "molten or dissolved in water", ["solid", "dry", "mixed with sand"], "The ions must be free to move.", "Melting or dissolving releases the ions from the lattice so they can carry charge."),
        ],
      },
      {
        id: "10-metals-alloys",
        title: "Alloys, corrosion and protection",
        outcome: "Explain why alloys are used and how different methods prevent corrosion.",
        why: "These are high-frequency application questions, especially galvanising and the rusting conditions.",
        minutes: 12,
        misconceptions: [
          ["Rusting is simply iron reacting with oxygen.", "Both oxygen and moisture are needed; the product is hydrated iron(III) oxide."],
          ["Painting is the only way to stop rust.", "Galvanising, alloying, oiling, plastic coating and sacrificial protection are also used."],
        ],
        worked: {
          problem: "Why does galvanised iron resist rusting even when the zinc layer is scratched?",
          steps: [
            "Galvanising coats iron with a layer of zinc, which acts as a barrier to air and water.",
            "Zinc is more reactive than iron, so when the coating is scratched zinc oxidises preferentially.",
            "The zinc corrosion product forms a protective layer over the exposed iron.",
            "This sacrificial protection continues as long as some zinc remains.",
          ],
          answer: "Zinc is more reactive and corrodes in place of iron, protecting the iron sacrificially even where the coating is broken.",
        },
        quick: [
          quick("Brass is an alloy of", "copper and zinc", ["copper and tin", "iron and carbon", "lead and tin"], "It is used for fittings and musical instruments.", "Brass contains copper with a smaller proportion of zinc."),
          quick("Stainless steel contains", "iron, chromium and nickel", ["copper and zinc", "iron and carbon only", "aluminium and magnesium"], "Chromium gives the corrosion resistance.", "Stainless steel is iron alloyed with chromium, nickel and a small amount of carbon."),
          quick("Galvanisation coats iron with", "zinc", ["tin", "copper", "paint"], "The coating also protects sacrificially.", "A thin zinc layer protects iron by both a barrier effect and sacrificial corrosion."),
          quick("Rusting of iron requires", "oxygen and moisture", ["oxygen only", "moisture only", "carbon dioxide and sunlight"], "Both air and water are needed.", "Iron rusts in moist air; the product is hydrated iron(III) oxide."),
          quick("Alloying generally makes a metal", "harder", ["more reactive", "less dense in every case", "a poorer conductor in every case"], "Think of steel compared with pure iron.", "Different-sized atoms disrupt the layers and make slip more difficult, so the alloy is harder."),
        ],
      },
    ],
  },
  {
    id: "10-carbon-compounds",
    no: 4,
    title: "Carbon and its Compounds",
    subject: "chemistry",
    blurb: "Covalent bonding, functional groups, ethanol, ethanoic acid and the chemistry of soap.",
    weightage: 9,
    study: {
      overview: [
        "Carbon is the backbone of organic chemistry because it can form four strong covalent bonds and can bond to itself without limit. That combination of tetravalency and catenation produces chains, branches and rings, and with them the millions of carbon compounds that include fuels, plastics, foods and medicines.",
        "The chapter groups those compounds by functional group and by homologous series, then concentrates on two everyday members: ethanol and ethanoic acid. Their reactions — combustion, oxidation, esterification and acid-base neutralisation — lead naturally to soaps, micelles and the difference between soap and detergent in hard water.",
      ],
      keyIdeas: [
        "Carbon has four valence electrons and forms four covalent bonds by sharing electrons; it rarely forms ionic bonds with other non-metals.",
        "Catenation is carbon's ability to form long chains, branches and rings of carbon atoms bonded to one another.",
        "Diamond, graphite and fullerene are allotropes of carbon: the same element with different arrangements and therefore different properties.",
        "A homologous series is a family with the same functional group whose successive members differ by CH₂, a mass difference of 14 u.",
        "Isomers have the same molecular formula but different structural formulae, so they can have different physical and chemical properties.",
        "Ethanol is an alcohol that burns and reacts with sodium; ethanoic acid is a weak carboxylic acid that reacts with bases, carbonates and alcohols.",
        "Soap molecules form micelles: the hydrocarbon tails dissolve in grease while the ionic heads remain in water, allowing dirt to be washed away.",
      ],
      formulas: [
        { name: "Alkanes", formula: "CₙH₂ₙ₊₂", note: "Saturated; ethane is C₂H₆." },
        { name: "Alkenes", formula: "CₙH₂ₙ", note: "One C=C double bond; ethene is C₂H₄." },
        { name: "Alkynes", formula: "CₙH₂ₙ₋₂", note: "One C≡C triple bond; ethyne is C₂H₂." },
        { name: "Combustion of ethanol", formula: "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O", note: "A clean blue flame when the supply of air is sufficient." },
        { name: "Esterification", formula: "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O", note: "Concentrated H₂SO₄ catalyses the reaction; ethyl ethanoate has a sweet smell." },
        { name: "Ethanoic acid and sodium hydroxide", formula: "CH₃COOH + NaOH → CH₃COONa + H₂O", note: "A neutralisation giving sodium ethanoate." },
        { name: "Ethanoic acid and baking soda", formula: "CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂", note: "Carbon dioxide is released; this distinguishes the acid from ethanol." },
      ],
      branches: [
        { title: "Bonding and structures", leaves: ["Tetravalency", "Catenation", "Covalent bonds", "Allotropes: diamond, graphite, C₆₀"] },
        { title: "Families and naming", leaves: ["Homologous series", "Functional groups", "IUPAC names", "Isomers"] },
        { title: "Ethanol and ethanoic acid", leaves: ["Combustion", "Oxidation to the acid", "Esterification", "Reactions with bases and carbonates"] },
        { title: "Soaps and detergents", leaves: ["Micelle formation", "Cleansing action", "Hard-water scum", "Biodegradability"] },
      ],
      examTips: [
        "Check that every carbon has exactly four bonds before naming or drawing a structure; a missing hydrogen is the commonest error.",
        "For a homologous series, state both conditions: the same functional group and a CH₂ difference between successive members.",
        "In a micelle diagram, draw the hydrocarbon tails pointing into the oil droplet and the ionic heads pointing out into the water.",
      ],
      shortNotes: [
        {
          heading: "Functional groups",
          points: [
            "Alcohol: −OH, as in ethanol C₂H₅OH.",
            "Aldehyde: −CHO, as in ethanal CH₃CHO; ketone: −CO−, as in propanone CH₃COCH₃.",
            "Carboxylic acid: −COOH, as in ethanoic acid CH₃COOH; ester: −COO−, as in ethyl ethanoate CH₃COOC₂H₅.",
          ],
        },
        {
          heading: "Ethanol versus ethanoic acid",
          points: [
            "Ethanol is neutral and burns with a blue flame; ethanoic acid turns blue litmus red.",
            "Ethanoic acid reacts with sodium bicarbonate to give carbon dioxide; ethanol does not.",
            "Ethanol reacts with sodium metal to give hydrogen; ethanoic acid also reacts, but its litmus and carbonate tests are the simple identifiers.",
          ],
        },
        {
          heading: "Soap in hard water",
          points: [
            "Soap is a sodium or potassium salt of a long-chain fatty acid.",
            "Ca²⁺ and Mg²⁺ ions in hard water form insoluble calcium and magnesium soaps, seen as scum.",
            "Detergents are less affected by hard water because their calcium and magnesium salts are soluble.",
          ],
        },
      ],
      diagrams: [
        {
          name: "carbon-structures",
          caption: "Diamond, graphite and fullerene: three allotropes of carbon",
          note: "Diamond is a rigid three-dimensional network; graphite is layered; C₆₀ is a closed cage.",
        },
        {
          name: "covalent-bond",
          caption: "Covalent bonding by shared electron pairs, illustrated with methane",
          note: "Each shared pair is one single bond; carbon shares four pairs in methane.",
        },
      ],
    },
    concepts: [
      {
        id: "10-carbon-bonding",
        title: "Carbon bonding, allotropes and isomers",
        outcome: "Explain tetravalency, catenation and the structures that make carbon compounds so varied.",
        why: "The bonding model explains both the huge number of carbon compounds and the striking property differences between diamond and graphite.",
        minutes: 14,
        misconceptions: [
          ["Carbon compounds are ionic because carbon is a non-metal.", "Carbon usually shares electrons, so its compounds are covalent."],
          ["Diamond and graphite have different chemical formulae.", "Both are allotropes of carbon with formula C; only the arrangement of atoms differs."],
        ],
        worked: {
          problem: "How many covalent bonds are present in one molecule of propane, C₃H₈?",
          steps: [
            "Propane has three carbon atoms in a chain: C–C–C.",
            "Two C–C single bonds join the three carbon atoms.",
            "Each carbon also bonds to enough hydrogen atoms to reach four bonds: the end carbons have three H each and the middle carbon has two H.",
            "C–H bonds: 3 + 2 + 3 = 8. Total bonds = 2 C–C + 8 C–H = 10.",
          ],
          answer: "10 covalent bonds (2 C–C and 8 C–H)",
        },
        quick: [
          quick("The valency of carbon is", "4", ["2", "3", "1"], "Carbon has four valence electrons.", "Carbon needs four more electrons to complete its octet, so it forms four covalent bonds."),
          quick("Diamond is extremely hard because", "each carbon is tetrahedrally bonded to four others in a rigid three-dimensional network", ["it contains free electrons", "its layers slide over one another", "it contains ionic bonds"], "Think about the arrangement, not just the element.", "Every carbon in diamond is part of a continuous tetrahedral network, so the whole crystal resists deformation."),
          quick("Graphite conducts electricity because", "it has delocalised electrons between its layers", ["it contains ions", "it is a metal", "it has no covalent bonds"], "One electron per carbon is not used in sigma bonding.", "The delocalised electrons can move along the layers, carrying current."),
          quick("The number of structural isomers of butane, C₄H₁₀, is", "2", ["1", "3", "4"], "One is a straight chain; the other is branched.", "Butane exists as n-butane and 2-methylpropane, giving two structural isomers."),
          quick("C₆₀ is called", "buckminsterfullerene", ["graphite", "diamond", "carborundum"], "The molecule looks like a football.", "C₆₀ is a closed cage of sixty carbon atoms, named buckminsterfullerene after the geodesic dome."),
        ],
      },
      {
        id: "10-carbon-homologous",
        title: "Homologous series and functional groups",
        outcome: "Identify functional groups, name members and recognise members of the same homologous series.",
        why: "Naming and classification questions are almost guaranteed, and functional groups predict the reactions in the next concept.",
        minutes: 14,
        misconceptions: [
          ["Successive homologues differ by CH₄.", "They differ by CH₂, a mass difference of 14 u."],
          ["All compounds with the same molecular formula have the same structure.", "Isomers share a molecular formula but differ in the arrangement of atoms."],
        ],
        worked: {
          problem: "Identify the functional group in CH₃CH₂COOH, give its IUPAC name and write the formula of the next member of the series.",
          steps: [
            "The −COOH group at the end of the chain is the carboxylic acid functional group.",
            "The chain has three carbon atoms, so the parent acid is propanoic acid.",
            "The next member has one more CH₂, giving four carbon atoms: butanoic acid, CH₃CH₂CH₂COOH.",
          ],
          answer: "Carboxylic acid; propanoic acid; next member is butanoic acid, CH₃CH₂CH₂COOH.",
        },
        quick: [
          quick("Successive members of a homologous series differ by", "CH₂", ["CH₄", "C₂H₂", "O₂"], "The mass difference is 14 u.", "Adding CH₂ increases the carbon count by one and the hydrogen count by two."),
          quick("The functional group in CH₃CHO is", "aldehyde", ["ketone", "alcohol", "carboxylic acid"], "The −CHO group sits at the end of the chain.", "A terminal −CHO group defines an aldehyde; CH₃CHO is ethanal."),
          quick("The general formula of alkynes is", "CₙH₂ₙ₋₂", ["CₙH₂ₙ", "CₙH₂ₙ₊₂", "CₙH₂ₙ₊₁"], "They contain a triple bond.", "Each triple bond removes four hydrogen atoms compared with the corresponding alkane."),
          quick("CH₃COCH₃ is", "propanone", ["propanal", "propanoic acid", "propan-1-ol"], "The carbonyl group is between two carbon atoms.", "A ketone with three carbon atoms is propanone, commonly called acetone."),
          quick("Which compound is an isomer of butane, C₄H₁₀?", "2-methylpropane", ["but-1-ene", "propane", "pentane"], "An isomer must have the same molecular formula.", "2-methylpropane also has four carbon atoms and ten hydrogen atoms, but a branched structure."),
        ],
      },
      {
        id: "10-carbon-ethanol",
        title: "Ethanol, ethanoic acid and soaps",
        outcome: "Describe the characteristic reactions of ethanol and ethanoic acid and explain the cleansing action of soap.",
        why: "These reactions connect organic chemistry to fuels, food, medicines and everyday cleaning.",
        minutes: 15,
        misconceptions: [
          ["Ethanoic acid is a strong acid.", "It is a weak acid and ionises only partly in water."],
          ["Soap works better in hard water.", "Hard water forms insoluble scum with soap, so detergents are preferred there."],
        ],
        worked: {
          problem: "30 g of ethanoic acid reacts completely with excess sodium hydroxide. Calculate the mass of sodium ethanoate formed. (C = 12, H = 1, O = 16, Na = 23)",
          steps: [
            "Molar mass of CH₃COOH = 12 + 3 × 1 + 12 + 2 × 16 + 1 = 60 g/mol.",
            "Moles of acid = 30 / 60 = 0.5 mol.",
            "The equation is CH₃COOH + NaOH → CH₃COONa + H₂O, so 1 mol acid gives 1 mol salt.",
            "Molar mass of CH₃COONa = 12 + 3 + 12 + 2 × 16 + 23 = 82 g/mol.",
            "Mass of salt = 0.5 × 82 = 41 g.",
          ],
          answer: "41 g of sodium ethanoate",
        },
        quick: [
          quick("Ethanol reacts with sodium metal to give", "sodium ethoxide and hydrogen", ["sodium ethanoate and hydrogen", "ethene and water", "ethanoic acid and hydrogen"], "Sodium replaces the hydrogen of the −OH group.", "2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂; sodium ethoxide and hydrogen are formed."),
          quick("Ethanoic acid reacts with sodium bicarbonate to give", "carbon dioxide", ["hydrogen", "oxygen", "chlorine"], "This is the test that distinguishes it from ethanol.", "The acid releases CO₂ from the bicarbonate, and the gas turns limewater milky."),
          quick("Esterification produces", "an ester and water", ["an ester and hydrogen", "an alcohol and carbon dioxide", "a salt and hydrogen"], "An acid and an alcohol react together.", "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O; concentrated H₂SO₄ catalyses the reaction."),
          quick("In a soap micelle in water, the hydrocarbon tails point", "inwards, away from water", ["outwards, into water", "randomly in all directions", "towards the ionic heads"], "The tails are hydrophobic.", "The non-polar tails gather in the oil or grease, while the ionic heads remain in contact with water."),
          quick("Soap forms scum in hard water because", "calcium and magnesium ions form insoluble soaps", ["hard water is acidic", "soap dissolves too quickly", "hard water contains only chloride ions"], "Hard water contains Ca²⁺ and Mg²⁺.", "These ions replace sodium or potassium in the soap and produce an insoluble precipitate, seen as scum."),
        ],
      },
    ],
  },
];
