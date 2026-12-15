import type { ContentItem } from "./types";
import { buildScienceBank, num, rotateOptions } from "./science-utils";

function mcq(
  prompt: string,
  correct: string,
  wrong: [string, string, string],
  why: string,
  hint = "Recall the exact definition, structure or process.",
) {
  const { options } = rotateOptions(correct, wrong, prompt);
  return {
    prompt,
    options,
    answer: correct,
    hints: [hint, "Eliminate the options that describe a different substance, structure or process."],
    solution: why,
    difficulty: 3 as const,
    marks: 1,
  };
}

const CELSIUS = [-20, 0, 25, 37, 50, 100, -10, 15, 80, 120];
const KELVIN = [273, 300, 310, 350, 373, 263, 290, 320, 400, 250];
const FUSION_MASSES = [0.2, 0.5, 1, 1.5, 2, 0.25, 0.75, 3, 0.4, 1.2];
const VAPOUR_MASSES = [0.1, 0.2, 0.5, 1, 1.5, 0.25, 0.05, 2, 0.3, 0.4];

const MATTER_MCQS = [
  mcq("Which state of matter has neither a fixed shape nor a fixed volume?", "Gas", ["Solid", "Liquid", "Crystalline solid"], "A gas expands to fill any container because its particles are far apart and move freely."),
  mcq("The change of a liquid into vapour at its boiling point is called", "Vaporisation", ["Condensation", "Sublimation", "Fusion"], "Boiling is a bulk liquid-to-gas change that happens at a fixed temperature."),
  mcq("Which of these is an example of sublimation?", "Camphor disappearing over time", ["Ice melting in a glass", "Steam condensing on a lid", "Salt dissolving in water"], "Camphor changes directly from solid to vapour without becoming a liquid."),
  mcq("Why does a gas exert pressure on the walls of its container?", "Its particles collide with the walls", ["Its particles are stationary", "It has no mass", "Its particles attract the walls"], "Pressure comes from countless collisions of rapidly moving particles with the container walls."),
  mcq("The compressibility of a substance depends mainly on", "the space between its particles", ["the colour of its particles", "the mass of each particle only", "the temperature of the room only"], "More empty space allows particles to be pushed closer together."),
  mcq("During condensation, the temperature of a pure substance at constant pressure", "remains constant", ["rises steadily", "falls steadily", "becomes zero"], "Latent heat is released while the gas changes to liquid, so temperature does not change."),
  mcq("Which has the weakest force of attraction between its particles?", "Gas", ["Solid", "Liquid", "All have equal attraction"], "Gas particles are far apart and move independently, so attraction is weakest."),
  mcq("A liquid has a definite volume because", "its particles are close together but can slide", ["its particles are fixed in position", "its particles have no attraction", "it has no particles"], "Close packing fixes the volume; the ability to slide gives the liquid its shape."),
  mcq("The random motion of particles is fastest at", "high temperature", ["low temperature", "absolute zero", "the melting point only"], "Temperature measures average kinetic energy, so particles move faster when hot."),
  mcq("Which observation shows that particles have space between them?", "A gas can be compressed", ["A solid has a fixed shape", "A liquid can flow", "Ice floats on water"], "Compression is possible only because the particles can be pushed into the empty spaces."),
];

const PURE_MCQS = [
  mcq("Which method separates a dissolved solid from its solvent and recovers the solvent too?", "Distillation", ["Filtration", "Decantation", "Sedimentation"], "Distillation evaporates the solvent and condenses it in a separate container."),
  mcq("A mixture of two miscible liquids with close boiling points is best separated by", "fractional distillation", ["filtration", "evaporation", "sublimation"], "Repeated vaporisation and condensation in a fractionating column improves the separation."),
  mcq("The Tyndall effect is shown by", "a colloid", ["a true solution", "a pure element", "a compound"], "Colloidal particles are large enough to scatter a beam of light."),
  mcq("Which is a heterogeneous mixture?", "Oil and water", ["Salt solution", "Brass", "Air"], "Oil and water form separate visible layers."),
  mcq("In a 10% mass-by-mass solution, 10 g of solute is present in", "100 g of solution", ["100 g of solvent", "90 g of solution", "10 g of solvent"], "Mass percentage uses the mass of the whole solution, not the solvent."),
  mcq("Which technique is used to separate cream from milk?", "Centrifugation", ["Filtration", "Distillation", "Chromatography"], "Spinning forces the denser milk to the outside and the cream collects near the centre."),
  mcq("A suspension can be separated by", "filtration", ["chromatography", "fractional distillation", "sublimation"], "Suspended particles are large enough to be trapped by filter paper."),
  mcq("Which is a pure substance?", "Ice", ["Milk", "Air", "Soil"], "Ice is water in the solid state and has a fixed composition."),
  mcq("The process used to separate coloured components of ink is", "chromatography", ["filtration", "centrifugation", "evaporation"], "Components move at different rates on the paper and separate into bands."),
  mcq("Which pair can be separated by simple filtration?", "Sand and water", ["Salt and water", "Alcohol and water", "Oil and water"], "Sand is an insoluble solid and is trapped by filter paper."),
  mcq("A colloid differs from a suspension because a colloid", "does not settle on standing", ["is always a solid", "cannot scatter light", "has particles larger than 1 mm"], "Colloidal particles are kept dispersed by Brownian motion."),
  mcq("Which is a homogeneous mixture of metals?", "Brass", ["Concrete", "Granite", "Muddy water"], "Brass is an alloy of copper and zinc with a uniform composition."),
  mcq("The solute in a fizzy drink is mainly", "carbon dioxide", ["water", "sugar only", "glass"], "Carbon dioxide is dissolved under pressure in the liquid."),
  mcq("Which separation method uses differences in boiling point?", "Distillation", ["Filtration", "Chromatography", "Centrifugation"], "The more volatile component vaporises first and is condensed."),
  mcq("Which is NOT a homogeneous mixture?", "Muddy water", ["Salt solution", "Air", "Brass"], "Mud particles remain suspended and are visible."),
  mcq("Which method is used to obtain pure water from sea water?", "Distillation", ["Filtration", "Sedimentation", "Chromatography"], "Distillation leaves the dissolved salts behind and condenses the water."),
  mcq("Which of these is a colloid?", "Milk", ["Salt solution", "Sand in water", "Copper metal"], "Milk has fat and protein particles dispersed in water."),
  mcq("Which of these is a suspension?", "Chalk powder in water", ["Salt solution", "Milk", "Brass"], "Chalk particles are large enough to settle on standing."),
  mcq("Which pair is best separated using a separating funnel?", "Oil and water", ["Salt and water", "Alcohol and water", "Sand and water"], "Two immiscible liquids form layers that can be drained separately."),
  mcq("Which of these is an element?", "Oxygen", ["Water", "Air", "Brass"], "Oxygen is made of only one kind of atom."),
];

