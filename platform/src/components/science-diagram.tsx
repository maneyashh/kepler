import type { ScienceDiagramName } from "@/content/types";

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Label({
  x,
  y,
  children,
  size = 12,
  anchor = "middle",
  bold = false,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  size?: number;
  anchor?: "start" | "middle" | "end";
  bold?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill="currentColor"
      textAnchor={anchor}
      fontFamily="var(--font-display), system-ui, sans-serif"
      fontWeight={bold ? 700 : 500}
    >
      {children}
    </text>
  );
}

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 460 280" role="img" aria-label={title} className="h-auto w-full">
      <title>{title}</title>
      <defs>
        <marker id="sci-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="currentColor" />
        </marker>
      </defs>
      <g>{children}</g>
    </svg>
  );
}

function Dot({ x, y, r = 4 }: { x: number; y: number; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill="currentColor" opacity={0.65} />;
}

function Arrow({
  x1,
  y1,
  x2,
  y2,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} {...line} markerEnd="url(#sci-arrow)" />;
}

export function ScienceDiagram({
  name,
  className = "",
}: {
  name: ScienceDiagramName;
  className?: string;
}) {
  const diagram = (() => {
    switch (name) {
      case "states-of-matter":
        return (
          <Frame title="Particle arrangement in solids, liquids and gases">
            {[
              { x: 20, label: "Solid", dots: [[50, 100], [90, 100], [70, 130], [50, 160], [90, 160], [70, 190]], note: "Fixed positions" },
              { x: 170, label: "Liquid", dots: [[200, 100], [240, 120], [270, 100], [210, 150], [250, 165], [285, 145]], note: "Can slide" },
              { x: 320, label: "Gas", dots: [[350, 70], [410, 100], [370, 140], [420, 175], [345, 185], [395, 220]], note: "Far apart" },
            ].map((group) => (
              <g key={group.label}>
                <rect x={group.x} y={55} width={120} height={175} rx={12} {...line} opacity={0.45} />
                <Label x={group.x + 60} y={40} bold>
                  {group.label}
                </Label>
                {group.dots.map(([x, y]) => (
                  <Dot key={`${x}-${y}`} x={x} y={y} />
                ))}
                <Label x={group.x + 60} y={252} size={11}>
                  {group.note}
                </Label>
              </g>
            ))}
            <Label x={230} y={274} size={11}>
              More spacing and motion from left to right
            </Label>
          </Frame>
        );

      case "distillation":
        return (
          <Frame title="Simple distillation apparatus">
            <path d="M45 210 L45 120 Q45 90 75 90 L110 90 Q140 90 140 120 L140 210 Z" {...line} />
            <path d="M45 150 Q65 140 85 150 T140 150" {...line} opacity={0.4} />
            <Label x={92} y={225} size={11}>Round-bottom flask</Label>
            <path d="M108 90 L150 55 L230 55" {...line} />
            <path d="M150 55 L150 115 Q150 140 185 140 L290 140 Q325 140 325 105 L325 80" {...line} />
            <path d="M140 75 L140 125 Q140 150 185 150 L290 150 Q335 150 335 105 L335 80" {...line} opacity={0.45} />
            <Label x={235} y={42} size={11}>Condenser</Label>
            <path d="M325 80 L325 205 L395 205 L395 80 Z" {...line} />
            <path d="M325 185 Q350 175 375 185 T395 185" {...line} opacity={0.45} />
            <Label x={360} y={225} size={11}>Distillate</Label>
            <circle cx={92} cy={185} r={3} fill="currentColor" />
            <circle cx={110} cy={195} r={3} fill="currentColor" />
            <circle cx={82} cy={200} r={3} fill="currentColor" />
            <path d="M35 210 L400 210" {...line} opacity={0.3} />
            <Label x={92} y={240} size={10}>salt solution</Label>
            <Label x={360} y={240} size={10}>pure water</Label>
          </Frame>
        );

      case "plant-cell":
        return (
          <Frame title="Plant cell with cell wall, chloroplast, vacuole and nucleus">
            <rect x={55} y={40} width={350} height={200} rx={26} {...line} strokeWidth={2.4} />
            <rect x={68} y={53} width={324} height={174} rx={20} {...line} opacity={0.5} />
            <rect x={185} y={75} width={170} height={130} rx={24} {...line} opacity={0.55} />
            <Label x={270} y={145} size={12}>Large vacuole</Label>
            <circle cx={125} cy={105} r={30} {...line} />
            <circle cx={125} cy={105} r={9} fill="currentColor" opacity={0.4} />
            <Label x={125} y={72} size={11}>Nucleus</Label>
            {[[100, 160], [145, 175], [105, 205], [155, 140], [300, 85], [330, 95]].map(([x, y]) => (
              <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={11} ry={7} {...line} opacity={0.7} />
            ))}
            <Label x={130} y={232} size={11}>Chloroplasts</Label>
            <Label x={62} y={32} size={11} anchor="start">Cell wall</Label>
            <Label x={340} y={260} size={11} anchor="end">Plasma membrane</Label>
          </Frame>
        );

      case "animal-cell":
        return (
          <Frame title="Animal cell with nucleus, mitochondria and no cell wall">
            <path d="M90 75 Q120 35 190 45 Q260 25 330 70 Q395 110 375 180 Q350 245 260 240 Q180 260 120 220 Q55 195 65 140 Q60 100 90 75 Z" {...line} strokeWidth={2.2} />
            <circle cx={190} cy={125} r={34} {...line} />
            <circle cx={190} cy={125} r={11} fill="currentColor" opacity={0.4} />
            <Label x={190} y={90} size={11}>Nucleus</Label>
            {[[285, 100], [305, 160], [245, 200], [145, 195]].map(([x, y]) => (
              <g key={`${x}-${y}`}>
                <ellipse cx={x} cy={y} rx={18} ry={9} {...line} />
                <path d={`M${x - 8} ${y} Q${x - 3} ${y - 6} ${x + 2} ${y} T${x + 10} ${y}`} {...line} opacity={0.7} />
              </g>
            ))}
            <Label x={295} y={78} size={11}>Mitochondria</Label>
            <Label x={100} y={235} size={11} anchor="start">Plasma membrane</Label>
            <Label x={240} y={250} size={10}>No cell wall · no chloroplast</Label>
          </Frame>
        );

      case "neuron":
        return (
          <Frame title="Neuron with dendrites, cell body, axon and terminals">
            <circle cx={105} cy={135} r={26} {...line} />
            <circle cx={105} cy={135} r={8} fill="currentColor" opacity={0.45} />
            {[[50, 95], [40, 135], [55, 180], [80, 82], [82, 190]].map(([x, y]) => (
              <path key={`${x}-${y}`} d={`M${x} ${y} Q${(x + 105) / 2} ${(y + 135) / 2} 105 135`} {...line} opacity={0.75} />
            ))}
            <path d="M130 135 L330 135" {...line} strokeWidth={5} opacity={0.5} />
            <path d="M130 135 L330 135" {...line} />
            <Label x={235} y={120} size={11}>Axon</Label>
            <Label x={70} y={70} size={11}>Dendrites</Label>
            <Label x={105} y={180} size={11}>Cell body</Label>
            {[[335, 120], [345, 135], [335, 150]].map(([x, y]) => (
              <path key={`${x}-${y}`} d={`M330 135 L${x} ${y}`} {...line} />
            ))}
            <Label x={360} y={175} size={11}>Axon terminals</Label>
            <Arrow x1={40} y1={235} x2={400} y2={235} />
            <Label x={220} y={258} size={11}>Direction of impulse</Label>
          </Frame>
        );

      case "reflex-arc":
        return (
          <Frame title="Reflex arc from receptor to spinal cord to effector">
            {[
              { x: 10, y: 60, label: "Receptor", sub: "skin" },
              { x: 115, y: 60, label: "Sensory neuron", sub: "to CNS" },
              { x: 230, y: 60, label: "Spinal cord", sub: "relay" },
              { x: 345, y: 60, label: "Motor neuron", sub: "from CNS" },
              { x: 345, y: 175, label: "Effector", sub: "muscle" },
            ].map((box) => (
              <g key={box.label}>
                <rect x={box.x} y={box.y} width={95} height={55} rx={12} {...line} />
                <Label x={box.x + 47} y={box.y + 24} size={10} bold>
                  {box.label}
                </Label>
                <Label x={box.x + 47} y={box.y + 40} size={9}>
                  {box.sub}
                </Label>
              </g>
            ))}
            <Arrow x1={100} y1={88} x2={113} y2={88} />
            <Arrow x1={205} y1={88} x2={228} y2={88} />
            <Arrow x1={320} y1={88} x2={343} y2={88} />
            <Arrow x1={390} y1={118} x2={390} y2={170} />
            <Label x={225} y={235} size={11}>The response happens before conscious thought</Label>
          </Frame>
        );

      case "human-eye":
        return (
          <Frame title="Human eye with cornea, lens, retina and optic nerve">
            <path d="M40 140 Q150 35 310 70 Q405 95 405 140 Q405 185 310 210 Q150 245 40 140 Z" {...line} strokeWidth={2} />
            <path d="M55 120 Q85 140 55 160" {...line} />
            <ellipse cx={150} cy={140} rx={22} ry={40} {...line} />
            <path d="M180 140 L285 140" {...line} opacity={0.4} />
            <path d="M310 75 Q330 140 310 205" {...line} strokeWidth={2.5} />
            <path d="M340 140 L410 120" {...line} strokeWidth={3} />
            <Label x={58} y={110} size={10}>Cornea</Label>
            <Label x={150} y={95} size={10}>Lens</Label>
            <Label x={320} y={60} size={10}>Retina</Label>
            <Label x={380} y={105} size={10}>Optic nerve</Label>
            <Label x={230} y={235} size={11}>Light is focused on the retina</Label>
          </Frame>
        );

      case "digestive-system":
        return (
          <Frame title="Human digestive system: mouth, oesophagus, stomach, small and large intestine">
            <path d="M210 30 L210 95" {...line} strokeWidth={5} opacity={0.6} />
            <ellipse cx={210} cy={30} rx={26} ry={16} {...line} />
            <path d="M190 95 Q190 125 215 140 Q250 160 245 195 Q240 230 300 235" {...line} strokeWidth={4} opacity={0.65} />
            <path d="M245 195 Q180 210 170 250 Q160 275 230 270" {...line} />
            <path d="M230 270 Q310 280 330 245 Q350 210 300 235" {...line} />
            <Label x={210} y={18} size={10}>Mouth</Label>
            <Label x={215} y={115} size={10} anchor="start">Oesophagus</Label>
            <Label x={255} y={165} size={10} anchor="start">Stomach</Label>
            <Label x={130} y={250} size={10}>Small intestine</Label>
            <Label x={350} y={225} size={10}>Large intestine</Label>
            <Label x={340} y={275} size={10}>Anus</Label>
          </Frame>
        );

      case "heart":
        return (
          <Frame title="Human heart with four chambers and major vessels">
            <path d="M120 60 Q170 20 230 55 Q290 20 340 65 Q390 115 350 180 Q310 240 230 260 Q150 240 110 180 Q70 115 120 60 Z" {...line} strokeWidth={2.2} />
            <path d="M230 55 L230 255" {...line} />
            <path d="M120 150 Q185 130 230 150 Q275 130 340 150" {...line} />
            <rect x={135} y={80} width={70} height={55} rx={10} {...line} opacity={0.55} />
            <rect x={255} y={80} width={70} height={55} rx={10} {...line} opacity={0.55} />
            <Label x={170} y={112} size={10}>Right atrium</Label>
            <Label x={290} y={112} size={10}>Left atrium</Label>
            <Label x={170} y={185} size={10}>Right ventricle</Label>
            <Label x={290} y={185} size={10}>Left ventricle</Label>
            <Label x={230} y={32} size={10}>Aorta</Label>
            <Label x={115} y={235} size={10}>Vena cava</Label>
            <Label x={345} y={235} size={10}>Pulmonary artery</Label>
          </Frame>
        );

      case "nephron":
        return (
          <Frame title="Nephron: glomerulus, tubule, loop and collecting duct">
            <circle cx={110} cy={90} r={30} {...line} />
            <path d="M92 75 Q110 95 128 75 M92 105 Q110 85 128 105" {...line} opacity={0.7} />
            <path d="M140 90 Q180 90 180 130 L180 175 Q180 205 145 205 Q110 205 110 180 Q110 160 140 160 Q170 160 170 185" {...line} />
            <path d="M170 185 Q200 185 200 220 L200 245" {...line} />
            <path d="M200 245 Q230 250 260 235" {...line} />
            <Label x={110} y={55} size={10}>Glomerulus</Label>
            <Label x={150} y={135} size={10} anchor="start">Tubule</Label>
            <Label x={205} y={242} size={10} anchor="start">Collecting duct</Label>
            <Label x={300} y={120} size={10}>Filtration → reabsorption → urine</Label>
            <Arrow x1={280} y1={150} x2={345} y2={150} />
          </Frame>
        );

      case "flower":
        return (
          <Frame title="Flower with sepals, petals, stamen and carpel">
            <path d="M230 255 L230 150" {...line} strokeWidth={4} />
            <path d="M230 220 Q190 210 170 230 Q195 245 230 230" {...line} />
            <path d="M230 200 Q270 190 290 210 Q265 225 230 210" {...line} />
            {[[180, 120], [280, 120], [160, 165], [300, 165], [230, 90]].map(([x, y], index) => (
              <ellipse key={index} cx={x} cy={y} rx={30} ry={20} transform={`rotate(${index * 26 - 30} ${x} ${y})`} {...line} opacity={0.7} />
            ))}
            <path d="M230 150 L230 105" {...line} />
            <circle cx={230} cy={100} r={12} {...line} />
            <path d="M230 150 Q200 120 195 95" {...line} />
            <circle cx={193} cy={90} r={9} {...line} />
            <Label x={230} y={78} size={10}>Stigma</Label>
            <Label x={185} y={75} size={10}>Anther</Label>
            <Label x={330} y={120} size={10}>Petals</Label>
            <Label x={145} y={185} size={10}>Sepals</Label>
            <Label x={255} y={245} size={10}>Receptacle</Label>
          </Frame>
        );

      case "food-chain":
        return (
          <Frame title="Food chain from grass to eagle">
            {[
              { x: 15, label: "Grass", sub: "producer" },
              { x: 105, label: "Grasshopper", sub: "primary consumer" },
              { x: 205, label: "Frog", sub: "secondary consumer" },
              { x: 300, label: "Snake", sub: "tertiary consumer" },
              { x: 380, label: "Eagle", sub: "top consumer" },
            ].map((box, index) => (
              <g key={box.label}>
                <rect x={box.x} y={100} width={70} height={70} rx={12} {...line} opacity={index === 0 ? 0.9 : 0.6} />
                <Label x={box.x + 35} y={128} size={10} bold>{box.label}</Label>
                <Label x={box.x + 35} y={148} size={8}>{box.sub}</Label>
                {index < 4 && <Arrow x1={box.x + 70} y1={135} x2={box.x + 100} y2={135} />}
              </g>
            ))}
            <Label x={230} y={220} size={11}>Energy decreases at each step (10% law)</Label>
            <Label x={230} y={50} size={11}>Arrows show the direction of energy flow</Label>
          </Frame>
        );

      case "carbon-structures":
        return (
          <Frame title="Structures of methane, ethanol and ethanoic acid">
            {[
              { y: 60, title: "Methane CH₄", body: "H—C—H with two more H on C" },
              { y: 130, title: "Ethanol C₂H₅OH", body: "CH₃—CH₂—OH" },
              { y: 200, title: "Ethanoic acid CH₃COOH", body: "CH₃—C(=O)—OH" },
            ].map((row) => (
              <g key={row.title}>
                <rect x={30} y={row.y - 25} width={400} height={55} rx={10} {...line} opacity={0.4} />
                <Label x={50} y={row.y} size={11} anchor="start" bold>{row.title}</Label>
                <Label x={250} y={row.y} size={11} anchor="start">{row.body}</Label>
              </g>
            ))}
            <Label x={230} y={260} size={10}>Carbon forms four covalent bonds and can catenate</Label>
          </Frame>
        );

      case "ph-scale":
        return (
          <Frame title="pH scale from 0 to 14 with acidic, neutral and basic regions">
            <defs>
              <linearGradient id="ph-gradient" x1="0" x2="1">
                <stop offset="0%" stopColor="#f87171" />
                <stop offset="50%" stopColor="#a3e635" />
                <stop offset="100%" stopColor="#60a5fa" />
              </linearGradient>
            </defs>
            <rect x={40} y={110} width={380} height={30} rx={8} fill="url(#ph-gradient)" opacity={0.55} />
            {Array.from({ length: 15 }, (_, index) => (
              <g key={index}>
                <line x1={40 + index * (380 / 14)} y1={140} x2={40 + index * (380 / 14)} y2={152} stroke="currentColor" opacity={0.5} />
                <Label x={40 + index * (380 / 14)} y={170} size={10}>{index}</Label>
              </g>
            ))}
            <Label x={85} y={95} size={11}>Acidic</Label>
            <Label x={230} y={95} size={11}>Neutral</Label>
            <Label x={375} y={95} size={11}>Basic</Label>
            <Label x={85} y={205} size={10}>HCl, lemon juice</Label>
            <Label x={230} y={205} size={10}>Pure water</Label>
            <Label x={375} y={205} size={10}>NaOH, soap</Label>
            <Label x={230} y={245} size={11}>Lower pH = more H⁺ ions</Label>
          </Frame>
        );

      case "reactivity-series":
        return (
          <Frame title="Reactivity series from potassium to gold">
            {["K", "Na", "Ca", "Mg", "Al", "Zn", "Fe", "Pb", "Cu", "Ag", "Au"].map((metal, index) => (
              <g key={metal}>
                <rect x={160} y={20 + index * 21} width={140} height={17} rx={4} {...line} opacity={0.5} />
                <Label x={230} y={33 + index * 21} size={10} bold>{metal}</Label>
              </g>
            ))}
            <Arrow x1={130} y1={20} x2={130} y2={250} />
            <Label x={115} y={140} size={10} anchor="end">More reactive</Label>
            <Label x={330} y={90} size={10} anchor="start">Displace others</Label>
            <Label x={330} y={220} size={10} anchor="start">Least reactive</Label>
          </Frame>
        );

      case "electrolysis":
        return (
          <Frame title="Electrolysis cell with battery, electrodes and electrolyte">
            <rect x={100} y={100} width={260} height={130} rx={10} {...line} />
            <path d="M100 165 Q160 150 230 165 T360 165" {...line} opacity={0.4} />
            <path d="M150 100 L150 70 L310 70 L310 100" {...line} />
            <path d="M150 70 L120 70 L120 55 M310 70 L340 70 L340 55" {...line} />
            <Label x={230} y={48} size={10}>Battery</Label>
            <rect x={140} y={95} width={12} height={80} {...line} />
            <rect x={308} y={95} width={12} height={80} {...line} />
            <Label x={145} y={195} size={10}>Anode (+)</Label>
            <Label x={315} y={195} size={10}>Cathode (−)</Label>
            <Label x={230} y={250} size={11}>Electrolyte conducts ions to the electrodes</Label>
          </Frame>
        );

      case "motion-graphs":
        return (
          <Frame title="Distance-time and velocity-time graphs">
            <g>
              <line x1={40} y1={190} x2={200} y2={190} {...line} />
              <line x1={40} y1={190} x2={40} y2={50} {...line} />
              <path d="M40 190 L120 120 L180 70" {...line} strokeWidth={2.4} />
              <Label x={120} y={215} size={10}>Time</Label>
              <Label x={22} y={120} size={10} anchor="end">Distance</Label>
              <Label x={120} y={40} size={11}>d–t: slope = speed</Label>
            </g>
            <g>
              <line x1={260} y1={190} x2={420} y2={190} {...line} />
              <line x1={260} y1={190} x2={260} y2={50} {...line} />
              <path d="M260 170 L340 120 L410 70" {...line} strokeWidth={2.4} />
              <Label x={340} y={215} size={10}>Time</Label>
              <Label x={242} y={120} size={10} anchor="end">Velocity</Label>
              <Label x={340} y={40} size={11}>v–t: slope = acceleration</Label>
            </g>
          </Frame>
        );

      case "force-body":
        return (
          <Frame title="Free-body diagram of a block on a surface">
            <rect x={160} y={120} width={130} height={70} rx={8} {...line} strokeWidth={2} />
            <path d="M160 190 L290 190" {...line} opacity={0.5} />
            <Arrow x1={225} y1={120} x2={225} y2={55} />
            <Arrow x1={225} y1={190} x2={225} y2={245} />
            <Arrow x1={290} y1={155} x2={370} y2={155} />
            <Arrow x1={160} y1={155} x2={95} y2={155} />
            <Label x={235} y={50} size={10} anchor="start">Normal force N</Label>
            <Label x={235} y={255} size={10} anchor="start">Weight mg</Label>
            <Label x={375} y={150} size={10} anchor="start">Applied force F</Label>
            <Label x={90} y={145} size={10} anchor="end">Friction f</Label>
        </Frame>
        );

      case "sound-wave":
        return (
          <Frame title="Sound wave showing compressions and rarefactions">
            <path d="M35 140 Q65 60 95 140 T155 140 T215 140 T275 140 T335 140 T395 140 T455 140" {...line} strokeWidth={2.2} />
            <line x1={35} y1={210} x2={455} y2={210} {...line} opacity={0.5} />
            {[65, 125, 185, 245, 305, 365, 425].map((x) => (
              <g key={x}>
                <line x1={x} y1={200} x2={x} y2={220} {...line} opacity={0.4} />
                <circle cx={x} cy={180} r={3} fill="currentColor" />
              </g>
            ))}
            <Label x={95} y={45} size={10}>Compression</Label>
            <Label x={245} y={45} size={10}>Rarefaction</Label>
            <Label x={230} y={255} size={10}>Wavelength λ is one full compression + rarefaction</Label>
          </Frame>
        );

      case "ear":
        return (
          <Frame title="Human ear: pinna, ear canal, eardrum, ossicles and cochlea">
            <path d="M60 110 Q20 110 25 150 Q30 190 75 185 Q55 160 60 110 Z" {...line} />
            <path d="M75 120 Q120 115 150 140 L210 140" {...line} strokeWidth={4} opacity={0.5} />
            <path d="M210 110 Q235 140 210 170" {...line} strokeWidth={2.5} />
            <circle cx={275} cy={140} r={22} {...line} />
            <path d="M245 125 Q265 140 245 155" {...line} />
            <path d="M320 140 Q360 110 385 140 Q405 170 365 185 Q335 190 320 165" {...line} />
            <Label x={45} y={95} size={10}>Pinna</Label>
            <Label x={145} y={205} size={10}>Ear canal</Label>
            <Label x={215} y={95} size={10}>Eardrum</Label>
            <Label x={275} y={105} size={10}>Ossicles</Label>
            <Label x={365} y={205} size={10}>Cochlea</Label>
            <Label x={230} y={250} size={10}>Sound → vibration → nerve impulse</Label>
          </Frame>
        );

      case "ray-mirror":
        return (
          <Frame title="Concave mirror ray diagram with object, focus and image">
            <path d="M300 50 Q360 140 300 230" {...line} strokeWidth={2.4} />
            <line x1={40} y1={140} x2={430} y2={140} {...line} opacity={0.5} />
            <circle cx={300} cy={140} r={3} fill="currentColor" />
            <circle cx={220} cy={140} r={3} fill="currentColor" />
            <Label x={300} y={160} size={10}>P</Label>
            <Label x={220} y={160} size={10}>F</Label>
            <line x1={120} y1={140} x2={120} y2={105} {...line} strokeWidth={2.2} />
            <Arrow x1={120} y1={140} x2={120} y2={105} />
            <Label x={120} y={95} size={10}>Object</Label>
            <path d="M120 105 L300 50 L170 230 L120 140" {...line} opacity={0.6} strokeDasharray="4 4" />
            <line x1={330} y1={140} x2={330} y2={170} {...line} strokeWidth={2} />
            <Arrow x1={330} y1={140} x2={330} y2={170} />
            <Label x={345} y={185} size={10}>Image</Label>
          </Frame>
        );

      case "refraction-slab":
        return (
          <Frame title="Refraction through a rectangular glass slab">
            <rect x={140} y={80} width={180} height={130} rx={4} {...line} opacity={0.6} />
            <path d="M70 40 L210 130" {...line} strokeWidth={2} />
            <path d="M210 130 L320 190" {...line} strokeWidth={2} />
            <path d="M320 190 L420 220" {...line} strokeWidth={2} opacity={0.4} />
            <line x1={160} y1={95} x2={260} y2={95} {...line} opacity={0.3} strokeDasharray="4 4" />
            <Label x={210} y={125} size={10}>Incident ray</Label>
            <Label x={270} y={170} size={10}>Refracted ray</Label>
            <Label x={370} y={210} size={10}>Emergent ray</Label>
            <Label x={230} y={235} size={10}>Glass slab</Label>
            <Label x={315} y={95} size={10}>Normal</Label>
          </Frame>
        );

      case "prism-dispersion":
        return (
          <Frame title="Dispersion of white light through a glass prism">
            <path d="M180 70 L110 210 L250 210 Z" {...line} strokeWidth={2.2} />
            <path d="M40 140 L170 140" {...line} strokeWidth={2.4} />
            <Label x={80} y={125} size={10}>White light</Label>
            {["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#6366f1", "#a855f7"].map((colour, index) => (
              <path
                key={colour}
                d={`M175 145 L330 ${95 + index * 18}`}
                fill="none"
                stroke={colour}
                strokeWidth={2.2}
              />
            ))}
            <Label x={365} y={95} size={10}>Red</Label>
            <Label x={365} y={215} size={10}>Violet</Label>
            <Label x={300} y={245} size={10}>Spectrum on a screen</Label>
          </Frame>
        );

      case "electric-circuit":
        return (
          <Frame title="Simple electric circuit with battery, resistor, ammeter and voltmeter">
            <rect x={80} y={80} width={300} height={140} rx={12} {...line} />
            <rect x={160} y={90} width={90} height={50} rx={6} {...line} />
            <Label x={205} y={120} size={11}>Resistor R</Label>
            <rect x={245} y={52} width={50} height={28} rx={5} {...line} />
            <Label x={270} y={40} size={10}>Ammeter A</Label>
            <rect x={305} y={145} width={50} height={28} rx={5} {...line} />
            <Label x={330} y={195} size={10}>Voltmeter V</Label>
            <path d="M80 80 L80 140" {...line} opacity={0.4} />
            <Label x={65} y={140} size={10} anchor="end">Battery</Label>
            <Label x={230} y={255} size={10}>Current flows from + to − through the external circuit</Label>
          </Frame>
        );

      case "magnetic-field":
        return (
          <Frame title="Magnetic field lines around a bar magnet">
            <rect x={150} y={90} width={60} height={100} rx={4} {...line} />
            <path d="M150 90 L150 190 L210 190 L210 90 Z" {...line} opacity={0.4} />
            <Label x={180} y={145} size={12} bold>N</Label>
            <Label x={230} y={145} size={12} bold>S</Label>
            {[0, 1, 2, 3].map((index) => (
              <path
                key={index}
                d={`M210 ${105 + index * 20} Q${300 + index * 20} ${70 + index * 35} 340 ${120 + index * 20}`}
                {...line}
                opacity={0.6}
              />
            ))}
            {[0, 1, 2, 3].map((index) => (
              <path
                key={`b-${index}`}
                d={`M150 ${105 + index * 20} Q${60 - index * 10} ${70 + index * 35} 30 ${120 + index * 20}`}
                {...line}
                opacity={0.6}
              />
            ))}
            <Label x={270} y={250} size={10}>Field lines run from N to S outside the magnet</Label>
          </Frame>
        );

      case "solenoid":
        return (
          <Frame title="Solenoid with current and magnetic poles">
            <rect x={80} y={95} width={300} height={90} rx={8} {...line} opacity={0.35} />
            {Array.from({ length: 8 }, (_, index) => (
              <ellipse key={index} cx={110 + index * 36} cy={140} rx={14} ry={45} {...line} />
            ))}
            <path d="M80 185 L80 225" {...line} />
            <path d="M380 185 L380 225" {...line} />
            <Label x={60} y={145} size={11} bold>N</Label>
            <Label x={400} y={145} size={11} bold>S</Label>
            <path d="M80 225 L380 225" {...line} opacity={0.5} />
            <Label x={230} y={245} size={10}>Uniform field inside the solenoid</Label>
          </Frame>
        );

      case "ac-generator":
        return (
          <Frame title="AC generator with coil, magnets and slip rings">
            <rect x={80} y={60} width={300} height={160} rx={12} {...line} opacity={0.4} />
            <rect x={65} y={100} width={40} height={80} rx={4} {...line} />
            <rect x={355} y={100} width={40} height={80} rx={4} {...line} />
            <Label x={85} y={150} size={11} bold>N</Label>
            <Label x={375} y={150} size={11} bold>S</Label>
            <rect x={160} y={110} width={140} height={60} rx={5} {...line} />
            <path d="M160 110 L300 170 M300 110 L160 170" {...line} opacity={0.5} />
            <path d="M300 140 L350 140" {...line} />
            <circle cx={365} cy={140} r={12} {...line} />
            <circle cx={365} cy={140} r={3} fill="currentColor" />
            <Label x={365} y={115} size={9}>Slip ring</Label>
            <Label x={230} y={245} size={10}>A rotating coil induces an alternating current</Label>
          </Frame>
        );

      case "domestic-circuit":
        return (
          <Frame title="Domestic circuit with live, neutral, earth and fuse">
            {["Live (red)", "Neutral (black)", "Earth (green)"].map((label, index) => (
              <g key={label}>
                <line x1={45} y1={70 + index * 55} x2={415} y2={70 + index * 55} stroke="currentColor" strokeWidth={3} opacity={0.55} />
                <Label x={55} y={55 + index * 55} size={10} anchor="start">{label}</Label>
              </g>
            ))}
            <rect x={160} y={40} width={80} height={32} rx={5} {...line} />
            <Label x={200} y={60} size={10}>Fuse</Label>
            <rect x={300} y={145} width={80} height={60} rx={6} {...line} />
            <Label x={340} y={180} size={10}>Appliance</Label>
            <path d="M340 145 L340 125" {...line} />
            <path d="M340 205 L340 225" {...line} />
            <Label x={230} y={265} size={10}>Earth wire protects the user if the metal body becomes live</Label>
          </Frame>
        );

      case "atom-structure":
        return (
          <Frame title="Bohr model of a sodium atom">
            <circle cx={230} cy={140} r={26} fill="currentColor" opacity={0.14} />
            <Label x={230} y={136} size={9} bold>nucleus</Label>
            <Label x={230} y={150} size={8}>11p + 12n</Label>
            <circle cx={230} cy={140} r={55} {...line} />
            <circle cx={230} cy={140} r={90} {...line} />
            <circle cx={230} cy={140} r={125} {...line} />
            {[
              [285, 140],
              [175, 140],
              [320, 140],
              [293.6, 203.6],
              [230, 230],
              [166.4, 203.6],
              [140, 140],
              [166.4, 76.4],
              [230, 50],
              [293.6, 76.4],
              [355, 140],
            ].map(([x, y], index) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={4} fill="currentColor" opacity={index < 2 ? 1 : 0.7} />
            ))}
            <Label x={230} y={264} size={10}>Sodium: 2, 8, 1</Label>
            <Label x={102} y={104} size={10} anchor="start">K shell (2e⁻)</Label>
            <Label x={76} y={72} size={10} anchor="start">L shell (8e⁻)</Label>
            <Label x={356} y={128} size={10} anchor="end">M shell (1e⁻)</Label>
            <Label x={230} y={22} size={9}>Electrons occupy shells around the nucleus</Label>
          </Frame>
        );

      case "covalent-bond":
        return (
          <Frame title="Covalent bond with shared electron pairs">
            <circle cx={160} cy={140} r={45} {...line} />
            <circle cx={300} cy={140} r={45} {...line} />
            <circle cx={185} cy={140} r={5} fill="currentColor" />
            <circle cx={205} cy={125} r={5} fill="currentColor" />
            <circle cx={255} cy={125} r={5} fill="currentColor" />
            <circle cx={275} cy={140} r={5} fill="currentColor" />
            <Label x={160} y={210} size={11}>Atom A</Label>
            <Label x={300} y={210} size={11}>Atom B</Label>
            <Label x={230} y={90} size={10}>Shared pair</Label>
            <Label x={230} y={245} size={10}>Each atom contributes one electron to the shared pair</Label>
          </Frame>
        );

      case "ionic-bond":
        return (
          <Frame title="Ionic bond formation by electron transfer">
            <circle cx={150} cy={140} r={50} {...line} />
            <circle cx={310} cy={140} r={50} {...line} />
            <Label x={150} y={135} size={14} bold>Na</Label>
            <Label x={310} y={135} size={14} bold>Cl</Label>
            <Label x={150} y={160} size={10}>loses e⁻</Label>
            <Label x={310} y={160} size={10}>gains e⁻</Label>
            <Arrow x1={205} y1={120} x2={255} y2={120} />
            <circle cx={230} cy={120} r={4} fill="currentColor" />
            <Label x={230} y={90} size={10}>Electron transfer</Label>
            <Label x={230} y={225} size={11}>Na⁺ and Cl⁻ attract electrostatically</Label>
          </Frame>
        );

      default:
        return (
          <Frame title="Science diagram">
            <circle cx={230} cy={140} r={80} {...line} />
            <Label x={230} y={145} size={12}>Diagram</Label>
          </Frame>
        );
    }
  })();

  return <div className={`text-mute ${className}`}>{diagram}</div>;
}
