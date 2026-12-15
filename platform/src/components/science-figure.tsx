import { ScienceDiagram } from "./science-diagram";
import type { ScienceDiagramName } from "@/content";

export function ScienceFigure({
  name,
  caption,
  note,
  className = "",
}: {
  name: ScienceDiagramName;
  caption?: string;
  note?: string;
  className?: string;
}) {
  return (
    <figure className={`rounded-xl2 border border-line/70 bg-deep/30 p-4 ${className}`}>
      <ScienceDiagram name={name} className="mx-auto max-w-[520px]" />
      {(caption || note) && (
        <figcaption className="mt-3 border-t border-line/60 pt-3">
          {caption && <p className="text-sm font-semibold text-ink">{caption}</p>}
          {note && <p className="mt-1 text-xs leading-relaxed text-mute">{note}</p>}
        </figcaption>
      )}
    </figure>
  );
}