const ATOM_MCQS = [
  mcq("The number of particles in one mole of a substance is", "6.022 × 10²³", ["6.022 × 10²²", "3.011 × 10²³", "1.602 × 10¹⁹"], "Avogadro's number is 6.022 × 10²³ particles per mole."),
  mcq("The molar mass of CO₂ is (C = 12, O = 16)", "44 g/mol", ["28 g/mol", "32 g/mol", "16 g/mol"], "12 + 16 + 16 = 44 g/mol."),
  mcq("Which law states that a compound always has the same elements in the same mass ratio?", "Law of definite proportions", ["Law of conservation of mass", "Law of multiple proportions", "Avogadro's law"], "A pure compound has a fixed composition by mass."),
  mcq("The number of moles in 18 g of water is", "1 mol", ["2 mol", "18 mol", "0.5 mol"], "Molar mass of water is 18 g/mol, so 18/18 = 1 mol."),
  mcq("The formula unit of NaCl shows", "one Na⁺ and one Cl⁻", ["one molecule of NaCl gas", "two sodium atoms", "one sodium atom and two chlorine atoms"], "Ionic compounds are represented by the simplest ratio of ions."),
  mcq("The mass percentage of oxygen in water is closest to", "88.9%", ["11.1%", "50%", "66.7%"], "Oxygen contributes 16 out of 18 g/mol, so 16/18 × 100 ≈ 88.9%."),
  mcq("The molecular mass of O₂ is", "32 u", ["16 u", "8 u", "48 u"], "Two oxygen atoms of 16 u each give 32 u."),
  mcq("Which has the greatest number of atoms?", "1 mol of CH₄", ["1 mol of O₂", "1 mol of H₂O", "1 mol of CO₂"], "CH₄ contains five atoms per molecule, more than the others."),
  mcq("The number of moles in 44 g of CO₂ is", "1 mol", ["2 mol", "0.5 mol", "44 mol"], "44 g divided by the molar mass 44 g/mol gives 1 mol."),
  mcq("The chemical formula of calcium hydroxide is", "Ca(OH)₂", ["CaOH", "Ca₂OH", "CaH₂O"], "Ca²⁺ needs two OH⁻ ions, so the formula is Ca(OH)₂."),
];

