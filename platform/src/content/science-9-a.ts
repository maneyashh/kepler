import { quick, type ScienceChapterSpec } from "./science-utils";

/** Class 9 Science: matter, atoms, the cell and tissues. */
export const science9A: ScienceChapterSpec[] = [
  {
    id: "9-matter-surroundings",
    no: 1,
    title: "Matter in Our Surroundings",
    subject: "chemistry",
    blurb: "Particles, states, latent heat and the everyday physics of change.",
    weightage: 9,
    study: {
      overview: [
        "Everything around you is matter, and matter is made of tiny particles with spaces between them. The chapter uses that one picture to explain solids, liquids, gases, diffusion, evaporation and the strange fact that ice can cool a drink while it melts.",
        "Board questions reward precise vocabulary: fusion, vaporisation, sublimation, latent heat and the difference between boiling and evaporation. Learn the particle story, then attach the correct word to each change.",
      ],
      keyIdeas: [
        "Particles of matter have space between them and are in constant random motion.",
        "Solids have fixed shape and volume; liquids have fixed volume but take the shape of the container; gases fill any container.",
        "Change of state happens at a fixed temperature for a pure substance at a given pressure.",
        "Latent heat changes the arrangement of particles without changing the temperature.",
        "Evaporation happens at the surface at any temperature and causes cooling.",
      ],
      formulas: [
        { name: "Kelvin conversion", formula: "K = °C + 273", note: "373 K = 100 °C, 273 K = 0 °C." },
        { name: "Celsius conversion", formula: "°C = K − 273" },
        { name: "Density", formula: "density = mass / volume", note: "Solids are usually denser than liquids, and gases are least dense." },
        { name: "Latent heat", formula: "Q = mL", note: "m is mass and L is the specific latent heat." },
        { name: "Latent heat of fusion of ice", formula: "3.34 × 10⁵ J/kg" },
        { name: "Latent heat of vaporisation of water", formula: "22.6 × 10⁵ J/kg" },
      ],
      branches: [
        { title: "Particle model", leaves: ["Tiny particles", "Spaces between particles", "Random motion", "Attraction between particles"] },
        { title: "Three states", leaves: ["Solid: fixed shape and volume", "Liquid: fixed volume, flowing shape", "Gas: fills the container", "Compressibility order"] },
        { title: "Interconversion", leaves: ["Melting and freezing", "Boiling and condensation", "Sublimation", "Effect of pressure"] },
        { title: "Thermal effects", leaves: ["Latent heat of fusion", "Latent heat of vaporisation", "Evaporation and cooling", "Factors affecting evaporation"] },
      ],
      examTips: [
        "When asked why a solid has a fixed shape, mention both the strong attraction and the fixed positions of particles.",
        "Do not say that temperature rises during melting. At the melting point, heat is used to break the arrangement, not to raise temperature.",
        "For evaporation questions, name the factor and explain the effect on escaping particles.",
      ],
      shortNotes: [
        {
          heading: "States of matter in one line each",
          points: [
            "Solid: definite shape and volume; particles vibrate about fixed mean positions.",
            "Liquid: definite volume, no definite shape; particles can slide past one another.",
            "Gas: no definite shape or volume; particles are far apart and move rapidly.",
          ],
        },
        {
          heading: "Changes to memorise",
          points: [
            "Solid → liquid: melting or fusion. Liquid → solid: freezing.",
            "Liquid → gas: vaporisation. Gas → liquid: condensation.",
            "Solid → gas directly: sublimation, e.g. camphor, dry ice, iodine.",
          ],
        },
        {
          heading: "Why evaporation cools",
          points: [
            "The fastest surface particles escape, so the average energy of the remaining liquid falls.",
            "Higher temperature, larger surface area and stronger wind increase evaporation.",
            "High humidity slows evaporation because the air already holds much water vapour.",
          ],
        },
      ],
      diagrams: [
        {
          name: "states-of-matter",
          caption: "Particle arrangement in a solid, a liquid and a gas",
          note: "Draw the spacing and motion arrows, then label compressibility and shape.",
        },
      ],
    },
    concepts: [
      {
        id: "9-matter-states",
        title: "Particles and the three states",
        outcome: "Explain the properties of solids, liquids and gases using the particle model.",
        why: "The particle model is the foundation for diffusion, latent heat and every later chapter on matter.",
        minutes: 12,
        misconceptions: [
          ["Particles in a solid do not move.", "They vibrate about fixed positions; the positions are fixed, not the particles."],
          ["Gases have no mass.", "Gases have mass; they simply spread out to fill the container."],
        ],
        worked: {
          problem: "Why does a gas fill the whole container while a solid keeps its shape?",
          steps: [
            "In a gas, the attraction between particles is very weak and the spaces are large.",
            "Particles move rapidly in all directions and collide with the walls.",
            "In a solid, particles are close together and strongly attracted, so they only vibrate about fixed positions.",
          ],
          answer: "Gas particles are free to move throughout the container; solid particles are held in fixed positions.",
        },
        quick: [
          quick("Which state of matter has a definite volume but no definite shape?", "Liquid", ["Solid", "Gas", "Plasma"], "It takes the shape of its container but is not easily compressed.", "A liquid has fixed volume because particles are still close, but the particles can slide, so the shape changes."),
          quick("The direct change of a solid into a gas is called", "Sublimation", ["Evaporation", "Condensation", "Fusion"], "Think of camphor or dry ice disappearing without a wet stage.", "Sublimation is a solid-to-gas change without passing through the liquid state."),
          quick("Which state is most easily compressed?", "Gas", ["Solid", "Liquid", "All are equally compressible"], "Compressibility depends on the empty space between particles.", "Gases have the largest spaces between particles, so they can be squeezed the most."),
          quick("In a solid, particles are best described as", "vibrating about fixed positions", ["moving freely in all directions", "sliding past one another", "stationary and unable to move"], "The solid keeps its shape, but its particles are not frozen.", "Solid particles vibrate about fixed mean positions; the strong attraction keeps the shape."),
          quick("Which property is shared by liquids and gases but not by solids?", "They can flow", ["They have a fixed volume", "They have a fixed shape", "They are highly compressible"], "Think about what happens when you pour a liquid.", "Both liquids and gases flow because their particles can move past one another; only gases are highly compressible."),
        ],
      },
      {
        id: "9-matter-latent",
        title: "Melting, boiling and latent heat",
        outcome: "Use latent heat to explain why temperature stays constant during a change of state.",
        why: "Board questions often ask why ice at 0 °C can cool water even though the ice is not getting colder.",
        minutes: 14,
        misconceptions: [
          ["Temperature rises continuously while ice melts.", "At 0 °C the supplied heat is used as latent heat to break the solid arrangement."],
          ["Boiling and evaporation are the same.", "Boiling occurs throughout the liquid at a fixed temperature; evaporation occurs at the surface at any temperature."],
        ],
        worked: {
          problem: "Calculate the heat needed to melt 0.5 kg of ice at 0 °C. (L = 3.34 × 10⁵ J/kg)",
          steps: [
            "The ice is already at its melting point, so no sensible heat is needed.",
            "Use Q = mL.",
            "Q = 0.5 × 3.34 × 10⁵ = 1.67 × 10⁵ J.",
          ],
          answer: "1.67 × 10⁵ J",
        },
        quick: [
          quick("The heat required to change 1 kg of a liquid into vapour at its boiling point is called", "latent heat of vaporisation", ["latent heat of fusion", "specific heat capacity", "heat of solution"], "The word describes the liquid-to-gas change.", "Latent heat of vaporisation is absorbed without a temperature change during boiling."),
          quick("During melting, the temperature of a pure substance", "stays constant", ["rises steadily", "falls steadily", "first rises then falls"], "The heat is doing work against the particle arrangement.", "At the melting point, supplied energy breaks the solid structure instead of raising kinetic energy."),
          quick("Evaporation causes cooling because", "the escaping particles carry away energy", ["the liquid gains heat from the container", "the remaining particles slow down without losing energy", "the liquid becomes a solid"], "Think about which particles escape.", "The most energetic particles leave, lowering the average energy of the remaining liquid."),
          quick("Which factor does NOT increase the rate of evaporation?", "Higher humidity", ["Higher temperature", "Larger surface area", "Stronger wind"], "Humidity is about how much vapour is already in the air.", "High humidity reduces the net loss of vapour, so evaporation slows."),
          quick("Water boils at 373 K. Its boiling point in °C is", "100 °C", ["0 °C", "273 °C", "373 °C"], "Subtract 273 from the Kelvin value.", "373 − 273 = 100 °C."),
        ],
      },
      {
        id: "9-matter-diffusion",
        title: "Diffusion and the evidence for particles",
        outcome: "Use diffusion to explain everyday evidence that matter is particulate.",
        why: "Diffusion questions test whether you can connect an observation to the particle model rather than simply name the process.",
        minutes: 10,
        misconceptions: [
          ["Diffusion needs stirring.", "Stirring speeds it up, but random particle motion causes diffusion even without stirring."],
          ["Diffusion happens only in gases.", "It happens in liquids and solids too, though much more slowly."],
        ],
        worked: {
          problem: "Why does the smell of hot food reach you faster than the smell of cold food?",
          steps: [
            "Smell travels by diffusion of vapour particles through the air.",
            "At a higher temperature, particles have more kinetic energy and move faster.",
            "Faster random motion spreads the vapour more quickly.",
          ],
          answer: "Hot food produces faster-moving vapour particles, so diffusion is quicker.",
        },
        quick: [
          quick("Diffusion is fastest in", "gases", ["solids", "liquids", "all states equally"], "Particles need space and freedom to move.", "Gas particles have the greatest freedom of movement, so they mix fastest."),
          quick("The spreading of ink through water without stirring is evidence that", "particles are in constant random motion", ["water is a compound", "ink is denser than water", "water molecules are stationary"], "The ink moves even when nothing stirs the water.", "Random motion of water and ink particles carries the ink through the liquid."),
          quick("On heating a substance, its particles", "move faster and the spaces between them increase", ["become smaller", "stop moving", "lose all attraction instantly"], "Temperature is a measure of average particle energy.", "Heating increases kinetic energy, so particles vibrate or move faster and push slightly farther apart."),
          quick("Which observation does NOT support the particle model?", "A continuous solid has no empty spaces anywhere", ["A gas can be compressed", "Ink spreads through water", "A crystal dissolves in water"], "Look for the statement that denies gaps between particles.", "The particle model assumes spaces between particles; a perfectly continuous solid contradicts it."),
          quick("Diffusion in solids is very slow mainly because", "particles are closely packed and have little freedom to move", ["solid particles do not move at all", "solids have no particles", "solid particles are larger"], "Compare the freedom of motion in a solid with that in a gas.", "Close packing restricts movement, so particles mix very slowly even though they still vibrate."),
        ],
      },
    ],
  },
  {
    id: "9-matter-pure",
    no: 2,
    title: "Is Matter Around Us Pure?",
    subject: "chemistry",
    blurb: "Mixtures, solutions, separation techniques and the meaning of pure.",
    weightage: 7,
    study: {
      overview: [
        "Most materials around us are mixtures. This chapter teaches you to classify them, measure how concentrated they are, and choose a separation method from the physical difference you can exploit.",
        "The board favourite is a separation-flow question: given a mixture, name the technique and justify it. Learn the principle behind each method, not just its name.",
      ],
      keyIdeas: [
        "A mixture contains two or more substances that keep their own properties and can be separated physically.",
        "A solution is a homogeneous mixture of solute and solvent.",
        "Concentration can be expressed as mass percentage or mass by volume percentage.",
        "Filtration, evaporation, distillation, centrifugation and chromatography separate by different physical properties.",
        "A colloid has particles large enough to scatter light but small enough to stay suspended.",
      ],
      formulas: [
        { name: "Mass percentage", formula: "(mass of solute / mass of solution) × 100" },
        { name: "Mass by volume percentage", formula: "(mass of solute / volume of solution) × 100" },
        { name: "Dilution relation", formula: "C₁V₁ = C₂V₂", note: "Use the same concentration units on both sides." },
        { name: "Solubility", formula: "grams of solute per 100 g of solvent at a given temperature" },
        { name: "Tyndall effect", formula: "Colloidal particles scatter a beam of light" },
      ],
      branches: [
        { title: "Classification", leaves: ["Pure substance", "Mixture", "Homogeneous", "Heterogeneous"] },
        { title: "Solutions", leaves: ["Solute and solvent", "Concentration", "Dilute and concentrated", "Solubility"] },
        { title: "Separation", leaves: ["Filtration", "Evaporation", "Distillation", "Chromatography"] },
        { title: "Special mixtures", leaves: ["Colloid", "Suspension", "Tyndall effect", "Centrifugation"] },
      ],
      examTips: [
        "For a separation question, state the property used: particle size, boiling point, density or solubility.",
        "Distillation separates a volatile liquid from a non-volatile solute; fractional distillation separates liquids with close boiling points.",
        "Do not call a colloid a solution. It is homogeneous-looking but scatter light.",
      ],
      shortNotes: [
        {
          heading: "Mixture or pure substance?",
          points: [
            "A pure substance has a fixed composition and a sharp melting or boiling point.",
            "A mixture can be separated by physical methods and its composition can vary.",
            "Air is a mixture; water is a compound; steel is a mixture (alloy).",
          ],
        },
        {
          heading: "Choose the method",
          points: [
            "Insoluble solid in liquid: filtration.",
            "Dissolved solid in liquid: evaporation or crystallisation.",
            "Two liquids with different boiling points: distillation.",
            "Dyes in ink: chromatography.",
          ],
        },
        {
          heading: "Colloid check",
          points: [
            "Colloidal particles are 1–1000 nm and do not settle on standing.",
            "They scatter light — the Tyndall effect.",
            "Milk, fog and paint are colloids; sand in water is a suspension.",
          ],
        },
      ],
      diagrams: [
        {
          name: "distillation",
          caption: "Simple distillation: solution, condenser and collected distillate",
          note: "Label the thermometer, round-bottom flask, condenser and receiver.",
        },
      ],
    },
    concepts: [
      {
        id: "9-pure-mixtures",
        title: "Mixtures, solutions and concentration",
        outcome: "Classify a sample and calculate the concentration of a solution.",
        why: "Concentration calculations appear in practical chemistry and in board numericals.",
        minutes: 12,
        misconceptions: [
          ["A clear liquid is always pure.", "A solution can be clear and still contain dissolved solute."],
          ["All mixtures are heterogeneous.", "Solutions and alloys are homogeneous mixtures."],
        ],
        worked: {
          problem: "12 g of salt is dissolved in 108 g of water. Find the mass percentage of salt.",
          steps: [
            "Mass of solution = 12 + 108 = 120 g.",
            "Mass percentage = (12 / 120) × 100.",
            "12/120 = 0.1, so the percentage is 10%.",
          ],
          answer: "10%",
        },
        quick: [
          quick("A solution is a", "homogeneous mixture", ["heterogeneous mixture", "compound", "element"], "The components are mixed uniformly at the particle level.", "A solution has a uniform composition throughout, so it is homogeneous."),
          quick("In a sugar solution, sugar is the", "solute", ["solvent", "solution", "suspension"], "The component present in the smaller amount is usually the solute.", "Sugar is dissolved in water, so sugar is the solute and water the solvent."),
          quick("If 20 g of solute is dissolved in 80 g of solution, the mass percentage is", "25%", ["20%", "80%", "40%"], "Divide solute mass by total solution mass, not solvent mass.", "20/80 × 100 = 25%."),
          quick("Which is a homogeneous mixture?", "Salt water", ["Sand and water", "Oil and water", "Mud"], "Look for a mixture with no visible boundaries.", "Salt dissolves completely, giving a uniform mixture."),
          quick("Solubility of a solid usually increases with", "increase in temperature", ["decrease in temperature", "increase in pressure only", "adding more undissolved solid"], "Think about sugar dissolving faster in hot water.", "For most solids, higher temperature increases solubility."),
        ],
      },
      {
        id: "9-pure-separation",
        title: "Separation techniques",
        outcome: "Select and justify a separation method for a given mixture.",
        why: "This is the chapter's most common application question, and the reasoning carries the marks.",
        minutes: 13,
        misconceptions: [
          ["Evaporation recovers both components.", "Evaporation loses the liquid; distillation recovers both."],
          ["Filtration separates dissolved salt.", "Salt passes through filter paper because its particles are too small."],
        ],
        worked: {
          problem: "How would you separate a mixture of sand and common salt?",
          steps: [
            "Add water and stir. Salt dissolves; sand does not.",
            "Filter. Sand remains on the filter paper as the residue and salt water passes through as the filtrate.",
            "Evaporate the filtrate to recover salt.",
          ],
          answer: "Dissolve, filter, then evaporate the filtrate.",
        },
        quick: [
          quick("Which method separates an insoluble solid from a liquid?", "Filtration", ["Distillation", "Evaporation", "Chromatography"], "The solid must be trapped while the liquid passes through.", "Filter paper traps insoluble particles and lets the liquid through."),
          quick("To recover both water and a dissolved salt, the best method is", "distillation", ["filtration", "evaporation to dryness", "sedimentation"], "You need to collect the liquid as well as the solid.", "Distillation evaporates the water and condenses it, leaving the salt behind."),
          quick("Chromatography separates substances on the basis of", "different rates of movement in a solvent", ["different boiling points", "particle size only", "magnetic attraction"], "Think about colours climbing a paper strip.", "Components move at different speeds with the solvent, so they separate into bands."),
          quick("A centrifuge is most useful for", "separating fine suspended particles from a liquid", ["separating two gases", "breaking chemical bonds", "purifying a solid by melting"], "It spins the mixture at high speed.", "Denser particles are forced to the bottom, leaving a clearer liquid."),
          quick("Which technique is best for separating two liquids with close boiling points?", "Fractional distillation", ["Simple filtration", "Decantation", "Sublimation"], "Repeated vaporisation and condensation improves separation.", "A fractionating column gives repeated condensation, separating liquids with similar boiling points."),
        ],
      },
      {
        id: "9-pure-colloids",
        title: "Colloids, suspensions and pure substances",
        outcome: "Distinguish solutions, colloids and suspensions using particle size and light scattering.",
        why: "The Tyndall effect is a standard one-mark application, and the distinction prevents misclassification.",
        minutes: 10,
        misconceptions: [
          ["Milk is a solution.", "Milk is a colloid; its fat and protein particles scatter light."],
          ["A suspension stays mixed forever.", "Suspensions settle on standing and can be separated by filtration."],
        ],
        worked: {
          problem: "A beam of light is visible as it passes through milk but not through salt water. Explain.",
          steps: [
            "Milk contains colloidal particles large enough to scatter light.",
            "Salt water has dissolved ions and molecules too small to scatter visible light appreciably.",
            "The visible beam in milk is the Tyndall effect.",
          ],
          answer: "Milk is a colloid and shows the Tyndall effect; salt water is a true solution.",
        },
        quick: [
          quick("Which shows the Tyndall effect?", "Fog", ["Salt solution", "Distilled water", "Copper sulphate solution"], "Look for a mixture with large suspended particles.", "Fog contains colloidal water droplets that scatter light."),
          quick("Colloidal particles are usually", "1 nm to 1000 nm", ["smaller than 1 nm", "larger than 1 mm", "exactly 1 cm"], "They are bigger than molecules but too small to settle quickly.", "Colloidal particles lie between true-solution particles and suspension particles in size."),
          quick("A suspension differs from a colloid because a suspension", "settles on standing", ["is always transparent", "cannot be filtered", "has particles smaller than molecules"], "Think about muddy water left overnight.", "Gravity makes larger suspended particles settle."),
          quick("Which is a pure substance?", "Distilled water", ["Air", "Milk", "Steel"], "A pure substance has a fixed composition.", "Distilled water contains only H₂O molecules."),
          quick("An alloy such as brass is best described as", "a homogeneous mixture of metals", ["a compound of metals", "a heterogeneous mixture", "an element"], "The metals are mixed uniformly but not chemically combined in a fixed ratio.", "Brass is a solid solution of copper and zinc, so it is a homogeneous mixture."),
        ],
      },
    ],
  },
  {
    id: "9-atoms-molecules",
    no: 3,
    title: "Atoms and Molecules",
    subject: "chemistry",
    blurb: "Chemical laws, atomic mass, the mole and reading a formula like a chemist.",
    weightage: 8,
    study: {
      overview: [
        "Atoms are the smallest particles that take part in a chemical reaction. This chapter connects the invisible particle to the visible laboratory: laws of combination, atomic mass, molecular mass and the mole.",
        "The mole is the bridge between grams and particles. Once you can calculate molar mass, most numericals become one division.",
      ],
      keyIdeas: [
        "The law of conservation of mass says mass is neither created nor destroyed in a chemical reaction.",
        "A mole contains 6.022 × 10²³ particles (Avogadro's number).",
        "Molar mass in g/mol is numerically equal to the molecular mass in u.",
        "The number of moles n = given mass / molar mass.",
        "Percentage composition is the mass of an element in a compound divided by the molar mass, times 100.",
      ],
      formulas: [
        { name: "Moles from mass", formula: "n = m / M" },
        { name: "Particles from moles", formula: "N = n × 6.022 × 10²³" },
        { name: "Mass from moles", formula: "m = n × M" },
        { name: "Percentage composition", formula: "(mass of element / molar mass) × 100" },
        { name: "Avogadro's number", formula: "6.022 × 10²³ mol⁻¹" },
        { name: "Molar volume at STP", formula: "22.4 L/mol", note: "Use only when the question states STP." },
      ],
      branches: [
        { title: "Laws", leaves: ["Conservation of mass", "Definite proportions", "Multiple proportions", "Gay-Lussac's law"] },
        { title: "Atoms and molecules", leaves: ["Atomic mass unit", "Molecular mass", "Formula unit", "Ions"] },
        { title: "Mole", leaves: ["Avogadro's number", "Molar mass", "Moles from mass", "Moles from particles"] },
        { title: "Formulae", leaves: ["Chemical formula", "Valency", "Percentage composition", "Empirical formula"] },
      ],
      examTips: [
        "Write the formula and the molar mass before substituting numbers.",
        "Use 6.022 × 10²³, not 6.02 × 10²³, unless the question gives a rounded value.",
        "For percentage composition, use the total mass of that element in the formula, not just one atom.",
      ],
      shortNotes: [
        {
          heading: "The mole in three lines",
          points: [
            "1 mole = 6.022 × 10²³ particles.",
            "Molar mass of a substance is its formula mass in grams.",
            "n = m/M links mass to moles; multiply by Avogadro's number to count particles.",
          ],
        },
        {
          heading: "Molar masses worth knowing",
          points: [
            "H₂O = 18 g/mol; CO₂ = 44 g/mol; O₂ = 32 g/mol; NaCl = 58.5 g/mol.",
            "CaCO₃ = 100 g/mol; NaOH = 40 g/mol; H₂SO₄ = 98 g/mol.",
            "Use the periodic table values given in the paper, not remembered decimals.",
          ],
        },
        {
          heading: "Reading a formula",
          points: [
            "The subscript applies only to the atom just before it.",
            "Brackets multiply everything inside: Ca(OH)₂ has two O and two H.",
            "Water of crystallisation is part of the molar mass, e.g. CuSO₄·5H₂O.",
          ],
        },
      ],
      diagrams: [
        {
          name: "covalent-bond",
          caption: "A covalent bond: one shared pair holds the two atoms together.",
          note: "Count the electrons in the outer shells. Each atom contributes one electron to the shared pair.",
        },
        {
          name: "ionic-bond",
          caption: "An ionic bond: electron transfer creates oppositely charged ions.",
          note: "Sodium loses one electron and chlorine gains one; the resulting ions attract electrostatically.",
        },
      ],
    },
    concepts: [
      {
        id: "9-atoms-laws",
        title: "Laws of chemical combination",
        outcome: "Use the laws of conservation of mass and definite proportions to check a reaction.",
        why: "These laws explain why we balance equations and why a compound always has the same formula.",
        minutes: 10,
        misconceptions: [
          ["Mass disappears when a gas escapes.", "The gas has mass; it left the open container."],
          ["A compound can have any composition.", "A pure compound has a fixed mass ratio of its elements."],
        ],
        worked: {
          problem: "3 g of carbon reacts completely with 8 g of oxygen. What mass of carbon dioxide forms?",
          steps: [
            "The only product is CO₂, and it contains all the carbon and oxygen.",
            "By conservation of mass, mass of product = mass of reactants.",
            "3 + 8 = 11 g.",
          ],
          answer: "11 g",
        },
        quick: [
          quick("The law of conservation of mass states that", "mass is neither created nor destroyed in a chemical reaction", ["mass always increases", "mass always decreases", "only gases have mass"], "Think about a closed container before and after a reaction.", "The total mass of reactants equals the total mass of products in a closed system."),
          quick("Water always contains hydrogen and oxygen in the mass ratio", "1 : 8", ["2 : 1", "1 : 16", "8 : 1"], "Use the molar masses: H = 1, O = 16.", "2 g of hydrogen combines with 16 g of oxygen, giving 1 : 8."),
          quick("The law of definite proportions is also called the law of", "constant composition", ["multiple proportions", "conservation of mass", "gaseous volumes"], "It says a compound has a fixed composition by mass.", "A pure compound always contains the same elements in the same mass ratio."),
          quick("If 12 g of carbon burns completely in 32 g of oxygen, the mass of CO₂ formed is", "44 g", ["32 g", "12 g", "20 g"], "Use conservation of mass.", "12 + 32 = 44 g."),
          quick("Dalton's atomic theory could not explain", "the existence of isotopes", ["the law of conservation of mass", "the law of definite proportions", "atoms combining in whole-number ratios"], "Isotopes are atoms of the same element with different masses.", "Dalton treated all atoms of an element as identical, so isotopes were outside his model."),
        ],
      },
      {
        id: "9-atoms-mole",
        title: "Atomic mass and the mole",
        outcome: "Convert between mass, moles and number of particles.",
        why: "The mole is the single most useful calculation tool in chemistry.",
        minutes: 15,
        misconceptions: [
          ["One mole always has a mass of 1 g.", "One mole has a mass equal to the molar mass in grams."],
          ["Molecular mass and molar mass have the same unit.", "Molecular mass is in u; molar mass is in g/mol."],
        ],
        worked: {
          problem: "Find the number of moles in 88 g of CO₂. (C = 12, O = 16)",
          steps: [
            "Molar mass of CO₂ = 12 + 2 × 16 = 44 g/mol.",
            "n = m / M = 88 / 44.",
            "n = 2 mol.",
          ],
          answer: "2 mol",
        },
        quick: [
          quick("The number of particles in one mole is", "6.022 × 10²³", ["6.022 × 10²²", "3.011 × 10²³", "1.0 × 10²³"], "This is Avogadro's number.", "One mole contains 6.022 × 10²³ particles."),
          quick("The molar mass of CO₂ is", "44 g/mol", ["28 g/mol", "32 g/mol", "12 g/mol"], "Add one carbon and two oxygens.", "12 + 16 + 16 = 44 g/mol."),
          quick("How many moles are in 36 g of water? (H = 1, O = 16)", "2 mol", ["1 mol", "18 mol", "36 mol"], "Find the molar mass of water first.", "M(H₂O) = 18 g/mol, so 36/18 = 2 mol."),
          quick("The mass of 0.5 mol of NaCl is (Na = 23, Cl = 35.5)", "29.25 g", ["58.5 g", "23 g", "35.5 g"], "Multiply moles by molar mass.", "M(NaCl) = 58.5 g/mol, so 0.5 × 58.5 = 29.25 g."),
          quick("Molecular mass is expressed in", "unified mass units (u)", ["grams", "moles", "litres"], "It is a relative mass on the atomic scale.", "Molecular mass compares a molecule with 1/12 of a carbon-12 atom and is measured in u."),
        ],
      },
      {
        id: "9-atoms-formula",
        title: "Formulae and percentage composition",
        outcome: "Write a formula from valencies and calculate the percentage of an element.",
        why: "Formula writing and composition calculations appear in both objective and numerical questions.",
        minutes: 12,
        misconceptions: [
          ["The subscript multiplies the whole formula.", "Only the symbol immediately before it is multiplied unless brackets are present."],
          ["Percentage composition uses the mass of one atom.", "Use the total mass of that element in one formula unit."],
        ],
        worked: {
          problem: "Find the percentage of oxygen in H₂SO₄. (H = 1, S = 32, O = 16)",
          steps: [
            "Molar mass = 2 × 1 + 32 + 4 × 16 = 98 g/mol.",
            "Total oxygen mass = 4 × 16 = 64 g.",
            "Percentage = (64 / 98) × 100 ≈ 65.3%.",
          ],
          answer: "About 65.3%",
        },
        quick: [
          quick("The formula of aluminium oxide, using Al³⁺ and O²⁻, is", "Al₂O₃", ["AlO", "Al₃O₂", "Al₂O"], "Criss-cross the valencies and simplify.", "Al³⁺ and O²⁻ give Al₂O₃ because the total positive and negative charges must balance."),
          quick("The percentage of nitrogen in NH₃ is about (N = 14, H = 1)", "82.4%", ["14%", "17.6%", "50%"], "Divide 14 by the molar mass 17.", "14/17 × 100 ≈ 82.4%."),
          quick("In Ca(OH)₂, the number of oxygen atoms is", "2", ["1", "3", "4"], "The bracket multiplies everything inside.", "Ca(OH)₂ contains two O and two H atoms."),
          quick("The formula unit of an ionic compound represents", "the simplest ratio of ions", ["one molecule in the gas phase", "one atom only", "one mole of electrons"], "Ionic compounds form a lattice, not separate molecules.", "A formula unit gives the simplest whole-number ratio of ions in the lattice."),
          quick("The valency of oxygen in most compounds is", "2", ["1", "3", "4"], "Oxygen needs two electrons to complete its outer shell.", "Oxygen typically gains or shares two electrons, giving valency 2."),
        ],
      },
    ],
  },
  {
    id: "9-structure-atom",
    no: 4,
    title: "Structure of the Atom",
    subject: "chemistry",
    blurb: "Electrons, protons, neutrons and the models that led to the modern atom.",
    weightage: 9,
    study: {
      overview: [
        "The atom is mostly empty space with a tiny, dense nucleus. This chapter traces how experiments forced that picture and then uses it to explain atomic number, isotopes and the periodic table.",
        "Board questions mix history with calculation: who proposed what, what Rutherford observed, and how many neutrons are in a given isotope.",
      ],
      keyIdeas: [
        "Protons and neutrons sit in the nucleus; electrons occupy shells around it.",
        "Atomic number Z = number of protons; mass number A = protons + neutrons.",
        "Isotopes have the same Z but different A; isobars have the same A but different Z.",
        "Electrons fill shells in the order 2, 8, 8 for the first twenty elements.",
        "Valency is determined by the number of electrons needed to complete the outermost shell.",
      ],
      formulas: [
        { name: "Mass number", formula: "A = Z + n" },
        { name: "Neutron count", formula: "n = A − Z" },
        { name: "Shell capacity", formula: "2n²", note: "The first three shells hold 2, 8 and 18 electrons in principle." },
        { name: "Electronic configuration", formula: "2, 8, 8 …" },
        { name: "Average atomic mass", formula: "Σ(isotope mass × fractional abundance)" },
      ],
      branches: [
        { title: "Subatomic particles", leaves: ["Electron", "Proton", "Neutron", "Charge and mass"] },
        { title: "Models", leaves: ["Thomson's plum pudding", "Rutherford's nucleus", "Bohr's shells", "Limitations"] },
        { title: "Atomic symbols", leaves: ["Atomic number", "Mass number", "Isotopes", "Isobars"] },
        { title: "Configuration", leaves: ["Shells", "Valence electrons", "Valency", "Stability"] },
      ],
      examTips: [
        "Write the symbol as ᴬZX with A at the top and Z at the bottom before calculating neutrons.",
        "Rutherford's gold-foil experiment: most alpha particles passed straight through, some deflected, a few bounced back.",
        "Do not confuse atomic number with mass number in isotope questions.",
      ],
      shortNotes: [
        {
          heading: "Particle table",
          points: [
            "Electron: charge −1, mass about 1/1836 u, outside the nucleus.",
            "Proton: charge +1, mass 1 u, inside the nucleus.",
            "Neutron: no charge, mass 1 u, inside the nucleus.",
          ],
        },
        {
          heading: "Rutherford in one line",
          points: [
            "Most space in an atom is empty.",
            "The centre is a tiny, dense, positively charged nucleus.",
            "Electrons revolve around the nucleus.",
          ],
        },
        {
          heading: "Isotopes and isobars",
          points: [
            "Isotopes: same Z, different A, e.g. ¹²C and ¹⁴C.",
            "Isobars: same A, different Z, e.g. ⁴⁰Ar and ⁴⁰Ca.",
            "Isotopes have the same chemical properties but slightly different masses.",
          ],
        },
      ],
      diagrams: [
        {
          name: "atom-structure",
          caption: "Bohr model of sodium: the electronic configuration is 2, 8, 1.",
          note: "Protons and neutrons sit in the nucleus; electrons occupy shells at increasing distance. The outermost electron determines the valency.",
        },
      ],
    },
    concepts: [
      {
        id: "9-atom-particles",
        title: "Subatomic particles and atomic models",
        outcome: "Describe the evidence that led from Thomson's model to Bohr's model.",
        why: "Model-history questions are easy marks once the experiment and conclusion are paired.",
        minutes: 12,
        misconceptions: [
          ["Electrons are inside the nucleus.", "Electrons occupy the space around the nucleus."],
          ["Rutherford's model explained stable orbits.", "It could not explain why revolving electrons do not lose energy; Bohr added quantised shells."],
        ],
        worked: {
          problem: "An atom has 11 protons, 12 neutrons and 11 electrons. Identify it and write its symbol.",
          steps: [
            "Atomic number Z = number of protons = 11, so the element is sodium.",
            "Mass number A = 11 + 12 = 23.",
            "The symbol is ²³₁₁Na.",
          ],
          answer: "Sodium, ²³₁₁Na",
        },
        quick: [
          quick("The particle with no charge is the", "neutron", ["electron", "proton", "alpha particle"], "It sits in the nucleus with the proton.", "The neutron is electrically neutral."),
          quick("Rutherford's gold-foil experiment showed that", "the atom has a small, dense, positive nucleus", ["electrons are inside the nucleus", "atoms are solid spheres", "the nucleus is negatively charged"], "Most alpha particles passed through, but a few bounced back.", "Large deflections implied a tiny, massive, positive centre."),
          quick("Thomson's model is often called the", "plum pudding model", ["planetary model", "shell model", "quantum model"], "The electrons are embedded like fruit in a pudding.", "Thomson imagined electrons scattered in a positive sphere."),
          quick("Which particle has a mass about 1/1836 u?", "Electron", ["Proton", "Neutron", "Alpha particle"], "It is the lightest subatomic particle.", "The electron is roughly 1/1836 the mass of a proton."),
          quick("Bohr improved on Rutherford's model by proposing that", "electrons revolve in fixed, quantised shells", ["the nucleus contains neutrons", "atoms are indivisible", "electrons are positively charged"], "He addressed the stability of the revolving electron.", "Bohr allowed only certain energy shells, so the atom does not collapse."),
        ],
      },
      {
        id: "9-atom-symbols",
        title: "Atomic number, mass number and isotopes",
        outcome: "Calculate neutrons and distinguish isotopes from isobars.",
        why: "These definitions are the language of nuclear chemistry and appear in every objective section.",
        minutes: 11,
        misconceptions: [
          ["Mass number is the same as atomic mass.", "Mass number counts protons and neutrons; atomic mass is a relative mass from the periodic table."],
          ["Isotopes have different chemical properties.", "They have the same electron configuration, so chemistry is nearly identical."],
        ],
        worked: {
          problem: "How many neutrons are in ³⁷₁₇Cl?",
          steps: [
            "The lower number is Z = 17 protons.",
            "The upper number is A = 37.",
            "Neutrons = A − Z = 37 − 17 = 20.",
          ],
          answer: "20 neutrons",
        },
        quick: [
          quick("The atomic number of an element equals the number of", "protons", ["neutrons", "protons plus neutrons", "electrons plus neutrons"], "It is the lower number in the symbol.", "Z counts protons and defines the element."),
          quick("Isotopes of an element have the same", "atomic number", ["mass number", "number of neutrons", "number of nucleons"], "They differ only in neutrons.", "Isotopes share Z but have different A."),
          quick("An atom with 19 protons and 20 neutrons has mass number", "39", ["19", "20", "58"], "Add protons and neutrons.", "19 + 20 = 39."),
          quick("Isobars have the same", "mass number", ["atomic number", "number of protons", "number of electrons"], "They are different elements with equal nucleon counts.", "Isobars share A but have different Z."),
          quick("The number of neutrons in ²³₁₁Na is", "12", ["11", "23", "34"], "Subtract the atomic number from the mass number.", "23 − 11 = 12."),
        ],
      },
      {
        id: "9-atom-config",
        title: "Electronic configuration and valency",
        outcome: "Write the shell configuration and predict the valency of the first twenty elements.",
        why: "Valency explains formula writing, ionic bonding and the layout of the periodic table.",
        minutes: 13,
        misconceptions: [
          ["The outermost shell can hold eight electrons for all shells.", "The first shell holds only two; the 2, 8, 8 pattern is for the first twenty elements."],
          ["Valency is always the number of valence electrons.", "For elements with five or more valence electrons, valency is often 8 minus that number."],
        ],
        worked: {
          problem: "Write the electronic configuration of magnesium (Z = 12) and state its valency.",
          steps: [
            "Fill the first shell with 2 electrons, leaving 10.",
            "The second shell takes 8, leaving 2.",
            "The third shell takes 2. Configuration: 2, 8, 2. It loses 2 electrons, so valency = 2.",
          ],
          answer: "2, 8, 2; valency 2",
        },
        quick: [
          quick("The maximum number of electrons in the first shell is", "2", ["8", "18", "32"], "Use 2n² with n = 1.", "2 × 1² = 2."),
          quick("Sodium (Z = 11) has the configuration", "2, 8, 1", ["2, 9", "2, 8, 2", "2, 8, 3"], "Fill shells in order and stop at 11 electrons.", "2 + 8 + 1 = 11."),
          quick("Chlorine (Z = 17) is most likely to", "gain one electron", ["lose one electron", "lose two electrons", "gain seven electrons"], "It has seven valence electrons.", "Gaining one electron completes the octet, giving valency 1."),
          quick("The valency of magnesium (2, 8, 2) is", "2", ["1", "6", "8"], "It loses the two outermost electrons.", "Losing two electrons leaves a stable 2, 8 arrangement."),
          quick("Noble gases are chemically unreactive because", "their outermost shells are complete", ["they have no electrons", "they have only one shell", "they lose electrons easily"], "Look at helium (2) and neon (2, 8).", "A complete valence shell is a stable configuration."),
        ],
      },
    ],
  },
  {
    id: "9-fundamental-unit",
    no: 5,
    title: "The Fundamental Unit of Life",
    subject: "biology",
    blurb: "Cells, organelles and the processes that keep a living unit alive.",
    weightage: 9,
    study: {
      overview: [
        "The cell is the smallest unit that can carry out all life processes. This chapter compares plant and animal cells, then links each organelle to a job you can describe in one sentence.",
        "Board questions often show a diagram and ask for labels, or give a function and ask for the organelle. Learn the diagram and the function together.",
      ],
      keyIdeas: [
        "All living organisms are made of cells; the cell is the structural and functional unit of life.",
        "The plasma membrane is selectively permeable and controls exchange with the environment.",
        "The nucleus contains DNA and controls cell activities.",
        "Mitochondria release energy as ATP; ribosomes make proteins; plastids carry out photosynthesis in plants.",
        "Plant cells have a cell wall, a large vacuole and plastids; animal cells do not have a cell wall.",
      ],
      formulas: [
        { name: "Magnification", formula: "magnification = image size / object size" },
        { name: "Osmosis", formula: "water moves from higher to lower water potential" },
        { name: "Photosynthesis", formula: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂" },
        { name: "Cell theory", formula: "All living things are made of cells" },
      ],
      branches: [
        { title: "Cell basics", leaves: ["Cell theory", "Prokaryotic", "Eukaryotic", "Unicellular and multicellular"] },
        { title: "Membrane and transport", leaves: ["Selective permeability", "Diffusion", "Osmosis", "Plasmolysis"] },
        { title: "Organelles", leaves: ["Nucleus", "Mitochondria", "Ribosomes", "Plastids"] },
        { title: "Plant vs animal", leaves: ["Cell wall", "Large vacuole", "Chloroplast", "Centriole"] },
      ],
      examTips: [
        "When labelling a cell diagram, draw straight label lines and write the function beside the name if space allows.",
        "For osmosis questions, state the direction of water movement and the reason.",
        "Do not say the cell wall is selectively permeable; the plasma membrane is.",
      ],
      shortNotes: [
        {
          heading: "Organelle jobs",
          points: [
            "Nucleus: stores DNA and controls activities.",
            "Mitochondrion: aerobic respiration and ATP release.",
            "Ribosome: protein synthesis.",
            "Golgi apparatus: packaging and secretion.",
            "Lysosome: digestion of waste and worn-out organelles.",
          ],
        },
        {
          heading: "Plant vs animal cell",
          points: [
            "Plant: cell wall, large central vacuole, chloroplasts.",
            "Animal: no cell wall, small vacuoles, centrioles.",
            "Both: plasma membrane, nucleus, mitochondria, ribosomes, endoplasmic reticulum.",
          ],
        },
        {
          heading: "Osmosis in one line",
          points: [
            "Water moves across a selectively permeable membrane from a dilute solution to a concentrated one.",
            "A plant cell in pure water becomes turgid; in strong salt solution it plasmolyses.",
            "Animal cells may burst in pure water because they lack a cell wall.",
          ],
        },
      ],
      diagrams: [
        {
          name: "plant-cell",
          caption: "Plant cell: cell wall, chloroplast, large vacuole and nucleus",
          note: "Be ready to label the cell wall, plasma membrane, chloroplast, vacuole and nucleus.",
        },
        {
          name: "animal-cell",
          caption: "Animal cell: plasma membrane, nucleus, mitochondria and ribosomes",
          note: "Notice what is missing: no cell wall, no chloroplast, no large central vacuole.",
        },
      ],
    },
    concepts: [
      {
        id: "9-cell-basics",
        title: "The cell and its boundaries",
        outcome: "Explain why the cell is the basic unit of life and how the membrane controls exchange.",
        why: "Every organelle question assumes you understand the boundary between the cell and its environment.",
        minutes: 12,
        misconceptions: [
          ["The cell wall controls what enters the cell.", "The plasma membrane is selectively permeable; the wall is mainly structural."],
          ["Prokaryotes have no genetic material.", "They have DNA, but it is not enclosed in a nucleus."],
        ],
        worked: {
          problem: "Why does a raisin swell when placed in water?",
          steps: [
            "The raisin has a lower water concentration inside than the surrounding pure water.",
            "Water moves in through the selectively permeable membrane by osmosis.",
            "The cell gains water and becomes turgid, so the raisin swells.",
          ],
          answer: "Water enters by osmosis and the cells become turgid.",
        },
        quick: [
          quick("The structural and functional unit of life is the", "cell", ["tissue", "organ", "organelle"], "It is the smallest unit that can carry out life processes.", "The cell can perform all the basic functions of life."),
          quick("Which structure is selectively permeable?", "Plasma membrane", ["Cell wall", "Nucleus", "Ribosome"], "It controls the movement of substances into and out of the cell.", "The plasma membrane allows some substances through and blocks others."),
          quick("Prokaryotic cells lack", "a membrane-bound nucleus", ["DNA", "ribosomes", "a plasma membrane"], "Their genetic material lies free in the cytoplasm.", "Prokaryotes have no nuclear envelope."),
          quick("A plant cell placed in a strong salt solution will", "lose water and plasmolyse", ["gain water and burst", "stay unchanged", "make more chloroplasts"], "The outside solution is more concentrated.", "Water leaves the cell by osmosis, and the membrane pulls away from the wall."),
          quick("Which pair is found in plant cells but not animal cells?", "Cell wall and chloroplast", ["Mitochondria and ribosomes", "Nucleus and plasma membrane", "Golgi apparatus and endoplasmic reticulum"], "Think about photosynthesis and rigid support.", "Plant cells have a wall and plastids; animal cells do not."),
        ],
      },
      {
        id: "9-cell-organelles",
        title: "Organelles and their functions",
        outcome: "Match each organelle to its function and identify it in a diagram.",
        why: "Function-matching is the most reliable scoring area in cell biology.",
        minutes: 14,
        misconceptions: [
          ["Mitochondria make proteins.", "Ribosomes make proteins; mitochondria release energy."],
          ["Plastids are only green.", "Chloroplasts are green, but leucoplasts store food and chromoplasts give colour."],
        ],
        worked: {
          problem: "A cell has many mitochondria and ribosomes. Suggest what this tells you about its activity.",
          steps: [
            "Many mitochondria mean a high demand for ATP.",
            "Many ribosomes mean active protein synthesis.",
            "The cell is likely active in secretion, growth or movement.",
          ],
          answer: "It is a metabolically active cell that makes proteins and needs energy.",
        },
        quick: [
          quick("The powerhouse of the cell is the", "mitochondrion", ["ribosome", "nucleus", "lysosome"], "It releases energy from food.", "Mitochondria carry out aerobic respiration and release ATP."),
          quick("Protein synthesis occurs at the", "ribosome", ["Golgi apparatus", "lysosome", "vacuole"], "These tiny particles may be free or attached to the ER.", "Ribosomes assemble amino acids into proteins."),
          quick("The organelle that packages and secretes materials is the", "Golgi apparatus", ["mitochondrion", "nucleus", "lysosome"], "It looks like a stack of flattened sacs.", "The Golgi modifies, packages and routes proteins."),
          quick("Chloroplasts are green because they contain", "chlorophyll", ["haemoglobin", "melanin", "carotene only"], "This pigment captures light energy.", "Chlorophyll absorbs light for photosynthesis and reflects green light."),
          quick("The large central vacuole of a plant cell mainly", "stores water and maintains turgor", ["makes ATP", "synthesises proteins", "digests DNA"], "It can occupy much of the cell's volume.", "The vacuole stores sap and pushes outward to keep the cell firm."),
        ],
      },
      {
        id: "9-cell-division",
        title: "Cell division and the cell cycle",
        outcome: "Describe why cells divide and the difference between mitosis and meiosis.",
        why: "Growth, repair and reproduction all depend on cell division, and the comparison is a standard question.",
        minutes: 11,
        misconceptions: [
          ["Mitosis produces four cells.", "Mitosis produces two genetically identical daughter cells."],
          ["Meiosis happens in all body cells.", "Meiosis occurs in reproductive organs to form gametes."],
        ],
        worked: {
          problem: "A cell with 46 chromosomes undergoes mitosis. How many chromosomes will each daughter cell have?",
          steps: [
            "Mitosis copies the chromosomes before division.",
            "The copies are separated equally into two daughter cells.",
            "Each daughter receives the full set: 46 chromosomes.",
          ],
          answer: "46 chromosomes in each daughter cell",
        },
        quick: [
          quick("Mitosis produces", "two identical daughter cells", ["four different gametes", "one larger cell", "eight daughter cells"], "It is used for growth and repair.", "Mitosis preserves the chromosome number and produces two identical cells."),
          quick("Meiosis is important because it", "halves the chromosome number", ["doubles the chromosome number", "makes identical body cells", "stops cell division"], "Gametes must combine without doubling the chromosome number.", "Meiosis produces haploid gametes."),
          quick("A human body cell has 46 chromosomes. A gamete has", "23", ["46", "92", "12"], "Gametes are haploid.", "Meiosis halves 46 to 23."),
          quick("Which process repairs a cut in the skin?", "Mitosis", ["Meiosis", "Osmosis", "Photosynthesis"], "New body cells must match the old ones.", "Mitosis replaces damaged cells with identical copies."),
          quick("The cell cycle includes", "growth, DNA copying and division", ["only division", "only growth", "only DNA copying"], "A cell prepares before it divides.", "Interphase growth and DNA replication precede mitosis."),
        ],
      },
    ],
  },
  {
    id: "9-tissues",
    no: 6,
    title: "Tissues",
    subject: "biology",
    blurb: "How cells group into tissues that move water, support bodies and carry signals.",
    weightage: 8,
    study: {
      overview: [
        "A tissue is a group of similar cells working together. Plants and animals solve different problems, so their tissues look different: plants need support and transport without moving, while animals need movement, protection and rapid signalling.",
        "The board regularly asks you to identify a tissue from a diagram or to explain why a tissue is suited to its job.",
      ],
      keyIdeas: [
        "Meristematic tissue is found at growing tips and is made of actively dividing cells.",
        "Xylem transports water and minerals upward; phloem transports food in both directions.",
        "Epithelial tissue covers surfaces and lines cavities.",
        "Connective tissue joins and supports other tissues; blood is a connective tissue.",
        "Muscle tissue contracts, and nervous tissue conducts impulses.",
      ],
      formulas: [
        { name: "Xylem", formula: "Water and minerals move upward" },
        { name: "Phloem", formula: "Food moves both ways" },
        { name: "Neuron", formula: "Dendrite → cell body → axon → terminal" },
        { name: "Stomata", formula: "Gas exchange and transpiration" },
      ],
      branches: [
        { title: "Plant tissues", leaves: ["Meristematic", "Parenchyma", "Collenchyma", "Sclerenchyma"] },
        { title: "Plant transport", leaves: ["Xylem", "Phloem", "Root hair", "Stomata"] },
        { title: "Animal epithelial", leaves: ["Squamous", "Cuboidal", "Columnar", "Ciliated"] },
        { title: "Animal support and control", leaves: ["Connective", "Muscle", "Nervous", "Blood"] },
      ],
      examTips: [
        "For 'why is this tissue suited?' questions, link structure to function in the same sentence.",
        "Do not confuse xylem and phloem direction; xylem is mainly upward, phloem is bidirectional.",
        "Learn one example organ for each animal tissue.",
      ],
      shortNotes: [
        {
          heading: "Plant tissue quick list",
          points: [
            "Meristematic: dividing cells at root and shoot tips.",
            "Parenchyma: thin-walled, storage and photosynthesis.",
            "Collenchyma: thickened corners, flexible support.",
            "Sclerenchyma: thick lignified walls, rigid support.",
          ],
        },
        {
          heading: "Animal tissue quick list",
          points: [
            "Epithelial: covering and protection.",
            "Connective: binding, support, storage, transport.",
            "Muscular: contraction and movement.",
            "Nervous: reception and conduction of impulses.",
          ],
        },
        {
          heading: "One-line comparisons",
          points: [
            "Xylem: dead at maturity, no cytoplasm, water transport.",
            "Phloem: living at maturity, companion cells, food transport.",
            "Striated muscle: voluntary and striped; smooth muscle: involuntary and unstriated.",
          ],
        },
      ],
      diagrams: [
        {
          name: "neuron",
          caption: "Neuron: dendrites, cell body, axon and axon terminals",
          note: "Label the direction of the impulse and the myelin sheath if shown.",
        },
      ],
    },
    concepts: [
      {
        id: "9-tissues-plant",
        title: "Plant tissues and transport",
        outcome: "Relate the structure of plant tissues to support, growth and transport.",
        why: "Xylem and phloem questions appear in both diagrams and long answers.",
        minutes: 13,
        misconceptions: [
          ["Xylem carries food.", "Xylem carries water and minerals; phloem carries food."],
          ["All plant cells are dead.", "Meristematic, parenchyma and phloem cells are living."],
        ],
        worked: {
          problem: "Why are xylem vessels dead and hollow at maturity?",
          steps: [
            "Their main job is to move water upward with little resistance.",
            "A hollow tube offers a clear path and capillary action.",
            "Dead, lignified walls also prevent collapse under tension.",
          ],
          answer: "Hollow dead tubes reduce resistance and give strong, waterproof walls.",
        },
        quick: [
          quick("Which tissue transports water and minerals in plants?", "Xylem", ["Phloem", "Parenchyma", "Collenchyma"], "It runs from roots to leaves.", "Xylem carries water and dissolved minerals upward."),
          quick("Meristematic tissue is found", "at growing tips of roots and shoots", ["only in leaves", "only in flowers", "in dead wood"], "These cells divide actively.", "Apical meristems allow increases in length."),
          quick("The tissue that provides flexible support in young stems is", "collenchyma", ["sclerenchyma", "xylem", "phloem"], "Its cell walls are thickened at the corners.", "Collenchyma gives support while allowing bending."),
          quick("Phloem transports", "food in both directions", ["water only upward", "minerals only downward", "oxygen only"], "It connects leaves to storage and growing parts.", "Phloem sap can move from source to sink in either direction."),
          quick("Which cells control gas exchange in leaves?", "Guard cells", ["Xylem vessels", "Sclerenchyma fibres", "Root hairs"], "They open and close the stomata.", "Guard cells change shape to open or close stomatal pores."),
        ],
      },
      {
        id: "9-tissues-animal",
        title: "Epithelial and connective tissues",
        outcome: "Identify animal tissues from their structure and give one function of each.",
        why: "The function of each tissue is a frequent one-mark question.",
        minutes: 12,
        misconceptions: [
          ["Blood is not a connective tissue.", "Blood connects body systems by transport and has a fluid matrix."],
          ["All epithelial tissue is one cell thick.", "Epithelium can be simple or stratified."],
        ],
        worked: {
          problem: "Why is the lining of the mouth made of squamous epithelium?",
          steps: [
            "The mouth lining experiences friction and needs a smooth, protective cover.",
            "Squamous cells are flat and form a thin, continuous sheet.",
            "A thin sheet also allows rapid exchange and easy replacement.",
          ],
          answer: "Flat cells form a smooth protective lining that is easily replaced.",
        },
        quick: [
          quick("The tissue that covers body surfaces is", "epithelial tissue", ["connective tissue", "muscle tissue", "nervous tissue"], "It forms linings and coverings.", "Epithelium covers and protects surfaces."),
          quick("Blood is classified as", "connective tissue", ["epithelial tissue", "muscle tissue", "nervous tissue"], "It has cells in a fluid matrix.", "Blood connects organs by transporting materials."),
          quick("Which epithelium is best for absorption and secretion?", "Columnar epithelium", ["Squamous epithelium", "Stratified epithelium", "Adipose tissue"], "Tall cells provide more cytoplasmic machinery.", "Columnar cells line the intestine and have a large surface area."),
          quick("Tendons connect", "muscle to bone", ["bone to bone", "nerve to muscle", "skin to muscle"], "They transmit the pull of a muscle.", "Tendons are strong connective-tissue cords attaching muscle to bone."),
          quick("The matrix of bone is rich in", "calcium and phosphorus salts", ["fat only", "keratin only", "chlorophyll"], "Bones need hardness and strength.", "Mineral salts make the bone matrix rigid."),
        ],
      },
      {
        id: "9-tissues-muscle-nerve",
        title: "Muscular and nervous tissue",
        outcome: "Distinguish the three muscle types and describe how a neuron carries an impulse.",
        why: "Movement and coordination depend on these tissues, and the neuron diagram is a standard label question.",
        minutes: 12,
        misconceptions: [
          ["All muscles are voluntary.", "Smooth muscle and cardiac muscle are involuntary."],
          ["The axon receives impulses.", "Dendrites receive; the axon conducts away from the cell body."],
        ],
        worked: {
          problem: "Why does cardiac muscle not tire like skeletal muscle?",
          steps: [
            "Cardiac muscle is involuntary and rhythmically self-exciting.",
            "Its cells are joined by intercalated discs that spread the impulse quickly.",
            "It has a rich blood supply and many mitochondria for continuous work.",
          ],
          answer: "It is specialised for continuous, involuntary rhythmic contraction.",
        },
        quick: [
          quick("Which muscle type is involuntary and striated?", "Cardiac muscle", ["Skeletal muscle", "Smooth muscle", "Areolar tissue"], "It is found only in the heart.", "Cardiac muscle is striated but not under conscious control."),
          quick("The functional unit of the nervous system is the", "neuron", ["nephron", "alveolus", "sarcomere"], "It carries electrical impulses.", "Neurons are the conducting cells of nervous tissue."),
          quick("Impulses travel away from the cell body along the", "axon", ["dendrite", "nucleus", "myelin only"], "It is the long projection.", "The axon carries the impulse towards its terminals."),
          quick("Smooth muscle is found in the", "walls of the intestine", ["biceps", "heart only", "brain"], "It moves internal organs without conscious control.", "Peristalsis is driven by smooth muscle."),
          quick("The gap between two neurons is called a", "synapse", ["nephron", "node", "sarcomere"], "The impulse crosses it chemically.", "Neurotransmitters carry the signal across the synaptic gap."),
        ],
      },
    ],
  },
];
