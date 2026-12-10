import Link from "next/link";
import { ArrowRight, CheckCircle2, Circle, Clock, Repeat2, ScanSearch } from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import { chaptersForGrade, type Grade } from "@/content";
import { getMasteryForGrade } from "@/lib/engine";
import { Meter } from "@/components/meter";
import { cn } from "@/lib/utils";

export const metadata = { title: "Chapters — Kepler" };

export default async function ChaptersPage() {
  const user = await requireOnboarded();
  const grade = (user.grade === 10 ? 10 : 9) as Grade;
  const mastery = await getMasteryForGrade(user.id, grade);
  const byConcept = new Map(mastery.map((row) => [row.conceptId, row]));

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="eyebrow">CBSE Maths · Class {grade}</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Your chapters
          </h1>
          <p className="mt-2 text-mute">
            Every concept is taught by solving, then cleared through the full worksheet. Start where
            your evidence points, not always at chapter one.
          </p>
        </div>
        <Link href="/app/diagnose/all" className="btn-ghost px-4 py-2 text-sm">
          <ScanSearch size={15} /> Find my gaps
        </Link>
      </header>

      <div className="space-y-5">
        {chaptersForGrade(grade).map((chapter) => {
          const rows = chapter.concepts.map(
            (concept) =>
              byConcept.get(concept.id) ?? {
                concept,
                estimate: 0,
                evidence: 0,
                status: "Not started",
                percent: 0,
                nextReview: null,
              },
          );
          const secure = rows.filter((row) => row.evidence > 0 && row.estimate >= 0.8).length;
          const started = rows.filter((row) => row.evidence > 0).length;

          return (
            <section key={chapter.id} className="panel overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/60 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-raise font-display text-sm font-bold text-mute">
                    {chapter.no}
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-bold">{chapter.title}</h2>
                    <p className="text-xs text-faint">{chapter.blurb}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/app/diagnose/${chapter.id}`}
                    className="btn-quiet px-2 py-1 text-xs"
                  >
                    <ScanSearch size={13} /> Check gaps
                  </Link>
                  <span className="chip">
                    {secure}/{rows.length} secure
                  </span>
                </div>
              </div>

              <ul className="divide-y divide-line/50">
                {rows.map((row) => {
                  const concept = row.concept;
                  const tone =
                    row.evidence === 0
                      ? "accent"
                      : row.estimate >= 0.8
                        ? "mint"
                        : row.estimate < 0.4
                          ? "amber"
                          : "accent";
                  return (
                    <li key={concept.id}>
                      <Link
                        href={`/app/learn/${concept.id}`}
                        className="group flex flex-col gap-3 px-5 py-4 transition hover:bg-raise/40 sm:flex-row sm:items-center"
                      >
                        <span className="mt-0.5 shrink-0 text-mute">
                          {row.evidence > 0 && row.estimate >= 0.8 ? (
                            <CheckCircle2 size={18} className="text-mint" />
                          ) : (
                            <Circle size={18} className={row.evidence > 0 ? "text-accent" : "text-faint"} />
                          )}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-ink group-hover:text-accent-soft">
                              {concept.title}
                            </span>
                            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-faint">
                              {concept.code}
                            </span>
                          </div>
                          <p className="mt-0.5 line-clamp-1 text-xs text-mute">{concept.outcome}</p>
                          <div className="mt-2 flex items-center gap-3">
                            <Meter
                              value={row.evidence === 0 ? 0 : row.estimate}
                              tone={tone}
                              className="max-w-[220px]"
                            />
                            <span className="text-[11px] font-semibold text-faint">{row.status}</span>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-3">
                          <span className="hidden items-center gap-1 text-xs text-faint sm:flex">
                            <Clock size={13} /> {concept.minutes} min
                          </span>
                          {row.evidence > 0 && row.nextReview && (
                            <span className="hidden items-center gap-1 text-xs text-violet sm:flex">
                              <Repeat2 size={13} /> review set
                            </span>
                          )}
                          <span className="btn-ghost px-3 py-1.5 text-xs">
                            {started === 0 || row.evidence === 0 ? "Learn" : "Continue"}
                            <ArrowRight size={13} />
                          </span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      <p className={cn("text-xs text-faint")}>
        {mastery.filter((row) => row.evidence > 0).length} of {mastery.length} concepts started ·
        {mastery.filter((row) => row.evidence > 0 && row.estimate >= 0.8).length} secure
      </p>
    </div>
  );
}