const STRUCTURE_MCQS = [
  mcq("The atomic number of an element is the number of", "protons", ["neutrons", "protons plus neutrons", "electrons plus neutrons"], "Atomic number Z counts protons and identifies the element."),
  mcq("The number of neutrons in ²³₁₁Na is", "12", ["11", "23", "34"], "Neutrons = mass number − atomic number = 23 − 11 = 12."),
  mcq("Isotopes of an element have the same", "atomic number but different mass numbers", ["mass number but different atomic numbers", "number of neutrons but different protons", "number of electrons but different protons"], "Isotopes differ only in the number of neutrons."),
  mcq("Rutherford's gold-foil experiment proved that", "the atom has a small, dense, positive nucleus", ["electrons are embedded in a positive sphere", "atoms are indivisible", "the nucleus is negative"], "Most alpha particles passed through, but a few were strongly deflected."),
  mcq("The maximum number of electrons in the second shell is", "8", ["2", "18", "32"], "The second shell holds up to eight electrons in the 2, 8, 8 pattern."),
  mcq("The electronic configuration of chlorine (Z = 17) is", "2, 8, 7", ["2, 8, 8", "2, 7, 8", "2, 9, 6"], "2 + 8 + 7 = 17."),
  mcq("An atom with 17 protons and 18 neutrons has mass number", "35", ["17", "18", "52"], "17 + 18 = 35."),
  mcq("Isobars have the same", "mass number", ["atomic number", "number of protons", "number of neutrons"], "Isobars are different elements with equal nucleon counts."),
  mcq("Bohr's model explained atomic stability by proposing", "fixed energy shells for electrons", ["a uniform positive sphere", "that electrons are stationary", "that the nucleus is negative"], "Only certain orbits are allowed, so the electron does not spiral into the nucleus."),
  mcq("The valency of oxygen is", "2", ["1", "3", "4"], "Oxygen needs two electrons to complete its outer shell."),
  mcq("Which particle has a negative charge?", "Electron", ["Proton", "Neutron", "Alpha particle"], "Electrons carry a charge of −1."),
  mcq("The mass number of an atom is the sum of", "protons and neutrons", ["protons and electrons", "neutrons and electrons", "all three particles"], "Only nucleons contribute significantly to atomic mass."),
  mcq("The configuration 2, 8, 2 belongs to", "magnesium", ["sodium", "aluminium", "neon"], "2 + 8 + 2 = 12 electrons, so Z = 12 and the element is magnesium."),
  mcq("Which element is chemically most stable?", "Neon (2, 8)", ["Sodium (2, 8, 1)", "Chlorine (2, 8, 7)", "Magnesium (2, 8, 2)"], "Neon has a complete outer shell."),
  mcq("The particle that determines the identity of an element is the", "proton", ["neutron", "electron", "alpha particle"], "The number of protons is the atomic number, which defines the element."),
  mcq("The electronic configuration of magnesium (Z = 12) is", "2, 8, 2", ["2, 8, 1", "2, 8, 3", "2, 9, 1"], "Fill 2, then 8, then the remaining 2 electrons."),
  mcq("The number of protons in ³⁷₁₇Cl is", "17", ["37", "20", "18"], "The lower number is the atomic number, equal to the proton count."),
  mcq("A sodium ion (Na⁺) has how many electrons?", "10", ["11", "12", "23"], "Sodium loses one electron from its 11, leaving 10."),
  mcq("Which pair represents isobars?", "⁴⁰Ar and ⁴⁰Ca", ["³⁵Cl and ³⁷Cl", "¹²C and ¹⁴C", "¹H and ²H"], "Isobars have the same mass number but different atomic numbers."),
  mcq("Which pair represents isotopes?", "³⁵Cl and ³⁷Cl", ["⁴⁰Ar and ⁴⁰Ca", "¹H and ⁴He", "²³Na and ²⁴Mg"], "Isotopes have the same atomic number but different mass numbers."),
  mcq("An alpha particle is the same as a", "helium nucleus", ["hydrogen nucleus", "neutron", "beta particle"], "It contains two protons and two neutrons."),
  mcq("The gold-foil experiment was performed by", "Rutherford", ["Thomson", "Bohr", "Chadwick"], "Alpha particles were fired at a thin gold foil."),
  mcq("The plum-pudding model was proposed by", "Thomson", ["Rutherford", "Bohr", "Dalton"], "Thomson imagined electrons embedded in a positive sphere."),
  mcq("The electron was discovered by", "J. J. Thomson", ["Chadwick", "Rutherford", "Goldstein"], "Cathode-ray experiments revealed the electron."),
  mcq("The neutron was discovered by", "Chadwick", ["Thomson", "Rutherford", "Bohr"], "Chadwick identified a neutral particle in the nucleus."),
  mcq("The maximum number of electrons in the third shell is", "18", ["2", "8", "32"], "The third shell can hold up to 18 electrons, though the 2, 8, 8 pattern is used for the first twenty elements."),
  mcq("The valency of chlorine (2, 8, 7) is", "1", ["7", "2", "8"], "Chlorine gains one electron to complete its octet."),
  mcq("The valency of calcium (2, 8, 8, 2) is", "2", ["1", "8", "6"], "Calcium loses its two outermost electrons."),
  mcq("A noble gas configuration is", "a complete outermost shell", ["one electron in the outermost shell", "seven electrons in the outermost shell", "an empty nucleus"], "Helium has 2 and neon has 8 valence electrons."),
  mcq("The atomic number of carbon is", "6", ["12", "14", "4"], "Carbon has six protons."),
];

