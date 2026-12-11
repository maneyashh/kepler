import type { DiagramName } from "@/content/types";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Label({
  x,
  y,
  children,
  size = 13,
  anchor = "middle",
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  size?: number;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill="currentColor"
      textAnchor={anchor}
      fontFamily="var(--font-display), system-ui, sans-serif"
      fontWeight={600}
    >
      {children}
    </text>
  );
}

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 420 240"
      role="img"
      aria-label={title}
      className="h-auto w-full max-w-[440px]"
    >
      <title>{title}</title>
      <g>{children}</g>
    </svg>
  );
}

export function MathDiagram({ name, className }: { name: DiagramName; className?: string }) {
  const diagram = (() => {
    switch (name) {
      case "line-segments":
        return (
          <Frame title="Points A, B, C and D on a straight line, with AB equal to CD">
            <line x1="40" y1="130" x2="380" y2="130" {...stroke} />
            {[
              [70, "A"],
              [150, "B"],
              [270, "C"],
              [350, "D"],
            ].map(([x, label]) => (
              <g key={String(label)}>
                <circle cx={Number(x)} cy={130} r={3.5} fill="currentColor" />
                <Label x={Number(x)} y={158}>
                  {label}
                </Label>
              </g>
            ))}
            <path d="M70 105 C 110 90, 190 90, 230 105" {...stroke} strokeDasharray="4 4" />
            <path d="M150 105 C 190 90, 270 90, 310 105" {...stroke} strokeDasharray="4 4" />
            <Label x={120} y={84} size={11}>
              AB
            </Label>
            <Label x={230} y={84} size={11}>
              CD
            </Label>
          </Frame>
        );
      case "intersecting-lines":
        return (
          <Frame title="Two straight lines AB and CD intersecting at point O, with ray OE">
            <line x1="40" y1="120" x2="380" y2="120" {...stroke} />
            <line x1="130" y1="30" x2="290" y2="210" {...stroke} />
            <line x1="210" y1="120" x2="360" y2="60" {...stroke} />
            <circle cx="210" cy="120" r="3.5" fill="currentColor" />
            <Label x={210} y={142}>
              O
            </Label>
            <Label x={40} y={108} anchor="start">
              A
            </Label>
            <Label x={370} y={108} anchor="end">
              B
            </Label>
            <Label x={120} y={24}>
              C
            </Label>
            <Label x={300} y={228}>
              D
            </Label>
            <Label x={370} y={56} anchor="end">
              E
            </Label>
          </Frame>
        );
      case "parallel-transversal":
        return (
          <Frame title="Parallel lines AB and CD cut by a transversal">
            <line x1="40" y1="80" x2="380" y2="80" {...stroke} />
            <line x1="40" y1="170" x2="380" y2="170" {...stroke} />
            <line x1="120" y1="30" x2="300" y2="220" {...stroke} />
            <Label x={394} y={84} anchor="end">
              A
            </Label>
            <Label x={394} y={174} anchor="end">
              C
            </Label>
            <Label x={36} y={84} anchor="start">
              B
            </Label>
            <Label x={36} y={174} anchor="start">
              D
            </Label>
            <Label x={172} y={64} size={12}>
              1
            </Label>
            <Label x={198} y={64} size={12}>
              2
            </Label>
            <Label x={172} y={96} size={12}>
              3
            </Label>
            <Label x={198} y={96} size={12}>
              4
            </Label>
            <Label x={228} y={154} size={12}>
              5
            </Label>
            <Label x={254} y={154} size={12}>
              6
            </Label>
            <Label x={228} y={188} size={12}>
              7
            </Label>
            <Label x={254} y={188} size={12}>
              8
            </Label>
          </Frame>
        );
      case "triangle-angles":
        return (
          <Frame title="Triangle ABC with a line through A parallel to BC">
            <polygon points="210,45 90,190 330,190" {...stroke} />
            <line x1="60" y1="45" x2="360" y2="45" {...stroke} strokeDasharray="5 4" />
            <Label x={210} y={32}>
              A
            </Label>
            <Label x={78} y={208}>
              B
            </Label>
            <Label x={342} y={208}>
              C
            </Label>
            <Label x={168} y={72} size={11}>
              1
            </Label>
            <Label x={252} y={72} size={11}>
              2
            </Label>
          </Frame>
        );
      case "triangle-bisectors":
        return (
          <Frame title="Triangle ABC with angle bisectors BO and CO meeting at O">
            <polygon points="210,40 80,200 340,200" {...stroke} />
            <line x1="210" y1="40" x2="250" y2="200" {...stroke} strokeDasharray="4 4" />
            <line x1="80" y1="200" x2="214" y2="118" {...stroke} />
            <line x1="340" y1="200" x2="214" y2="118" {...stroke} />
            <circle cx="214" cy="118" r="3.5" fill="currentColor" />
            <Label x={210} y={28}>
              A
            </Label>
            <Label x={66} y={218}>
              B
            </Label>
            <Label x={354} y={218}>
              C
            </Label>
            <Label x={226} y={112}>
              O
            </Label>
          </Frame>
        );
      case "congruent-triangles":
        return (
          <Frame title="Two triangles ABC and ABD sharing side AB, with AC equal to AD">
            <polygon points="120,80 320,80 220,190" {...stroke} />
            <line x1="120" y1="80" x2="220" y2="190" {...stroke} />
            <line x1="320" y1="80" x2="220" y2="190" {...stroke} />
            <line x1="120" y1="80" x2="320" y2="80" {...stroke} />
            <Label x={110} y={70}>
              A
            </Label>
            <Label x={330} y={70}>
              B
            </Label>
            <Label x={220} y={212}>
              C
            </Label>
            <Label x={180} y={142}>
              D
            </Label>
            <line x1="220" y1="190" x2="180" y2="142" {...stroke} strokeDasharray="4 4" />
          </Frame>
        );
      case "similar-triangles":
        return (
          <Frame title="Triangle ABC with DE parallel to BC">
            <polygon points="210,35 80,205 340,205" {...stroke} />
            <line x1="150" y1="135" x2="278" y2="135" {...stroke} />
            <Label x={210} y={22}>
              A
            </Label>
            <Label x={66} y={222}>
              B
            </Label>
            <Label x={354} y={222}>
              C
            </Label>
            <Label x={138} y={132}>
              D
            </Label>
            <Label x={292} y={132}>
              E
            </Label>
          </Frame>
        );
      case "midpoint-triangle":
        return (
          <Frame title="Triangle ABC with midpoints D, E and F of its sides">
            <polygon points="210,40 80,200 340,200" {...stroke} />
            <path d="M145 120 L 275 120 L 210 200 Z" {...stroke} />
            <Label x={210} y={28}>
              A
            </Label>
            <Label x={66} y={218}>
              B
            </Label>
            <Label x={354} y={218}>
              C
            </Label>
            <Label x={134} y={118}>
              D
            </Label>
            <Label x={288} y={118}>
              E
            </Label>
            <Label x={210} y={220}>
              F
            </Label>
          </Frame>
        );
      case "parallelogram":
        return (
          <Frame title="Parallelogram ABCD with diagonals intersecting at O">
            <polygon points="110,70 300,70 330,185 140,185" {...stroke} />
            <line x1="110" y1="70" x2="330" y2="185" {...stroke} strokeDasharray="4 4" />
            <line x1="300" y1="70" x2="140" y2="185" {...stroke} strokeDasharray="4 4" />
            <circle cx="220" cy="127" r="3.5" fill="currentColor" />
            <Label x={100} y={60}>
              A
            </Label>
            <Label x={310} y={60}>
              B
            </Label>
            <Label x={342} y={202}>
              C
            </Label>
            <Label x={128} y={202}>
              D
            </Label>
            <Label x={236} y={124}>
              O
            </Label>
          </Frame>
        );
      case "circle-chord":
        return (
          <Frame title="Circle with centre O, chord AB and perpendicular OM">
            <circle cx="210" cy="120" r="82" {...stroke} />
            <line x1="150" y1="165" x2="270" y2="165" {...stroke} />
            <line x1="210" y1="120" x2="210" y2="165" {...stroke} strokeDasharray="4 4" />
            <circle cx="210" cy="120" r="3.5" fill="currentColor" />
            <Label x={210} y={108}>
              O
            </Label>
            <Label x={138} y={162}>
              A
            </Label>
            <Label x={282} y={162}>
              B
            </Label>
            <Label x={222} y={150}>
              M
            </Label>
          </Frame>
        );
      case "circle-tangents":
        return (
          <Frame title="Circle with two tangents PA and PB from an external point P">
            <circle cx="170" cy="140" r="66" {...stroke} />
            <line x1="170" y1="140" x2="330" y2="65" {...stroke} />
            <line x1="170" y1="140" x2="330" y2="195" {...stroke} />
            <circle cx="170" cy="140" r="3.5" fill="currentColor" />
            <Label x={160} y={132}>
              O
            </Label>
            <Label x={342} y={62}>
              A
            </Label>
            <Label x={342} y={212}>
              B
            </Label>
            <Label x={338} y={132}>
              P
            </Label>
          </Frame>
        );
      case "right-triangle":
        return (
          <Frame title="Right triangle with sides and an angle marked">
            <polygon points="120,190 120,60 320,190" {...stroke} />
            <polyline points="120,170 140,170 140,190" {...stroke} />
            <Label x={108} y={54}>
              A
            </Label>
            <Label x={108} y={208}>
              B
            </Label>
            <Label x={332} y={208}>
              C
            </Label>
            <Label x={172} y={110} size={12}>
              h
            </Label>
            <Label x={238} y={208} size={12}>
              b
            </Label>
          </Frame>
        );
      case "ladder":
        return (
          <Frame title="A ladder leaning against a vertical wall">
            <line x1="90" y1="40" x2="90" y2="200" {...stroke} />
            <line x1="90" y1="200" x2="320" y2="200" {...stroke} />
            <line x1="90" y1="60" x2="300" y2="200" {...stroke} />
            <path d="M120 200 A 30 30 0 0 0 111 178" {...stroke} />
            <Label x={78} y={34}>
              wall
            </Label>
            <Label x={200} y={228} size={12}>
              ground
            </Label>
            <Label x={200} y={116} size={12}>
              10 m
            </Label>
            <Label x={133} y={194} size={11}>
              60°
            </Label>
          </Frame>
        );
      case "tower":
        return (
          <Frame title="Tower with two angles of elevation from a point on the ground">
            <line x1="70" y1="200" x2="360" y2="200" {...stroke} />
            <line x1="300" y1="200" x2="300" y2="55" {...stroke} />
            <line x1="110" y1="200" x2="300" y2="55" {...stroke} />
            <line x1="110" y1="200" x2="300" y2="200" {...stroke} strokeDasharray="4 4" />
            <path d="M135 200 A 25 25 0 0 0 128 180" {...stroke} />
            <Label x={312} y={48}>
              top
            </Label>
            <Label x={98} y={218}>
              observer
            </Label>
            <Label x={142} y={194} size={11}>
              30°
            </Label>
          </Frame>
        );
      case "two-poles":
        return (
          <Frame title="Two poles on either side of a road with angles of elevation">
            <line x1="40" y1="195" x2="380" y2="195" {...stroke} />
            <line x1="80" y1="195" x2="80" y2="70" {...stroke} />
            <line x1="340" y1="195" x2="340" y2="100" {...stroke} />
            <line x1="210" y1="195" x2="80" y2="70" {...stroke} />
            <line x1="210" y1="195" x2="340" y2="100" {...stroke} />
            <path d="M190 195 A 20 20 0 0 0 195 180" {...stroke} />
            <path d="M230 195 A 20 20 0 0 1 226 180" {...stroke} />
            <Label x={200} y={218} size={11}>
              60°
            </Label>
            <Label x={232} y={218} size={11}>
              30°
            </Label>
            <Label x={210} y={184} size={11}>
              point
            </Label>
          </Frame>
        );
      case "tent":
        return (
          <Frame title="Tent made of a cylinder and a cone">
            <path d="M100 190 L100 120 L300 120 L300 190" {...stroke} />
            <path d="M100 120 L200 40 L300 120" {...stroke} />
            <line x1="100" y1="190" x2="300" y2="190" {...stroke} />
            <Label x={200} y={210} size={12}>
              cylindrical base
            </Label>
            <Label x={200} y={30} size={11}>
              conical top
            </Label>
          </Frame>
        );
      case "rectangle":
        return (
          <Frame title="Rectangle with length and breadth marked">
            <rect x="100" y="65" width="220" height="120" {...stroke} />
            <Label x={210} y={205} size={12}>
              length
            </Label>
            <Label x={78} y={130} size={12}>
              breadth
            </Label>
            <Label x={216} y={58} size={11}>
              A
            </Label>
            <Label x={334} y={58} size={11}>
              B
            </Label>
            <Label x={334} y={200} size={11}>
              C
            </Label>
            <Label x={88} y={200} size={11}>
              D
            </Label>
          </Frame>
        );
      case "square-quadrants":
        return (
          <Frame title="Square lawn with a quadrant of a circle at each corner">
            <rect x="90" y="50" width="240" height="140" {...stroke} />
            <path d="M90 110 A 60 60 0 0 0 150 50" {...stroke} />
            <path d="M270 50 A 60 60 0 0 0 330 110" {...stroke} />
            <path d="M330 130 A 60 60 0 0 0 270 190" {...stroke} />
            <path d="M150 190 A 60 60 0 0 0 90 130" {...stroke} />
            <Label x={210} y={125} size={12}>
              lawn
            </Label>
          </Frame>
        );
      case "coordinate-plane":
        return (
          <Frame title="Coordinate plane with a rectangle plotted in the first quadrant">
            <line x1="40" y1="190" x2="380" y2="190" {...stroke} />
            <line x1="70" y1="30" x2="70" y2="220" {...stroke} />
            <polygon points="70,190 310,190 310,60 70,60" {...stroke} strokeDasharray="4 4" />
            <circle cx="70" cy="190" r="3" fill="currentColor" />
            <circle cx="310" cy="190" r="3" fill="currentColor" />
            <circle cx="310" cy="60" r="3" fill="currentColor" />
            <circle cx="70" cy="60" r="3" fill="currentColor" />
            <Label x={52} y={204} size={11}>
              O
            </Label>
            <Label x={318} y={208} size={11}>
              B
            </Label>
            <Label x={318} y={54} size={11}>
              C
            </Label>
            <Label x={52} y={54} size={11}>
              A
            </Label>
          </Frame>
        );
      case "parabola":
        return (
          <Frame title="Parabola opening upward and crossing the x-axis twice">
            <line x1="40" y1="175" x2="380" y2="175" {...stroke} />
            <line x1="210" y1="30" x2="210" y2="215" {...stroke} />
            <path d="M95 40 C 170 240, 250 240, 325 40" {...stroke} />
            <circle cx="165" cy="175" r="3" fill="currentColor" />
            <circle cx="255" cy="175" r="3" fill="currentColor" />
            <Label x={210} y={226} size={11}>
              x
            </Label>
            <Label x={386} y={162} anchor="end" size={11}>
              y
            </Label>
          </Frame>
        );
      case "histogram":
        return (
          <Frame title="Histogram with five bars of different heights">
            <line x1="60" y1="195" x2="370" y2="195" {...stroke} />
            <line x1="60" y1="35" x2="60" y2="195" {...stroke} />
            {[
              [80, 40, 40],
              [140, 75, 40],
              [200, 120, 40],
              [260, 60, 40],
              [320, 25, 40],
            ].map(([x, h, w]) => (
              <rect
                key={x}
                x={x}
                y={195 - h}
                width={w}
                height={h}
                fill="currentColor"
                opacity={0.22}
                stroke="currentColor"
              />
            ))}
            <Label x={210} y={220} size={11}>
              class intervals
            </Label>
          </Frame>
        );
      default:
        return null;
    }
  })();

  if (!diagram) return null;
  return <div className={className}>{diagram}</div>;
}

export function DataTableView({
  table,
  variant = "dark",
}: {
  table: { caption?: string; headers: string[]; rows: string[][] };
  variant?: "dark" | "paper";
}) {
  const paper = variant === "paper";
  return (
    <figure className="my-3 overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            {table.headers.map((header) => (
              <th
                key={header}
                className={
                  paper
                    ? "border border-black/40 bg-black/5 px-3 py-2 text-left font-semibold text-black"
                    : "border border-line/70 bg-deep/50 px-3 py-2 text-left font-semibold text-ink"
                }
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, index) => (
            <tr key={index} className={!paper && index % 2 ? "bg-deep/20" : undefined}>
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={
                    paper
                      ? "border border-black/40 px-3 py-2 text-black"
                      : "border border-line/70 px-3 py-2 text-mute"
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {table.caption && (
        <figcaption className={paper ? "mt-1 text-xs text-black/60" : "mt-1 text-xs text-faint"}>
          {table.caption}
        </figcaption>
      )}
    </figure>
  );
}
