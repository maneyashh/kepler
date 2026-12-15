import { quick, type ScienceChapterSpec } from "./science-utils";

/** Class 10 Science: life processes, control, reproduction and heredity. */
export const science10B: ScienceChapterSpec[] = [
  {
    id: "10-life-processes",
    no: 5,
    title: "Life Processes",
    subject: "biology",
    blurb: "Nutrition, respiration, transport and excretion in plants and humans.",
    weightage: 10,
    study: {
      overview: [
        "Life processes are the maintenance jobs every living organism must perform: obtaining food, releasing energy, moving materials and removing wastes. Class 10 asks you to compare how plants and animals solve these four problems, and to link each organ's structure to its function.",
        "The chapter rewards a systems view. Learn each equation with its conditions, each enzyme with its substrate and product, and each transport or excretory route as an ordered pathway. A label without a function, or an equation without light and chlorophyll, rarely earns full marks.",
      ],
      keyIdeas: [
        "Autotrophic nutrition uses light, chlorophyll, carbon dioxide and water to make glucose; heterotrophic nutrition depends on ready-made organic food.",
        "Digestion converts starch, proteins and fats into glucose, amino acids, fatty acids and glycerol so that villi can absorb them.",
        "Aerobic respiration releases much more energy than anaerobic respiration and produces carbon dioxide and water; anaerobic respiration produces lactic acid in muscles or ethanol and carbon dioxide in yeast.",
        "Human circulation is double: blood passes through the heart twice in one complete circuit, keeping oxygenated and deoxygenated blood separate.",
        "Excretion removes nitrogenous wastes; each kidney contains about a million nephrons that filter, reabsorb and secrete to form urine.",
        "Plants transport water and minerals in xylem and food in phloem; transpiration pull is the main force lifting water in tall plants.",
      ],
      formulas: [
        { name: "Photosynthesis", formula: "6CO₂ + 6H₂O --light, chlorophyll--> C₆H₁₂O₆ + 6O₂", note: "Light energy is stored as chemical energy in glucose." },
        { name: "Aerobic respiration", formula: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy", note: "Occurs mainly in mitochondria." },
        { name: "Anaerobic respiration in muscle", formula: "C₆H₁₂O₆ → 2C₃H₆O₃ + energy", note: "Lactic acid builds up during vigorous exercise." },
        { name: "Anaerobic respiration in yeast", formula: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + energy", note: "This is fermentation, used in baking and brewing." },
        { name: "Starch digestion", formula: "Starch --amylase--> maltose --maltase--> glucose" },
        { name: "Protein digestion", formula: "Proteins --pepsin/trypsin--> peptides --peptidases--> amino acids" },
        { name: "Fat digestion", formula: "Fats --bile salts--> small droplets --lipase--> fatty acids + glycerol" },
        { name: "Nephron rule", formula: "Filtration → selective reabsorption → urine", note: "Glucose and amino acids are fully reabsorbed in a healthy nephron." },
      ],
      branches: [
        { title: "Nutrition", leaves: ["Autotrophic: photosynthesis", "Heterotrophic: holozoic, saprophytic, parasitic", "Human digestive system", "Villi and assimilation"] },
        { title: "Respiration", leaves: ["Aerobic: CO₂ + H₂O + energy", "Anaerobic: lactic acid or ethanol", "Alveolar exchange", "Diaphragm and ribs"] },
        { title: "Transport", leaves: ["Blood and lymph", "Heart and double circulation", "Arteries, veins, capillaries", "Xylem, phloem and transpiration"] },
        { title: "Excretion", leaves: ["Kidney and nephron", "Ultrafiltration", "Selective reabsorption", "Dialysis and urine pathway"] },
      ],
      examTips: [
        "Write the balanced equation and the conditions above the arrow; board marking schemes award both.",
        "For digestion questions, give the enzyme, the substrate, the product and the site in one line each.",
        "In circulation answers, say left side = oxygenated and right side = deoxygenated, then trace the path rather than listing chambers.",
      ],
      shortNotes: [
        {
          heading: "Photosynthesis checklist",
          points: [
            "Chlorophyll inside chloroplasts absorbs light; the leaf is the main photosynthetic organ.",
            "Carbon dioxide enters through stomata and water arrives through xylem.",
            "Glucose is used for energy or stored as starch; oxygen is released.",
          ],
        },
        {
          heading: "Digestion at a glance",
          points: [
            "Mouth: salivary amylase begins starch digestion; the bolus is swallowed.",
            "Stomach: hydrochloric acid activates pepsin, which digests proteins.",
            "Small intestine: bile emulsifies fats; pancreatic and intestinal enzymes complete digestion; villi absorb.",
          ],
        },
        {
          heading: "Heart and nephron",
          points: [
            "Right side of the heart carries deoxygenated blood to the lungs; left side carries oxygenated blood to the body.",
            "The left ventricle has the thickest wall because it pumps blood around the whole body.",
            "Nephrons filter blood, reabsorb useful substances, and pass urine through ureter → bladder → urethra.",
          ],
        },
      ],
      diagrams: [
        {
          name: "digestive-system",
          caption: "Human digestive system: mouth, oesophagus, stomach, small intestine and large intestine",
          note: "Label the liver, gallbladder, pancreas and duodenum as well as the main tube.",
        },
        {
          name: "heart",
          caption: "Human heart: four chambers, valves and the great vessels",
          note: "Trace the pulmonary and systemic circuits and mark which side carries oxygenated blood.",
        },
      ],
    },
    concepts: [
      {
        id: "10-life-nutrition",
        title: "Nutrition and digestion",
        outcome: "Explain how autotrophs make food and how the human digestive system breaks food into absorbable molecules.",
        why: "Nutrition supplies the raw materials and energy for every other life process, and digestion is a reliable diagram-plus-enzyme question.",
        minutes: 16,
        misconceptions: [
          ["Plants absorb ready-made food from the soil.", "Soil supplies water and dissolved minerals; plants make glucose in chloroplasts using light and carbon dioxide."],
          ["Bile digests fat.", "Bile emulsifies fat into tiny droplets, increasing the surface area on which lipase acts; lipase actually digests it."],
        ],
        worked: {
          problem: "Trace the digestion of starch in a piece of bread from the mouth to absorption.",
          steps: [
            "Chewing mixes the bread with saliva, whose amylase begins converting starch to maltose.",
            "Hydrochloric acid in the stomach stops salivary amylase, so little starch digestion occurs there.",
            "In the duodenum, pancreatic amylase converts remaining starch to maltose and intestinal maltase converts maltose to glucose.",
            "Glucose is absorbed by the villi of the ileum into the blood capillaries inside them.",
          ],
          answer: "Starch → maltose (mouth and duodenum) → glucose (small intestine), then absorbed by villi.",
        },
        quick: [
          quick("The site of photosynthesis in a plant cell is the", "chloroplast", ["mitochondrion", "vacuole", "nucleus"], "Look for the green organelle that contains chlorophyll.", "Chloroplasts contain chlorophyll, which absorbs light energy for photosynthesis."),
          quick("Which substance is a raw material for photosynthesis but not a product?", "Carbon dioxide", ["Glucose", "Oxygen", "Starch"], "It enters the leaf through stomata.", "Carbon dioxide and water are raw materials; glucose, oxygen and starch are products."),
          quick("Salivary amylase acts on", "starch", ["proteins", "fats", "vitamins"], "The name of the enzyme points to its substrate.", "Amylase breaks starch down into maltose, beginning digestion in the mouth."),
          quick("Bile is produced by the liver and mainly", "emulsifies fats", ["digests proteins", "absorbs glucose", "kills bacteria in the stomach"], "It breaks large fat droplets into smaller ones.", "Bile salts emulsify fats so that lipase can digest them more efficiently; bile contains no digestive enzyme."),
          quick("Villi in the small intestine increase the", "surface area for absorption", ["rate of peristalsis", "production of bile", "storage of faeces"], "More surface means more opportunity for absorption.", "Millions of finger-like villi greatly increase the absorptive surface of the ileum."),
        ],
      },
      {
        id: "10-life-respiration",
        title: "Respiration and breathing",
        outcome: "Compare aerobic and anaerobic respiration and explain how breathing supplies oxygen and removes carbon dioxide.",
        why: "The two respiration equations and the alveolus are standard board questions; mixing their products loses easy marks.",
        minutes: 14,
        misconceptions: [
          ["Breathing and respiration are the same process.", "Breathing is the mechanical movement of air; respiration is the chemical release of energy in cells."],
          ["Anaerobic respiration releases more energy than aerobic respiration.", "It releases much less because glucose is only partly broken down."],
        ],
        worked: {
          problem: "A sprinter's legs begin to burn during a race. Explain the process responsible and why it cannot continue indefinitely.",
          steps: [
            "The muscles demand more oxygen than the blood can supply at that moment.",
            "Glucose is partly broken down without oxygen to lactic acid, releasing a small amount of energy.",
            "Lactic acid accumulates in the muscles, causing a burning sensation and fatigue.",
            "After the race, extra oxygen is used to oxidise the lactic acid; this repayment is called the oxygen debt.",
          ],
          answer: "Anaerobic respiration produces lactic acid and little energy; accumulated lactic acid causes the burning sensation.",
        },
        quick: [
          quick("The end products of aerobic respiration are", "carbon dioxide, water and energy", ["lactic acid and energy", "ethanol and carbon dioxide", "glucose and oxygen"], "Aerobic means that oxygen is used.", "With oxygen, glucose is completely broken down to carbon dioxide and water, releasing a large amount of energy."),
          quick("In human muscles, anaerobic respiration produces", "lactic acid", ["ethanol", "carbon dioxide and water", "glucose"], "The product causes cramps during vigorous exercise.", "Muscle cells convert glucose to lactic acid when oxygen is insufficient."),
          quick("Most of the energy from aerobic respiration is released in the", "mitochondria", ["cytoplasm", "nucleus", "stomach"], "This organelle has folded inner membranes.", "Mitochondria are the main site of aerobic respiration and ATP release."),
          quick("During inhalation, the diaphragm", "contracts and flattens", ["relaxes and becomes dome-shaped", "contracts and becomes dome-shaped", "does not move"], "A flatter diaphragm increases the volume of the chest.", "Contraction flattens the diaphragm, the ribs move up and out, and air is drawn in as pressure falls."),
          quick("The respiratory centre that controls breathing is in the", "medulla oblongata", ["cerebellum", "cerebrum", "hypothalamus"], "It is the involuntary centre in the hindbrain.", "The medulla oblongata contains centres for breathing, heartbeat and blood pressure."),
        ],
      },
      {
        id: "10-life-transport",
        title: "Transport and excretion",
        outcome: "Trace double circulation in humans and explain how a nephron forms urine.",
        why: "Circulation and excretion are the highest-yield diagram pathways in Life Processes.",
        minutes: 18,
        misconceptions: [
          ["Arteries always carry oxygenated blood.", "The pulmonary artery carries deoxygenated blood from the right ventricle to the lungs."],
          ["Urine is simply filtered blood.", "After filtration, glucose, amino acids and most water are selectively reabsorbed; the remaining fluid is urine."],
        ],
        worked: {
          problem: "Trace a drop of blood from the right atrium to the aorta and state where it picks up oxygen.",
          steps: [
            "Right atrium → tricuspid valve → right ventricle.",
            "Right ventricle → pulmonary valve → pulmonary artery → lungs.",
            "In the alveolar capillaries the blood loses carbon dioxide and gains oxygen.",
            "Pulmonary veins → left atrium → bicuspid valve → left ventricle → aortic valve → aorta.",
          ],
          answer: "Right atrium → right ventricle → pulmonary artery → lungs → pulmonary veins → left atrium → left ventricle → aorta; oxygen is picked up in the lungs.",
        },
        quick: [
          quick("The chamber with the thickest muscular wall is the", "left ventricle", ["right ventricle", "left atrium", "right atrium"], "It pumps blood to the whole body.", "The left ventricle pumps oxygenated blood into the aorta at high pressure, so its wall is thickest."),
          quick("Double circulation means that blood", "passes through the heart twice in one complete circuit", ["is pumped only to the lungs", "flows in two directions in arteries", "mixes freely in the heart"], "There are separate pulmonary and systemic circuits.", "Blood goes heart → lungs → heart → body → heart, so it passes through the heart twice per circuit."),
          quick("Which vessel carries oxygenated blood towards the heart?", "Pulmonary vein", ["Pulmonary artery", "Aorta", "Vena cava"], "It is the exception to 'veins carry deoxygenated blood'.", "Pulmonary veins return oxygenated blood from the lungs to the left atrium."),
          quick("The functional unit of the kidney is the", "nephron", ["neuron", "alveolus", "villus"], "It contains a glomerulus and a renal tubule.", "Each kidney has about a million nephrons, which filter blood and form urine."),
          quick("Glucose is absent from normal urine because it is", "reabsorbed in the proximal tubule", ["filtered out completely", "destroyed by the kidney", "converted to urea"], "Useful molecules are reclaimed after filtration.", "Glucose, amino acids and most water are selectively reabsorbed; glucose should not appear in urine."),
        ],
      },
    ],
  },
  {
    id: "10-control-coordination",
    no: 6,
    title: "Control and Coordination",
    subject: "biology",
    blurb: "Neurons, reflexes, the brain and chemical coordination in plants and humans.",
    weightage: 7,
    study: {
      overview: [
        "Animals need fast electrical signals and slower chemical signals to coordinate movement, maintain internal balance and respond to the environment. Plants cannot move from place to place, so they coordinate growth and responses using hormones.",
        "This chapter links structure to response: a neuron's shape explains impulse direction, the spinal cord explains reflex speed, and each endocrine gland explains a specific disorder when it under- or over-secretes.",
      ],
      keyIdeas: [
        "A neuron receives impulses at its dendrites, carries them along the axon and passes them to the next cell across a synapse using neurotransmitters.",
        "A reflex action is a rapid, involuntary, protective response coordinated by the spinal cord through a reflex arc.",
        "The cerebrum controls thinking, memory and voluntary action; the cerebellum coordinates balance and posture; the medulla controls breathing, heartbeat and blood pressure.",
        "The somatic nervous system controls skeletal muscles voluntarily; the autonomic nervous system controls smooth muscle, cardiac muscle and glands involuntarily.",
        "Hormones are chemical messengers secreted by ductless glands into the blood and act on target cells with specific receptors.",
        "Plant hormones regulate growth and responses: auxin promotes cell elongation, gibberellin promotes stem growth, cytokinin promotes cell division, abscisic acid inhibits growth and ethylene promotes ripening.",
      ],
      formulas: [
        { name: "Impulse pathway", formula: "Receptor → sensory neuron → CNS → motor neuron → effector" },
        { name: "Reflex arc", formula: "Stimulus → receptor → sensory neuron → relay neuron → motor neuron → effector" },
        { name: "Synaptic transmission", formula: "Electrical impulse → neurotransmitter → electrical impulse" },
        { name: "Hormone route", formula: "Endocrine gland → blood → target organ" },
        { name: "Blood glucose control", formula: "Insulin lowers glucose; glucagon raises it" },
        { name: "Thyroxine", formula: "Iodine is needed for thyroxine synthesis" },
        { name: "Plant hormone actions", formula: "Auxin: elongation; gibberellin: stem growth; cytokinin: division; ABA: inhibition; ethylene: ripening" },
      ],
      branches: [
        { title: "Neuron and impulse", leaves: ["Dendrite", "Cell body", "Axon and myelin", "Synapse and neurotransmitter"] },
        { title: "Reflex action", leaves: ["Receptor", "Sensory neuron", "Spinal cord relay", "Motor neuron and effector"] },
        { title: "Brain and nerves", leaves: ["Cerebrum", "Cerebellum", "Medulla oblongata", "Somatic and autonomic divisions"] },
        { title: "Hormones", leaves: ["Pituitary, thyroid, pancreas, adrenal", "Gonads and sex hormones", "Feedback control", "Plant growth regulators"] },
      ],
      examTips: [
        "Draw the reflex arc with arrows from receptor to effector; label the spinal cord and relay neuron.",
        "Pair each brain region with one clear function rather than writing a paragraph about the whole brain.",
        "For hormones, write gland → hormone → function → disorder; this covers most one-mark and three-mark questions.",
      ],
      shortNotes: [
        {
          heading: "Reflex arc in order",
          points: [
            "Stimulus is detected by a receptor in the skin, eye or other organ.",
            "The sensory neuron carries the impulse to the spinal cord, where a relay neuron passes it on.",
            "The motor neuron carries it to an effector, usually a muscle, which contracts.",
          ],
        },
        {
          heading: "Three brain regions",
          points: [
            "Cerebrum: largest region; thinking, memory, reasoning and voluntary movement.",
            "Cerebellum: balance, posture and coordination of precise movements.",
            "Medulla oblongata: involuntary centres for breathing, heartbeat and blood pressure.",
          ],
        },
        {
          heading: "Hormone pairs",
          points: [
            "Pituitary — growth hormone; excess causes gigantism, deficiency causes dwarfism.",
            "Thyroid — thyroxine; iodine deficiency causes goitre.",
            "Pancreas — insulin; deficiency causes diabetes mellitus with glucose in urine.",
            "Adrenal — adrenaline; prepares the body for emergency action.",
          ],
        },
      ],
      diagrams: [
        {
          name: "neuron",
          caption: "Neuron: dendrites, cell body, axon, myelin sheath and axon terminals",
          note: "Mark the direction of the impulse and the synapse with the next neuron.",
        },
        {
          name: "reflex-arc",
          caption: "Reflex arc: receptor, sensory neuron, spinal cord, motor neuron and effector",
          note: "Trace the arrow direction and explain why the brain is not needed for the immediate response.",
        },
      ],
    },
    concepts: [
      {
        id: "10-control-neuron",
        title: "Neurons, impulses and reflex action",
        outcome: "Describe how a neuron carries an impulse and how a reflex arc produces a rapid involuntary response.",
        why: "The neuron and reflex-arc diagrams are the most frequently labelled diagrams in this chapter.",
        minutes: 15,
        misconceptions: [
          ["Reflex actions are decided by the brain.", "The spinal cord coordinates the reflex; the brain is informed afterwards and may modify later responses."],
          ["An impulse crosses a synapse as electricity.", "The electrical impulse triggers release of a chemical neurotransmitter, which carries the signal across the synaptic cleft."],
        ],
        worked: {
          problem: "A person touches a hot pan and pulls the hand away before feeling pain. Explain the pathway.",
          steps: [
            "Heat stimulates thermoreceptors in the skin of the hand.",
            "The sensory neuron carries the impulse to the spinal cord, where a relay neuron passes it to a motor neuron.",
            "The motor neuron stimulates the arm muscle (effector) to contract, pulling the hand away.",
            "A parallel impulse travels up the spinal cord to the cerebrum, so pain is felt after the withdrawal.",
          ],
          answer: "Receptor → sensory neuron → spinal cord → motor neuron → muscle; the brain receives the pain signal after the reflex.",
        },
        quick: [
          quick("The gap between two adjacent neurons is called a", "synapse", ["node of Ranvier", "dendrite", "neurolemma"], "It is a tiny space crossed by a chemical.", "The synaptic cleft separates the axon terminal of one neuron from the dendrite or cell body of the next."),
          quick("Which part of a neuron receives impulses from receptors or other neurons?", "Dendrites", ["Axon", "Myelin sheath", "Axon terminals"], "They are short branching projections around the cell body.", "Dendrites receive stimuli and carry impulses towards the cell body."),
          quick("The correct sequence in a reflex arc is", "receptor → sensory neuron → spinal cord → motor neuron → effector", ["receptor → motor neuron → spinal cord → sensory neuron → effector", "receptor → sensory neuron → brain → motor neuron → effector", "effector → motor neuron → spinal cord → sensory neuron → receptor"], "Follow the direction of the impulse from stimulus to response.", "The sensory neuron brings the impulse in, the spinal cord relays it, and the motor neuron carries it out to the effector."),
          quick("The myelin sheath around an axon", "insulates the axon and speeds up transmission", ["produces neurotransmitters", "stores genetic material", "absorbs nutrients from blood"], "It is a fatty covering interrupted at nodes.", "Myelin insulates the axon, allowing saltatory conduction and faster impulse transmission."),
          quick("A reflex action is best described as", "rapid, involuntary and protective", ["slow, learned and deliberate", "voluntary and consciously controlled", "hormonal and long-lasting"], "Think of blinking or withdrawing from a hot object.", "Reflex actions are quick, automatic responses that protect the body from harm."),
        ],
      },
      {
        id: "10-control-brain",
        title: "The brain and the nervous system",
        outcome: "Relate the major brain regions to their functions and distinguish voluntary from involuntary nervous actions.",
        why: "Brain-region matching and the somatic/autonomic distinction are common objective and short-answer questions.",
        minutes: 12,
        misconceptions: [
          ["The cerebellum controls intelligence and memory.", "The cerebrum handles thinking and memory; the cerebellum coordinates balance, posture and movement."],
          ["The medulla oblongata is part of the cerebrum.", "It is part of the hindbrain and controls involuntary functions such as breathing and heartbeat."],
        ],
        worked: {
          problem: "After a head injury, a person can solve problems normally but staggers while walking. Which brain region is most likely affected?",
          steps: [
            "Problem-solving and reasoning depend on the cerebrum, which appears to be working.",
            "Walking requires balance, posture and coordination of muscle groups.",
            "These functions are controlled by the cerebellum, so injury there produces an unsteady gait.",
          ],
          answer: "The cerebellum is most likely affected.",
        },
        quick: [
          quick("The largest part of the human brain is the", "cerebrum", ["cerebellum", "medulla oblongata", "spinal cord"], "It is divided into two cerebral hemispheres.", "The cerebrum controls thinking, memory, reasoning and voluntary actions."),
          quick("Balance and posture are coordinated by the", "cerebellum", ["cerebrum", "medulla oblongata", "hypothalamus"], "It lies at the back of the brain, below the cerebrum.", "The cerebellum coordinates voluntary movements and maintains balance and posture."),
          quick("The centre controlling heartbeat and breathing is the", "medulla oblongata", ["cerebrum", "cerebellum", "spinal cord"], "It is the lowest part of the brainstem.", "The medulla contains involuntary centres for heartbeat, breathing, blood pressure and swallowing."),
          quick("Which of these is an involuntary action?", "Heartbeat", ["Writing", "Speaking", "Walking"], "You do not consciously start it.", "Heartbeat is controlled by the autonomic nervous system and the medulla, not by conscious choice."),
          quick("The autonomic nervous system controls", "involuntary activities of internal organs", ["voluntary movements of limbs", "conscious thought and memory", "the perception of light only"], "It supplies smooth muscle, cardiac muscle and glands.", "Autonomic nerves regulate digestion, heartbeat, breathing and gland secretion without conscious control."),
        ],
      },
      {
        id: "10-control-hormones",
        title: "Hormones in humans and plants",
        outcome: "Match endocrine glands to their hormones and functions, and explain how plant hormones control growth and responses.",
        why: "Hormone-disorder pairs and plant growth regulators are high-frequency one-mark questions.",
        minutes: 16,
        misconceptions: [
          ["Hormones travel along nerves.", "Hormones are secreted into the blood and reach target cells that have specific receptors."],
          ["Auxin inhibits shoot growth.", "Auxin promotes cell elongation; unequal elongation on the shaded side bends the shoot towards light."],
        ],
        worked: {
          problem: "A 12-year-old is unusually tall for his age and has very large hands and feet. Which hormone is likely in excess, and which gland secretes it?",
          steps: [
            "Growth of the skeleton is controlled mainly by growth hormone.",
            "Growth hormone is secreted by the anterior pituitary gland.",
            "Excess before the epiphyseal plates close causes gigantism, with excessive growth of long bones and extremities.",
          ],
          answer: "Excess growth hormone from the anterior pituitary gland (gigantism).",
        },
        quick: [
          quick("The master endocrine gland is the", "pituitary", ["thyroid", "adrenal", "pancreas"], "It lies at the base of the brain and controls other glands.", "The pituitary secretes growth hormone and hormones that stimulate the thyroid, adrenal cortex and gonads."),
          quick("Thyroxine synthesis requires the element", "iodine", ["iron", "calcium", "phosphorus"], "Iodised salt supplies it.", "Thyroxine contains iodine; deficiency causes goitre and, in children, stunted physical and mental development."),
          quick("Insulin is secreted by the", "pancreas", ["liver", "adrenal gland", "thyroid gland"], "Look for the gland with islets of Langerhans.", "Beta cells of the pancreatic islets secrete insulin, which lowers blood glucose."),
          quick("Which plant hormone closes stomata and inhibits growth under stress?", "Abscisic acid", ["Auxin", "Gibberellin", "Cytokinin"], "It is often called the stress hormone.", "Abscisic acid promotes seed dormancy and stomatal closure and inhibits growth during drought."),
          quick("A shoot bends towards light because auxin", "accumulates on the shaded side and elongates those cells more", ["accumulates on the lit side and stops growth there", "is destroyed on the shaded side", "moves down to the roots and inhibits them"], "The shaded side grows longer, so the shoot curves towards the light.", "Auxin moves away from light and stimulates greater cell elongation on the darker side, bending the shoot towards the light."),
        ],
      },
    ],
  },
  {
    id: "10-reproduction",
    no: 7,
    title: "How do Organisms Reproduce?",
    subject: "biology",
    blurb: "Asexual reproduction, flowers, fertilisation and human reproductive health.",
    weightage: 8,
    study: {
      overview: [
        "Reproduction produces new individuals and ensures that a species continues. Asexual reproduction uses one parent and no gamete fusion, while sexual reproduction combines gametes from two parents and generates variation.",
        "The chapter moves from simple fission and budding to the flower, then to human reproduction and contraception. Diagrams matter: a correctly labelled flower or a clear fertilisation sequence often carries most of the marks.",
      ],
      keyIdeas: [
        "Asexual reproduction produces offspring that are genetically similar to the parent, usually by mitosis.",
        "Binary fission, multiple fission, budding, fragmentation, regeneration, spore formation and vegetative propagation are the main asexual modes.",
        "DNA copying is not perfectly error-free, so even asexual offspring can show slight variation.",
        "The stamen is the male part of a flower and the carpel is the female part; pollination transfers pollen, and fertilisation fuses gametes.",
        "Double fertilisation in angiosperms produces a diploid zygote and a triploid primary endosperm nucleus.",
        "In humans, fertilisation occurs in the fallopian tube, implantation occurs in the uterus, and the placenta exchanges materials without mixing maternal and fetal blood.",
        "Contraception may be barrier, hormonal, intrauterine or surgical; only barrier methods also reduce the risk of sexually transmitted infections.",
      ],
      formulas: [
        { name: "Asexual reproduction", formula: "One parent → genetically similar offspring, no gamete fusion" },
        { name: "Pollination to seed", formula: "Pollination → fertilisation → zygote → embryo → seed" },
        { name: "Double fertilisation", formula: "Male gamete (n) + egg (n) → zygote (2n); male gamete (n) + two polar nuclei (2n) → endosperm (3n)" },
        { name: "Human chromosome number", formula: "Body cells 46; gametes 23; zygote 46" },
        { name: "Gestation period", formula: "About 280 days (9 months)" },
        { name: "Ovulation in a 28-day cycle", formula: "Around day 14" },
        { name: "Contraception groups", formula: "Barrier, hormonal, intrauterine device, surgical" },
      ],
      branches: [
        { title: "Asexual reproduction", leaves: ["Binary and multiple fission", "Budding and fragmentation", "Regeneration and spores", "Vegetative propagation and tissue culture"] },
        { title: "Flower structure", leaves: ["Sepals and petals", "Stamen: anther and filament", "Carpel: stigma, style and ovary", "Ovules inside the ovary"] },
        { title: "Pollination and fertilisation", leaves: ["Self and cross pollination", "Wind, water and insect agents", "Pollen tube and double fertilisation", "Seed and fruit formation"] },
        { title: "Human reproduction", leaves: ["Male and female organs", "Menstruation and ovulation", "Fertilisation, implantation and placenta", "Contraception and reproductive health"] },
      ],
      examTips: [
        "Label a flower with anther, filament, stigma, style, ovary and ovule; write the function beside each label if space allows.",
        "Never use pollination and fertilisation as synonyms; define both in the same answer if the question asks you to distinguish them.",
        "For contraception, name the method and its mode of action; mention STI protection only for barrier methods.",
      ],
      shortNotes: [
        {
          heading: "Asexual modes and examples",
          points: [
            "Binary fission: Amoeba, Paramecium; multiple fission: Plasmodium.",
            "Budding: yeast, Hydra; fragmentation: Spirogyra; regeneration: Planaria.",
            "Spore formation: Rhizopus; vegetative propagation: potato, sugarcane, Bryophyllum, ginger.",
          ],
        },
        {
          heading: "Flower to fruit",
          points: [
            "Ovule → seed; ovary → fruit; zygote → embryo.",
            "Integuments → seed coat; primary endosperm nucleus → endosperm.",
            "Pollination is pollen transfer; fertilisation is the fusion of male and female gametes.",
          ],
        },
        {
          heading: "Human reproduction timeline",
          points: [
            "Sperm meets the ovum in the fallopian tube; the zygote divides and travels to the uterus.",
            "Implantation occurs in the endometrium; the placenta exchanges nutrients, gases and wastes.",
            "Gestation lasts about nine months; barrier contraception also reduces STI transmission.",
          ],
        },
      ],
      diagrams: [
        {
          name: "flower",
          caption: "Flower: sepals, petals, stamen (anther and filament) and carpel (stigma, style and ovary)",
          note: "Cut a longitudinal section through the ovary to show ovules and the pollen tube path.",
        },
      ],
    },
    concepts: [
      {
        id: "10-repro-asexual",
        title: "Asexual reproduction",
        outcome: "Compare the main modes of asexual reproduction and explain why they produce genetically similar offspring.",
        why: "Mode-to-example matching and the DNA-copying argument are common one-mark and three-mark questions.",
        minutes: 14,
        misconceptions: [
          ["Asexual reproduction produces exact clones.", "Offspring are genetically similar, but errors during DNA copying can introduce slight variation."],
          ["Regeneration always produces a new organism.", "Regeneration of a lost part is repair; it is reproduction only when a whole organism forms, as in Planaria."],
        ],
        worked: {
          problem: "A gardener wants many rose plants with exactly the same flower colour as one prized plant. Which method should be used and why?",
          steps: [
            "Seeds would involve sexual reproduction and may produce different combinations of traits.",
            "Stem cuttings use vegetative propagation: a piece of stem grows roots and becomes a new plant.",
            "The new plants arise by mitosis from the parent's cells, so their genotype is preserved.",
          ],
          answer: "Use stem cuttings (vegetative propagation), because mitosis preserves the parent's genotype.",
        },
        quick: [
          quick("Binary fission is the mode of reproduction in", "Amoeba", ["yeast", "Hydra", "Spirogyra"], "A single cell divides into two daughter cells.", "Amoeba reproduces by binary fission, producing two similar daughter cells."),
          quick("Which organism reproduces by budding?", "Hydra", ["Amoeba", "Spirogyra", "Rhizopus"], "A small outgrowth develops into a new individual.", "Hydra forms buds on its body wall; yeast also reproduces by budding."),
          quick("Rhizopus reproduces mainly by", "spore formation", ["binary fission", "budding", "vegetative propagation"], "Look for the black sporangia on mould.", "Rhizopus produces spores inside sporangia; each spore can grow into a new individual."),
          quick("The 'eyes' of a potato used for planting are", "buds on the tuber", ["seeds", "roots", "leaves"], "They are small growing points on the tuber surface.", "Potato tubers bear eyes, which are buds that grow into new plants by vegetative propagation."),
          quick("Which process is NOT a form of asexual reproduction?", "Fusion of male and female gametes", ["Binary fission", "Budding", "Vegetative propagation"], "Asexual reproduction does not involve gamete fusion.", "Gamete fusion is sexual reproduction; the other three produce offspring from one parent without fertilisation."),
        ],
      },
      {
        id: "10-repro-flower",
        title: "Flowers, pollination and fertilisation",
        outcome: "Describe flower structure, pollination, fertilisation and the formation of seed and fruit.",
        why: "The flower diagram and the pollination-versus-fertilisation distinction are repeatedly examined.",
        minutes: 16,
        misconceptions: [
          ["Pollination and fertilisation are the same process.", "Pollination is the transfer of pollen to a stigma; fertilisation is the fusion of gametes inside the ovule."],
          ["All flowers have both stamens and carpels.", "Unisexual flowers such as papaya and cucumber have only one of the two."],
        ],
        worked: {
          problem: "After a flower is fertilised, state what happens to the ovule, ovary, zygote and integuments.",
          steps: [
            "The zygote divides and develops into the embryo inside the ovule.",
            "The ovule matures into the seed, and its integuments become the seed coat.",
            "The ovary enlarges and becomes the fruit, which protects the seeds.",
            "The primary endosperm nucleus develops into endosperm, the food store for the embryo.",
          ],
          answer: "Ovule → seed; ovary → fruit; zygote → embryo; integuments → seed coat.",
        },
        quick: [
          quick("The male reproductive part of a flower is the", "stamen", ["carpel", "sepal", "petal"], "It produces pollen.", "The stamen consists of an anther, which makes pollen, and a filament that supports it."),
          quick("The female reproductive part of a flower is the", "carpel", ["stamen", "sepal", "pedicel"], "It contains the ovules.", "The carpel (pistil) consists of the stigma, style and ovary."),
          quick("Pollen grains are produced in the", "anther", ["stigma", "ovary", "filament"], "It is the knob-like part of the stamen.", "The anther contains pollen sacs in which pollen grains develop."),
          quick("Double fertilisation in a flowering plant produces", "a zygote and a primary endosperm nucleus", ["two zygotes", "four zygotes", "only endosperm"], "Two male gametes take part in two different fusions.", "One male gamete fuses with the egg to form the zygote; the other fuses with two polar nuclei to form the triploid endosperm nucleus."),
          quick("Which feature is typical of a wind-pollinated flower?", "Feathery stigma and large amounts of light pollen", ["Bright petals and nectar", "Strong scent and sticky pollen", "Closed petals that trap insects"], "Wind is an unreliable carrier, so much pollen is needed.", "Wind-pollinated flowers produce abundant light, dry pollen and have exposed, feathery stigmas to catch it."),
        ],
      },
      {
        id: "10-repro-human",
        title: "Human reproduction and contraception",
        outcome: "Trace human fertilisation and development, and evaluate methods of contraception.",
        why: "Human reproductive organs, the placenta and contraception are frequent application questions.",
        minutes: 17,
        misconceptions: [
          ["Fertilisation occurs in the uterus.", "It normally occurs in the fallopian tube; the zygote then travels to the uterus for implantation."],
          ["Fetal and maternal blood mix in the placenta.", "They are separated by thin membranes; nutrients, gases and wastes diffuse across without the bloods mixing."],
        ],
        worked: {
          problem: "A couple wants to avoid pregnancy and also reduce the risk of sexually transmitted infections. Which contraceptive method is most suitable and why?",
          steps: [
            "Hormonal pills and intrauterine devices prevent pregnancy but do not form a barrier against pathogens.",
            "A condom is a barrier method that stops sperm from reaching the egg.",
            "The latex barrier also reduces the exchange of body fluids, lowering the risk of many sexually transmitted infections.",
          ],
          answer: "Use a condom: it prevents sperm–egg contact and also reduces STI transmission.",
        },
        quick: [
          quick("Fertilisation in humans normally occurs in the", "fallopian tube", ["uterus", "cervix", "vagina"], "It is the tube connecting the ovary to the uterus.", "The ovum is fertilised in the fallopian tube, usually within a day of ovulation."),
          quick("Sperm are produced in the", "testes", ["ovaries", "prostate gland", "seminal vesicles"], "Look for the male gonads inside the scrotum.", "Sperm are produced in the seminiferous tubules of the testes; the testes also secrete testosterone."),
          quick("The placenta allows", "exchange of nutrients, gases and wastes between mother and fetus", ["free mixing of maternal and fetal blood", "production of sperm", "storage of urine"], "It is a temporary organ attached to the uterine wall.", "The placenta brings maternal and fetal blood close together for exchange, but the two bloods do not mix."),
          quick("Menstruation occurs when", "the endometrium breaks down because fertilisation did not occur", ["fertilisation has just occurred", "ovulation is about to occur", "pregnancy is well established"], "The thickened lining is no longer needed.", "Without fertilisation, progesterone falls and the endometrium is shed with blood and mucus."),
          quick("Vasectomy is a contraceptive method in which the", "vas deferens is cut and tied", ["ovaries are removed", "uterus is removed", "testes are removed"], "It blocks the path of sperm, not hormone production.", "Vasectomy blocks the vas deferens so sperm cannot leave the body; testosterone production continues."),
        ],
      },
    ],
  },
  {
    id: "10-heredity",
    no: 8,
    title: "Heredity",
    subject: "biology",
    blurb: "Mendel's laws, monohybrid and dihybrid crosses, variation and sex determination.",
    weightage: 8,
    study: {
      overview: [
        "Heredity is the transmission of characters from parents to offspring; variation is the difference between individuals. Mendel's experiments on pea plants turned these observations into a predictive set of laws.",
        "Board questions reward correct genetic notation. Write the parental genotypes, list the gametes, complete a Punnett square and only then state the ratio. A bare 3:1 or 9:3:3:1 without the cross rarely earns full marks.",
      ],
      keyIdeas: [
        "A gene is a segment of DNA that controls a trait; alleles are alternative forms of the same gene.",
        "A dominant allele expresses its trait in a heterozygote, while a recessive allele is expressed only in a homozygote.",
        "The law of dominance and the law of segregation explain the monohybrid F2 ratio of 3 : 1 and the genotype ratio 1 : 2 : 1.",
        "The law of independent assortment explains the dihybrid F2 ratio of 9 : 3 : 3 : 1 when the two gene pairs assort independently.",
        "A test cross with a homozygous recessive parent identifies whether a dominant-looking individual is homozygous or heterozygous.",
        "Human females are XX and males are XY; the father's sperm determines the sex of the child, with about a 1 : 1 chance.",
        "Acquired traits are not normally inherited; inherited variation comes from DNA copying errors, recombination and random fertilisation.",
      ],
      formulas: [
        { name: "Monohybrid F2 phenotype", formula: "3 dominant : 1 recessive" },
        { name: "Monohybrid F2 genotype", formula: "1 homozygous dominant : 2 heterozygous : 1 homozygous recessive" },
        { name: "Dihybrid F2 phenotype", formula: "9 : 3 : 3 : 1" },
        { name: "Test cross", formula: "Tt × tt → 1 Tt : 1 tt" },
        { name: "Gamete types", formula: "2ⁿ types for n heterozygous gene pairs" },
        { name: "Sex determination", formula: "XX (female) × XY (male) → 1 female : 1 male" },
        { name: "Probability", formula: "P(event) = favourable outcomes / total outcomes" },
      ],
      branches: [
        { title: "Inheritance vocabulary", leaves: ["Gene and allele", "Genotype and phenotype", "Homozygous and heterozygous", "Dominant and recessive"] },
        { title: "Monohybrid cross", leaves: ["Parental generation", "F1 and F2", "Punnett square", "Test cross"] },
        { title: "Dihybrid cross", leaves: ["Two traits together", "Independent assortment", "9 : 3 : 3 : 1", "Recombinant phenotypes"] },
        { title: "Sex and variation", leaves: ["XX and XY", "Father determines sex", "Acquired versus inherited", "Sources of variation"] },
      ],
      examTips: [
        "Define symbols at the start, for example T = tall and t = dwarf, and use the same letter for both alleles of a gene.",
        "Write gametes above and beside the Punnett square, and label the phenotypes of the four or sixteen boxes.",
        "Do not confuse the phenotype ratio with the genotype ratio; 3 : 1 describes appearance, 1 : 2 : 1 describes alleles.",
      ],
      shortNotes: [
        {
          heading: "Mendel's laws",
          points: [
            "Law of dominance: the dominant allele expresses itself in a heterozygote.",
            "Law of segregation: the two alleles of a gene separate during gamete formation.",
            "Law of independent assortment: alleles of different genes assort independently when they are on different chromosomes.",
          ],
        },
        {
          heading: "Ratios to remember",
          points: [
            "Monohybrid F2: 3 dominant : 1 recessive; genotypes 1 : 2 : 1.",
            "Dihybrid F2: 9 : 3 : 3 : 1.",
            "Test cross Tt × tt: 1 tall : 1 dwarf.",
          ],
        },
        {
          heading: "Sex determination",
          points: [
            "Human body cells have 22 pairs of autosomes and one pair of sex chromosomes.",
            "Females are XX and produce only X eggs; males are XY and produce X or Y sperm.",
            "An X sperm gives a daughter and a Y sperm gives a son, so the father determines sex.",
          ],
        },
      ],
      diagrams: [
        {
          name: "flower",
          caption: "Pea flower: the model system Mendel used for his breeding experiments",
          note: "Mendel removed the anthers of a flower to prevent self-pollination and transferred pollen from another plant with a brush.",
        },
      ],
    },
    concepts: [
      {
        id: "10-heredity-mendel",
        title: "Mendel and the monohybrid cross",
        outcome: "Use Mendel's monohybrid cross to predict offspring ratios and explain dominance and segregation.",
        why: "The monohybrid cross is the model for every genetics calculation in the paper.",
        minutes: 15,
        misconceptions: [
          ["A dominant allele is the more common allele in a population.", "Dominance describes expression in a heterozygote, not how frequently the allele occurs."],
          ["Acquired traits such as a scar are passed to children.", "Only genetic changes in gametes are inherited; acquired body changes are not."],
        ],
        worked: {
          problem: "In pea plants, tall (T) is dominant over dwarf (t). Cross two heterozygous tall plants and give the phenotype and genotype ratios of the offspring.",
          steps: [
            "Parents: Tt × Tt. Each produces gametes T and t in equal numbers.",
            "Punnett square: TT, Tt, Tt, tt.",
            "Phenotypes: TT and Tt are tall (3), tt is dwarf (1).",
            "Genotypes: 1 TT : 2 Tt : 1 tt.",
          ],
          answer: "Phenotype ratio 3 tall : 1 dwarf; genotype ratio 1 TT : 2 Tt : 1 tt.",
        },
        quick: [
          quick("Alternative forms of the same gene are called", "alleles", ["chromosomes", "gametes", "phenotypes"], "They occupy the same locus on homologous chromosomes.", "Alleles are different versions of a gene, such as T and t for plant height."),
          quick("An organism with the genotype Tt is", "heterozygous", ["homozygous dominant", "homozygous recessive", "haploid"], "The two alleles are different.", "Tt has one dominant and one recessive allele, so it is heterozygous."),
          quick("The phenotype ratio of the F2 generation of a monohybrid cross is", "3 : 1", ["1 : 1", "1 : 2 : 1", "9 : 3 : 3 : 1"], "Three dominant-looking offspring for every recessive one.", "A Tt × Tt cross gives three tall plants and one dwarf plant, a 3 : 1 phenotype ratio."),
          quick("A test cross uses an individual of unknown genotype crossed with a", "homozygous recessive parent", ["homozygous dominant parent", "heterozygous parent", "haploid gamete only"], "The recessive parent can reveal hidden alleles.", "If any recessive offspring appear, the unknown parent must be heterozygous."),
          quick("If T is tall and t is dwarf, a Tt plant is", "tall", ["dwarf", "medium height", "unable to grow"], "The dominant allele determines the appearance.", "T is dominant, so Tt expresses the tall phenotype even though it carries a dwarf allele."),
        ],
      },
      {
        id: "10-heredity-dihybrid",
        title: "Dihybrid crosses and independent assortment",
        outcome: "Use a dihybrid cross to explain independent assortment and the 9 : 3 : 3 : 1 ratio.",
        why: "Dihybrid questions test whether you can track two gene pairs without confusing gametes or ratios.",
        minutes: 15,
        misconceptions: [
          ["A dihybrid cross studies one trait at a time.", "It follows two different traits together, such as seed shape and seed colour."],
          ["The 9 : 3 : 3 : 1 ratio applies to any two genes.", "It requires the genes to assort independently, which usually means they are on different chromosome pairs."],
        ],
        worked: {
          problem: "Cross two pea plants heterozygous for round yellow seeds (RrYy × RrYy). State the phenotypes and their ratio.",
          steps: [
            "Each parent produces four gametes: RY, Ry, rY and ry.",
            "A 4 × 4 Punnett square gives 16 equally likely combinations.",
            "Nine have at least one R and one Y: round yellow.",
            "Three are R_yy: round green. Three are rrY_: wrinkled yellow. One is rryy: wrinkled green.",
          ],
          answer: "9 round yellow : 3 round green : 3 wrinkled yellow : 1 wrinkled green.",
        },
        quick: [
          quick("The F2 phenotype ratio of a typical dihybrid cross is", "9 : 3 : 3 : 1", ["3 : 1", "1 : 2 : 1", "1 : 1 : 1 : 1"], "Sixteen boxes are grouped into four phenotypes.", "Independent assortment of two gene pairs gives 9 : 3 : 3 : 1 in the F2 generation."),
          quick("The law of independent assortment applies when the two genes are on", "different chromosome pairs", ["the same chromosome only", "the same locus", "the sex chromosomes only"], "The genes must be able to assort without being linked.", "Genes on different chromosomes are distributed independently during gamete formation."),
          quick("How many types of gametes can an RrYy plant produce?", "4", ["1", "2", "16"], "List the combinations of one allele from each gene.", "The gametes are RY, Ry, rY and ry, so there are four types."),
          quick("In RrYy × RrYy, the fraction of offspring that are wrinkled green is", "1/16", ["3/16", "9/16", "1/4"], "Wrinkled green requires rr and yy together.", "The double homozygous recessive combination occupies one of the sixteen Punnett square boxes."),
          quick("In a cross between RRYY and rryy plants, which F2 phenotype is a parental type?", "Round yellow", ["Round green", "Wrinkled yellow", "Round green and wrinkled yellow"], "Parental types resemble the original P generation.", "The P generation was round yellow and wrinkled green, so round yellow is parental; the other two combinations are recombinants."),
        ],
      },
      {
        id: "10-heredity-sex",
        title: "Sex determination and variation",
        outcome: "Explain sex determination in humans and distinguish inherited from acquired variation.",
        why: "Sex-determination probability and the inherited/acquired distinction are common application questions.",
        minutes: 12,
        misconceptions: [
          ["The mother determines the baby's sex.", "The mother always contributes an X chromosome; the father contributes either X or Y."],
          ["Having several daughters makes the next child more likely to be a son.", "Each fertilisation is independent, so the probability remains about one half."],
        ],
        worked: {
          problem: "A couple has three daughters. What is the probability that their next child is a son? Explain.",
          steps: [
            "The mother produces eggs with only an X chromosome.",
            "The father produces X-bearing and Y-bearing sperm in approximately equal numbers.",
            "A Y sperm with an X egg gives XY (a son); an X sperm with an X egg gives XX (a daughter).",
            "Previous children do not affect the next fertilisation, so the probability stays 1/2.",
          ],
          answer: "1/2 (50%), because each fertilisation is independent and the father contributes X or Y with equal chance.",
        },
        quick: [
          quick("The sex chromosomes of a human male are", "XY", ["XX", "YY", "XO"], "One chromosome is shorter and carries fewer genes.", "Males have one X and one Y chromosome; females have two X chromosomes."),
          quick("The sex chromosomes of a human female are", "XX", ["XY", "YY", "XO"], "Both are of the same type.", "Females have two X chromosomes, one inherited from each parent."),
          quick("The sex of a human child is determined by the", "father's sperm", ["mother's egg", "placenta", "number of autosomes"], "The egg always carries X.", "A sperm carrying X produces a daughter; a sperm carrying Y produces a son."),
          quick("The probability that a child is a son is", "1/2", ["1/4", "3/4", "1"], "The father produces X and Y sperm in equal numbers.", "Half the sperm carry X and half carry Y, so the chance of XY is one half."),
          quick("Which of these is an acquired trait?", "A scar from an injury", ["Colour blindness", "Blood group", "Attached earlobes"], "It results from the environment or an accident, not from genes.", "Acquired traits such as scars or learned skills are not encoded in gametes and are not inherited."),
        ],
      },
    ],
  },
];