const CELL_MCQS = [
  mcq("The structural and functional unit of life is the", "cell", ["tissue", "organ", "organ system"], "A cell can carry out all the basic processes of life."),
  mcq("Which organelle is called the powerhouse of the cell?", "Mitochondrion", ["Ribosome", "Golgi apparatus", "Lysosome"], "Mitochondria carry out aerobic respiration and release ATP."),
  mcq("Protein synthesis takes place at the", "ribosome", ["nucleus", "vacuole", "lysosome"], "Ribosomes assemble amino acids into proteins."),
  mcq("Which structure controls the activities of a eukaryotic cell?", "Nucleus", ["Cell wall", "Vacuole", "Golgi apparatus"], "The nucleus contains DNA, which carries the instructions for the cell."),
  mcq("The selectively permeable boundary of a cell is the", "plasma membrane", ["cell wall", "nuclear envelope", "ribosome"], "The plasma membrane controls which substances enter and leave."),
  mcq("Which is found in plant cells but not in animal cells?", "Chloroplast", ["Mitochondrion", "Ribosome", "Nucleus"], "Chloroplasts carry out photosynthesis and are absent in animal cells."),
  mcq("The large central vacuole of a plant cell helps mainly by", "storing water and maintaining turgor", ["making proteins", "releasing ATP", "carrying genetic material"], "Water in the vacuole pushes outward and keeps the cell firm."),
  mcq("A cell placed in a strong salt solution will", "lose water by osmosis", ["gain water and burst", "make more mitochondria", "stop respiring instantly"], "The outside solution has a lower water concentration, so water leaves the cell."),
  mcq("Prokaryotic cells differ from eukaryotic cells because prokaryotes lack", "a membrane-bound nucleus", ["DNA", "a plasma membrane", "ribosomes"], "Prokaryotic DNA lies free in the cytoplasm."),
  mcq("The organelle that digests worn-out cell parts is the", "lysosome", ["ribosome", "chloroplast", "nucleus"], "Lysosomes contain digestive enzymes."),
  mcq("Which pair of organelles is involved in making and secreting a protein?", "Ribosome and Golgi apparatus", ["Lysosome and vacuole", "Chloroplast and cell wall", "Nucleus and mitochondrion"], "Ribosomes make the protein; the Golgi packages and secretes it."),
  mcq("The cell wall of a plant cell is mainly made of", "cellulose", ["protein", "chitin", "lipid"], "Cellulose fibres give strength and rigidity."),
  mcq("Which cell would you expect to have the most mitochondria?", "A muscle cell", ["A dead cork cell", "A mature red blood cell", "A cell wall"], "Muscle cells need large amounts of ATP for contraction."),
  mcq("Osmosis is the movement of water", "from a dilute solution to a concentrated solution through a selectively permeable membrane", ["from a concentrated solution to a dilute solution without a membrane", "only in gases", "against the concentration gradient using ATP"], "Water moves down its concentration gradient across a selectively permeable membrane."),
  mcq("A plant cell becomes turgid when it", "gains water and the vacuole presses against the wall", ["loses water and plasmolyses", "loses its nucleus", "produces no ATP"], "Turgor pressure keeps non-woody plant parts firm."),
  mcq("Which organelle is absent in a mature human red blood cell?", "Nucleus", ["Plasma membrane", "Cytoplasm", "Haemoglobin"], "Mature red blood cells lose their nucleus to carry more haemoglobin."),
  mcq("The green pigment that traps light energy is", "chlorophyll", ["haemoglobin", "melanin", "carotene"], "Chlorophyll in chloroplasts absorbs light for photosynthesis."),
  mcq("Which process produces two genetically identical daughter cells?", "Mitosis", ["Meiosis", "Fertilisation", "Osmosis"], "Mitosis copies the chromosomes and divides them equally."),
  mcq("Meiosis is important because it", "halves the chromosome number", ["doubles the chromosome number", "repairs the cell wall", "makes identical body cells"], "Haploid gametes are needed for sexual reproduction."),
  mcq("A human gamete contains how many chromosomes?", "23", ["46", "92", "12"], "Meiosis halves the diploid number 46 to 23."),
  mcq("Which organelle has folded inner membranes called cristae?", "Mitochondrion", ["Golgi apparatus", "Lysosome", "Nucleolus"], "Cristae increase the surface area for respiration reactions."),
  mcq("Which organelle is the main site of lipid synthesis?", "Smooth endoplasmic reticulum", ["Rough endoplasmic reticulum", "Ribosome", "Chloroplast"], "Smooth ER lacks ribosomes and makes lipids."),
  mcq("Rough endoplasmic reticulum is rough because it bears", "ribosomes", ["chloroplasts", "lysosomes", "vacuoles"], "The attached ribosomes make it look rough under a microscope."),
  mcq("The cell theory was proposed by", "Schleiden and Schwann", ["Mendel and Darwin", "Hooke and Leeuwenhoek only", "Watson and Crick"], "They concluded that all plants and animals are made of cells."),
  mcq("Which human cell lacks a nucleus at maturity?", "Red blood cell", ["Nerve cell", "Muscle cell", "Liver cell"], "Mature red blood cells lose the nucleus to carry more haemoglobin."),
  mcq("Which structure gives a plant cell its rigid shape?", "Cell wall", ["Plasma membrane", "Nucleus", "Golgi apparatus"], "The cellulose wall resists stretching and gives mechanical strength."),
  mcq("Which organelle contains hydrolytic enzymes?", "Lysosome", ["Ribosome", "Mitochondrion", "Chloroplast"], "Lysosomes digest waste and worn-out organelles."),
  mcq("Which plastid stores starch?", "Leucoplast", ["Chloroplast", "Chromoplast", "Ribosome"], "Leucoplasts are colourless storage plastids."),
  mcq("Which organelle is often called the suicidal bag of the cell?", "Lysosome", ["Nucleus", "Golgi apparatus", "Vacuole"], "If its enzymes leak, they can digest the cell itself."),
  mcq("Which structure contains chromatin?", "Nucleus", ["Cell wall", "Ribosome", "Plasma membrane"], "Chromatin is DNA associated with proteins inside the nucleus."),
  mcq("Which organelle modifies and packages proteins?", "Golgi apparatus", ["Mitochondrion", "Lysosome", "Chloroplast"], "The Golgi receives proteins from the ER and prepares them for transport."),
  mcq("Which organelle is NOT bound by a membrane?", "Ribosome", ["Mitochondrion", "Nucleus", "Lysosome"], "Ribosomes are particles made of RNA and protein, without a membrane."),
  mcq("Water moves across a selectively permeable membrane by", "osmosis", ["active transport", "phagocytosis", "mitosis"], "Osmosis is the diffusion of water down its concentration gradient."),
  mcq("Which process requires energy from ATP?", "Active transport", ["Diffusion", "Osmosis", "Plasmolysis"], "Active transport moves substances against their concentration gradient."),
  mcq("An animal cell placed in pure water is likely to", "swell and burst", ["shrink and crenate", "become turgid without changing volume", "form a cell wall"], "Water enters by osmosis and the cell has no wall to resist the pressure."),
  mcq("Plasmolysis is the", "shrinking of the protoplasm away from the cell wall", ["bursting of an animal cell", "division of the nucleus", "formation of a new cell wall"], "Water loss in a hypertonic solution causes the protoplasm to pull away from the wall."),
  mcq("Which part of a plant cell is fully permeable?", "Cell wall", ["Plasma membrane", "Nuclear membrane", "Golgi membrane"], "The cellulose wall lets water and solutes pass freely."),
  mcq("Which structure assembles ribosome subunits?", "Nucleolus", ["Lysosome", "Golgi apparatus", "Mitochondrion"], "The nucleolus is a dense region inside the nucleus."),
  mcq("Which organism is prokaryotic?", "Bacterium", ["Yeast", "Amoeba", "Onion"], "Bacteria lack a membrane-bound nucleus."),
  mcq("Which organelle is the site of photosynthesis?", "Chloroplast", ["Mitochondrion", "Ribosome", "Lysosome"], "Chloroplasts contain chlorophyll and the enzymes of photosynthesis."),
  mcq("Which organelle is surrounded by a double membrane and contains DNA?", "Mitochondrion", ["Ribosome", "Lysosome", "Golgi apparatus"], "Mitochondria have their own DNA and double membrane."),
  mcq("Which structure connects the cytoplasm of adjacent plant cells?", "Plasmodesmata", ["Desmosomes", "Gap junctions", "Cilia"], "Fine cytoplasmic channels pass through the cell walls."),
  mcq("Which process moves particles from high to low concentration without ATP?", "Diffusion", ["Active transport", "Endocytosis", "Protein synthesis"], "Diffusion is passive movement down a concentration gradient."),
  mcq("Which part of a cell controls what enters and leaves?", "Plasma membrane", ["Cell wall", "Nucleus", "Vacuole"], "The plasma membrane is selectively permeable."),
  mcq("Which cell organelle is most abundant in a cell that secretes digestive enzymes?", "Rough endoplasmic reticulum", ["Chloroplast", "Central vacuole", "Cell wall"], "Secretory proteins are made on the rough ER and packaged by the Golgi."),
  mcq("Which structure gives colour to flower petals?", "Chromoplast", ["Leucoplast", "Chloroplast", "Mitochondrion"], "Chromoplasts contain pigments other than chlorophyll."),
  mcq("Which cell would be best for observing a large central vacuole?", "Onion peel cell", ["Human cheek cell", "Red blood cell", "Bacterial cell"], "Mature plant cells have a large central vacuole."),
  mcq("Which organelle detoxifies many substances in liver cells?", "Smooth endoplasmic reticulum", ["Ribosome", "Chloroplast", "Nucleolus"], "Smooth ER contains enzymes that modify and detoxify chemicals."),
  mcq("Which pair of structures is present in a plant cell but absent in an animal cell?", "Cell wall and chloroplast", ["Nucleus and mitochondria", "Ribosome and Golgi", "Plasma membrane and ER"], "Plant cells have a wall and plastids; animal cells do not."),
  mcq("The fluid inside a cell, excluding the nucleus, is called", "cytoplasm", ["nucleoplasm", "cell sap only", "plasma"], "Cytoplasm is the jelly-like material where organelles are suspended."),
];

const TISSUE_MCQS = [
  mcq("Which tissue transports water and minerals upward in a plant?", "Xylem", ["Phloem", "Parenchyma", "Collenchyma"], "Xylem vessels form hollow tubes from root to leaf."),
  mcq("Which plant tissue is made of actively dividing cells?", "Meristematic tissue", ["Sclerenchyma", "Xylem", "Phloem"], "Meristems at root and shoot tips produce new cells."),
  mcq("The tissue that gives flexible support to young stems is", "collenchyma", ["sclerenchyma", "xylem", "phloem"], "Collenchyma has thickened corners but still allows bending."),
  mcq("Phloem transports", "food in both directions", ["water only upward", "minerals only downward", "oxygen only"], "Phloem carries sap from source to sink."),
  mcq("Which cells control the opening and closing of stomata?", "Guard cells", ["Xylem vessels", "Root hairs", "Sclerenchyma fibres"], "Guard cells change shape to open or close the stomatal pore."),
  mcq("The tissue that covers and protects body surfaces is", "epithelial tissue", ["connective tissue", "muscle tissue", "nervous tissue"], "Epithelium forms coverings and linings."),
  mcq("Blood is classified as a", "connective tissue", ["epithelial tissue", "muscle tissue", "nervous tissue"], "Blood has cells suspended in a fluid matrix and connects body systems."),
  mcq("Tendons connect", "muscle to bone", ["bone to bone", "nerve to muscle", "skin to muscle"], "Tendons transmit the pull of a muscle to a bone."),
  mcq("Which epithelium is best suited for absorption in the intestine?", "Columnar epithelium", ["Squamous epithelium", "Stratified epithelium", "Adipose tissue"], "Tall columnar cells provide a large surface area and secretory machinery."),
  mcq("The matrix of bone is hardened by", "calcium and phosphorus salts", ["fat only", "keratin only", "cellulose"], "Mineral salts give bone its strength."),
  mcq("Which muscle type is involuntary and striated?", "Cardiac muscle", ["Skeletal muscle", "Smooth muscle", "Areolar tissue"], "Cardiac muscle is striated but works without conscious control."),
  mcq("Smooth muscle is found in the", "wall of the intestine", ["biceps", "heart only", "brain"], "Peristalsis is produced by smooth muscle."),
  mcq("The functional unit of the nervous system is the", "neuron", ["nephron", "alveolus", "sarcomere"], "Neurons receive and conduct impulses."),
  mcq("Impulses travel away from the cell body along the", "axon", ["dendrite", "nucleus", "myelin sheath only"], "The axon carries the impulse toward its terminals."),
  mcq("The gap between two neurons is called a", "synapse", ["nephron", "node", "sarcomere"], "Neurotransmitters carry the signal across the synaptic gap."),
  mcq("Which tissue lines the mouth and protects it from friction?", "Squamous epithelium", ["Sclerenchyma", "Cardiac muscle", "Xylem"], "Flat squamous cells form a smooth, protective sheet."),
  mcq("Which structure connects bone to bone?", "Ligament", ["Tendon", "Cartilage", "Neuron"], "Ligaments are strong connective-tissue bands at joints."),
  mcq("Adipose tissue mainly", "stores fat and insulates the body", ["conducts impulses", "transports water", "contracts rhythmically"], "Fat-filled cells provide insulation and energy storage."),
  mcq("The tissue that makes up the bulk of the heart is", "cardiac muscle", ["smooth muscle", "skeletal muscle", "epithelial tissue"], "Cardiac muscle forms the muscular wall of the heart."),
  mcq("Which plant tissue has thick, lignified walls and is dead at maturity?", "Sclerenchyma", ["Parenchyma", "Collenchyma", "Phloem"], "Lignin makes the walls rigid and waterproof."),
  mcq("Which cells make up xylem vessels?", "Tracheids and vessel elements", ["Sieve tubes and companion cells", "Guard cells", "Root hairs"], "Both are dead, hollow water-conducting cells."),
  mcq("Which cells make up phloem?", "Sieve tubes and companion cells", ["Tracheids and vessels", "Guard cells", "Collenchyma cells"], "Sieve tubes conduct sap and companion cells support them."),
  mcq("Which tissue stores food in a potato tuber?", "Parenchyma", ["Sclerenchyma", "Xylem", "Phloem"], "Thin-walled parenchyma cells store starch."),
  mcq("Which tissue is found in coconut husk and gives it strength?", "Sclerenchyma", ["Parenchyma", "Collenchyma", "Phloem"], "Sclerenchyma fibres are thick-walled and lignified."),
  mcq("Which tissue provides buoyancy to aquatic plants?", "Aerenchyma", ["Sclerenchyma", "Xylem", "Collenchyma"], "Aerenchyma is parenchyma with large air spaces."),
  mcq("Which epithelium lines kidney tubules?", "Cuboidal epithelium", ["Squamous epithelium", "Ciliated columnar epithelium", "Stratified squamous epithelium"], "Cuboidal cells provide a large surface area for reabsorption."),
  mcq("Which epithelium lines the trachea and moves mucus?", "Ciliated columnar epithelium", ["Squamous epithelium", "Cuboidal epithelium", "Adipose tissue"], "Cilia beat to move mucus and trapped dust upward."),
  mcq("Which tissue forms the outer layer of skin?", "Stratified squamous epithelium", ["Simple squamous epithelium", "Cuboidal epithelium", "Areolar tissue"], "Many layers protect against wear and tear."),
  mcq("Which tissue connects skin to the muscles beneath it?", "Areolar tissue", ["Bone", "Cartilage", "Blood"], "Areolar connective tissue is loose and binds structures together."),
  mcq("Which tissue stores fat in the body?", "Adipose tissue", ["Areolar tissue", "Bone", "Cartilage"], "Adipose cells are filled with fat droplets."),
  mcq("Which tissue forms the framework of the skeleton?", "Bone", ["Cartilage", "Areolar tissue", "Blood"], "Bone is a hard connective tissue strengthened by mineral salts."),
  mcq("Which tissue is flexible and found at the ends of bones?", "Cartilage", ["Bone", "Sclerenchyma", "Smooth muscle"], "Cartilage reduces friction at joints."),
  mcq("Which blood cells transport oxygen?", "Red blood cells", ["White blood cells", "Platelets", "Plasma cells"], "Haemoglobin in red blood cells binds oxygen."),
  mcq("Which blood cells defend the body against infection?", "White blood cells", ["Red blood cells", "Platelets", "Nerve cells"], "White blood cells engulf pathogens or produce antibodies."),
  mcq("Which blood component helps in clotting?", "Platelets", ["Red blood cells", "White blood cells", "Plasma proteins only"], "Platelets release factors that start clot formation."),
  mcq("Which muscle type is under conscious control?", "Skeletal muscle", ["Smooth muscle", "Cardiac muscle", "All muscle types"], "Skeletal muscles move bones when we decide to move."),
  mcq("Which muscle type has intercalated discs?", "Cardiac muscle", ["Skeletal muscle", "Smooth muscle", "Areolar tissue"], "Discs let impulses spread quickly between heart cells."),
  mcq("Which muscle cells are spindle-shaped and uninucleate?", "Smooth muscle", ["Skeletal muscle", "Cardiac muscle", "Neurons"], "Smooth muscle cells taper at both ends."),
  mcq("Which part of a neuron receives impulses?", "Dendrite", ["Axon", "Myelin sheath", "Axon terminal"], "Dendrites carry signals toward the cell body."),
  mcq("Which structure insulates the axon and speeds up conduction?", "Myelin sheath", ["Dendrite", "Nucleus", "Synapse"], "The fatty sheath prevents charge leakage and allows saltatory conduction."),
  mcq("Which cells support and nourish neurons?", "Glial cells", ["Red blood cells", "Guard cells", "Sclerenchyma cells"], "Glial cells surround neurons and maintain their environment."),
  mcq("Which tissue is found at the tip of a growing root?", "Meristematic tissue", ["Sclerenchyma", "Xylem", "Epidermis only"], "Apical meristem cells divide to increase root length."),
  mcq("Which meristem increases the girth of a stem?", "Lateral meristem", ["Apical meristem", "Intercalary meristem", "Permanent tissue"], "Lateral meristem produces secondary growth."),
  mcq("Which plant tissue has lignified walls and provides mechanical strength?", "Sclerenchyma", ["Parenchyma", "Collenchyma", "Phloem"], "Lignin is hard and waterproof."),
  mcq("Which plant tissue has living cells with thickened corners?", "Collenchyma", ["Sclerenchyma", "Xylem", "Phloem"], "Corner thickenings give flexible support."),
  mcq("Which tissue transports food from leaves to storage organs?", "Phloem", ["Xylem", "Sclerenchyma", "Parenchyma"], "Phloem moves sap from source to sink."),
  mcq("Which animal tissue has a fluid matrix?", "Blood", ["Bone", "Cartilage", "Epithelium"], "Plasma is the fluid matrix of blood."),
  mcq("Which tissue lines the inner surface of the mouth?", "Squamous epithelium", ["Cuboidal epithelium", "Cardiac muscle", "Adipose tissue"], "Flat cells form a smooth protective lining."),
  mcq("Which tissue forms the living, thin-walled packing between plant organs?", "Parenchyma", ["Sclerenchyma", "Xylem", "Phloem"], "Parenchyma fills spaces and stores materials."),
  mcq("Which animal tissue is specialised for contraction and movement?", "Muscle tissue", ["Epithelial tissue", "Nervous tissue", "Areolar tissue"], "Muscle cells contain contractile proteins that shorten the cell."),
];

export const scienceBank9A: Record<string, ContentItem[]> = {
  "9-matter-surroundings": buildScienceBank("9-matter-surroundings", "chemistry", 50, (index) => {
    const v = Math.floor(index / 5);
    switch (index % 5) {
      case 0: {
        const celsius = CELSIUS[v];
        const kelvin = celsius + 273;
        return {
          prompt: `Convert ${celsius} °C to kelvin.`,
          value: String(kelvin),
          hints: ["Use K = °C + 273.", "Add 273 without changing the sign of the Celsius value."],
          solution: `K = ${celsius} + 273 = ${kelvin} K.`,
          label: "Temperature conversion",
        };
      }
      case 1: {
        const kelvin = KELVIN[v];
        const celsius = kelvin - 273;
        return {
          prompt: `Convert ${kelvin} K to degrees Celsius.`,
          value: String(celsius),
          hints: ["Use °C = K − 273.", "Subtract 273 from the kelvin value."],
          solution: `°C = ${kelvin} − 273 = ${celsius} °C.`,
          label: "Temperature conversion",
        };
      }
      case 2: {
        const mass = FUSION_MASSES[v];
        const heat = mass * 3.34e5;
        return {
          prompt: `Calculate the heat needed to melt ${mass} kg of ice at 0 °C. (L = 3.34 × 10⁵ J/kg)`,
          value: num(heat, 0),
          hints: ["The ice is already at its melting point, so use Q = mL.", "Substitute m = " + mass + " kg and L = 3.34 × 10⁵ J/kg."],
          solution: `Q = mL = ${mass} × 3.34 × 10⁵ = ${num(heat, 0)} J.`,
          label: "Latent heat of fusion",
        };
      }
      case 3: {
        const mass = VAPOUR_MASSES[v];
        const heat = mass * 22.6e5;
        return {
          prompt: `How much heat is needed to boil away ${mass} kg of water already at 100 °C? (L = 22.6 × 10⁵ J/kg)`,
          value: num(heat, 0),
          hints: ["No heating to 100 °C is needed; the water is already there.", "Use Q = mL with the latent heat of vaporisation."],
          solution: `Q = mL = ${mass} × 22.6 × 10⁵ = ${num(heat, 0)} J.`,
          label: "Latent heat of vaporisation",
        };
      }
      default:
        return MATTER_MCQS[v];
    }
  }),

  "9-matter-pure": buildScienceBank("9-matter-pure", "chemistry", 50, (index) => {
    const v = Math.floor(index / 5);
    switch (index % 5) {
      case 0: {
        const solute = 5 + v * 5;
        const solvent = 95 - v * 5;
        return {
          prompt: `${solute} g of salt is dissolved in ${solvent} g of water. Find the mass percentage of salt in the solution.`,
          value: num((solute / (solute + solvent)) * 100, 2) + "%",
          hints: ["Mass of solution = mass of solute + mass of solvent.", "Divide solute mass by total mass and multiply by 100."],
          solution: `Mass of solution = ${solute} + ${solvent} = 100 g. Percentage = ${solute}/100 × 100 = ${num((solute / 100) * 100, 2)}%.`,
          label: "Mass percentage",
        };
      }
      case 1: {
        const solute = 8 + v * 4;
        const solutionMass = 200;
        return {
          prompt: `A solution contains ${solute} g of sugar in ${solutionMass} g of solution. Calculate its mass percentage.`,
          value: num((solute / solutionMass) * 100, 2) + "%",
          hints: ["The denominator is the whole solution, not the water.", "Percentage = solute/solution × 100."],
          solution: `${solute}/${solutionMass} × 100 = ${num((solute / solutionMass) * 100, 2)}%.`,
          label: "Mass percentage",
        };
      }
      case 2:
        return PURE_MCQS[v];
      case 3:
        return PURE_MCQS[10 + v];
      default: {
        const stock = 100 + v * 20;
        const diluted = stock * 2;
        return {
          prompt: `A ${stock} mL sample of a solution is diluted to ${diluted} mL. If the original concentration was ${num((v + 1) * 2, 1)} g/L, what is the new concentration? (C₁V₁ = C₂V₂)`,
          value: num(((v + 1) * 2 * stock) / diluted, 2) + " g/L",
          hints: ["Use C₁V₁ = C₂V₂.", "The amount of solute does not change on dilution."],
          solution: `C₂ = C₁V₁/V₂ = (${num((v + 1) * 2, 1)} × ${stock})/${diluted} = ${num(((v + 1) * 2 * stock) / diluted, 2)} g/L.`,
          label: "Dilution calculation",
        };
      }
    }
  }),

  "9-atoms-molecules": buildScienceBank("9-atoms-molecules", "chemistry", 50, (index) => {
    const v = Math.floor(index / 5);
    switch (index % 5) {
      case 0: {
        const pairs: Array<[string, number, number]> = [
          ["CO₂", 44, 22],
          ["H₂O", 18, 36],
          ["O₂", 32, 16],
          ["NaCl", 58.5, 117],
          ["CaCO₃", 100, 25],
          ["NaOH", 40, 80],
          ["H₂SO₄", 98, 49],
          ["NH₃", 17, 34],
          ["CH₄", 16, 8],
          ["glucose (C₆H₁₂O₆)", 180, 90],
        ];
        const [formula, molar, mass] = pairs[v];
        return {
          prompt: `Calculate the number of moles in ${mass} g of ${formula}. (M = ${molar} g/mol)`,
          value: num(mass / molar, 3),
          hints: ["Use n = m/M.", `Divide ${mass} g by the molar mass ${molar} g/mol.`],
          solution: `n = m/M = ${mass}/${molar} = ${num(mass / molar, 3)} mol.`,
          label: "Moles from mass",
        };
      }
      case 1: {
        const pairs: Array<[string, number, number]> = [
          ["CO₂", 44, 0.5],
          ["H₂O", 18, 2],
          ["O₂", 32, 1.5],
          ["NaCl", 58.5, 0.2],
          ["CaCO₃", 100, 0.25],
          ["NaOH", 40, 1.5],
          ["H₂SO₄", 98, 0.1],
          ["NH₃", 17, 3],
          ["CH₄", 16, 2.5],
          ["glucose (C₆H₁₂O₆)", 180, 0.2],
        ];
        const [formula, molar, moles] = pairs[v];
        return {
          prompt: `Find the mass of ${moles} mol of ${formula}. (M = ${molar} g/mol)`,
          value: num(moles * molar, 2) + " g",
          hints: ["Use m = n × M.", `Multiply ${moles} mol by ${molar} g/mol.`],
          solution: `m = nM = ${moles} × ${molar} = ${num(moles * molar, 2)} g.`,
          label: "Mass from moles",
        };
      }
      case 2: {
        const moles = [0.5, 1, 2, 0.25, 1.5, 0.1, 0.75, 3, 0.2, 2.5][v];
        const count = moles * 6.022e23;
        return {
          prompt: `How many particles are present in ${moles} mol of a substance? (N_A = 6.022 × 10²³ mol⁻¹)`,
          value: count.toExponential(3),
          hints: ["Use N = n × N_A.", `Multiply ${moles} by 6.022 × 10²³.`],
          solution: `N = ${moles} × 6.022 × 10²³ = ${count.toExponential(3)} particles.`,
          label: "Particles from moles",
        };
      }
      case 3: {
        return ATOM_MCQS[v];
      }
      default: {
        const compounds = [
          ["H₂O", 18, 16, "oxygen"],
          ["CO₂", 44, 32, "oxygen"],
          ["CaCO₃", 100, 48, "oxygen"],
          ["NH₃", 17, 14, "nitrogen"],
          ["CH₄", 16, 12, "carbon"],
          ["H₂SO₄", 98, 64, "oxygen"],
          ["NaOH", 40, 16, "oxygen"],
          ["glucose (C₆H₁₂O₆)", 180, 96, "oxygen"],
          ["Ca(OH)₂", 74, 32, "oxygen"],
          ["MgO", 40, 24, "magnesium"],
        ] as const;
        const [formula, molar, elementMass, element] = compounds[v];
        return {
          prompt: `Calculate the mass percentage of ${element} in ${formula}. (M = ${molar} g/mol)`,
          value: num((elementMass / molar) * 100, 2) + "%",
          hints: ["Find the total mass of that element in one formula unit.", "Divide by the molar mass and multiply by 100."],
          solution: `${elementMass}/${molar} × 100 = ${num((elementMass / molar) * 100, 2)}%.`,
          label: "Percentage composition",
        };
      }
    }
  }),

  "9-structure-atom": buildScienceBank("9-structure-atom", "chemistry", 50, (index) => {
    const v = Math.floor(index / 5);
    switch (index % 5) {
      case 0: {
        const isotopes: Array<[string, number, number]> = [
          ["¹²C", 6, 12],
          ["¹⁴C", 6, 14],
          ["²³Na", 11, 23],
          ["³⁵Cl", 17, 35],
          ["³⁷Cl", 17, 37],
          ["¹⁶O", 8, 16],
          ["¹⁸O", 8, 18],
          ["²⁷Al", 13, 27],
          ["³¹P", 15, 31],
          ["⁴⁰Ca", 20, 40],
        ];
        const [symbol, z, a] = isotopes[v];
        return {
          prompt: `How many neutrons are present in ${symbol}?`,
          value: String(a - z),
          hints: ["Neutrons = mass number − atomic number.", `Use A = ${a} and Z = ${z}.`],
          solution: `n = A − Z = ${a} − ${z} = ${a - z}.`,
          label: "Neutron count",
        };
      }
      case 1: {
        const elements: Array<[string, number, string]> = [
          ["lithium", 3, "2, 1"],
          ["carbon", 6, "2, 4"],
          ["oxygen", 8, "2, 6"],
          ["sodium", 11, "2, 8, 1"],
          ["magnesium", 12, "2, 8, 2"],
          ["aluminium", 13, "2, 8, 3"],
          ["chlorine", 17, "2, 8, 7"],
          ["argon", 18, "2, 8, 8"],
          ["potassium", 19, "2, 8, 8, 1"],
          ["calcium", 20, "2, 8, 8, 2"],
        ];
        const [name, z, config] = elements[v];
        return {
          prompt: `Write the electronic configuration of ${name} (Z = ${z}).`,
          value: config,
          hints: ["Fill the first shell with 2 and the second with 8.", "Continue until all electrons are placed."],
          solution: `${name} has ${z} electrons: ${config}.`,
          label: "Electronic configuration",
        };
      }
      case 2:
        return STRUCTURE_MCQS[v];
      case 3:
        return STRUCTURE_MCQS[10 + v];
      default:
        return STRUCTURE_MCQS[20 + v];
    }
  }),

  "9-fundamental-unit": buildScienceBank("9-fundamental-unit", "biology", 50, (index) => CELL_MCQS[index]),

  "9-tissues": buildScienceBank("9-tissues", "biology", 50, (index) => TISSUE_MCQS[index]),
};
