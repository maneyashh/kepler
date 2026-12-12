import Link from "next/link";
import { ArrowRight, Clock, FileCheck2, Info, ShieldCheck, Timer } from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import type { Grade } from "@/content";
import { getPaperCatalog } from "@/lib/papers";

export const metadata = { title: "Sample papers — Kepler" };

export default async function PaperCatalogPage() {
  const user = await requireOnboarded();
  const grade = (user.grade === 10 ? 10 : 9) as Grade;
  const papers = getPaperCatalog(grade);

  return (
    <div className="space-y-8">
      <header className="max-w-2xl">
        <p className="eyebrow">Sample papers · Class {grade}</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight">
          Sit a full paper. Keep the clock honest.
        </h1>
        <p className="mt-3 text-mute">
          Each board-pattern paper follows the CBSE blueprint: 80 marks, five sections, 15 minutes
          of reading, then 3 hours of writing. The Kepler Master Paper keeps the 80-mark, 3-hour
          envelope but replaces the blueprint with ten non-routine grand problems.
        </p>
      </header>

      <section className="grid gap-4 lg:grid-cols-2">
        {papers.map((paper) => (
          <article key={paper.id} className="panel flex flex-col p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="eyebrow">
                  {paper.kind === "master"
                    ? "Kepler Master · original"
                    : paper.kind === "cbse"
                      ? "Board pattern · original"
                      : paper.kind === "exemplar"
                        ? "Exemplar-level · original"
                        : "School prelim · original"}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold">{paper.title}</h2>
                <p className="mt-1 text-sm text-mute">{paper.subtitle}</p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <FileCheck2 size={20} />
              </span>
            </div>

            <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
              <div className="panel-soft p-3">
                <dt className="text-[10px] uppercase tracking-[0.12em] text-faint">Marks</dt>
                <dd className="mt-1 font-display text-lg font-bold">{paper.totalMarks}</dd>
              </div>
              <div className="panel-soft p-3">
                <dt className="text-[10px] uppercase tracking-[0.12em] text-faint">Reading</dt>
                <dd className="mt-1 font-display text-lg font-bold">{paper.readingMinutes}m</dd>
              </div>
              <div className="panel-soft p-3">
                <dt className="text-[10px] uppercase tracking-[0.12em] text-faint">Writing</dt>
                <dd className="mt-1 font-display text-lg font-bold">
                  {Math.round(paper.writingMinutes / 60)}h
                </dd>
              </div>
            </dl>

            <ul className="mt-5 space-y-2 text-sm text-mute">
              {paper.sections.map((section) => (
                <li key={section.name} className="flex items-center justify-between gap-3">
                  <span>
                    {section.name} · {section.detail}
                  </span>
                  <span className="shrink-0 text-xs font-semibold text-faint">
                    {section.count} × {section.marksEach}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-2">
              <Link href={`/app/practice/paper/${paper.id}`} className="btn-primary flex-1">
                Start timed paper <ArrowRight size={15} />
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="panel p-5 sm:p-6">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold">
          <Timer size={18} className="text-sun" /> How the timer works
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            {
              title: "15 minutes reading",
              body: "The paper is visible, but answer fields are locked. Read every question and plan your sections.",
            },
            {
              title: "3 hours writing",
              body: "Answers save automatically. The clock is server-timed, so refreshing or closing the tab does not stop it.",
            },
            {
              title: "Auto-collected",
              body: "At zero, the paper is submitted and hidden. You will only see the collection notice and objective summary.",
            },
          ].map((item) => (
            <div key={item.title} className="panel-soft p-4">
              <p className="font-display font-bold">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-mute">{item.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 flex items-start gap-2 rounded-lg border border-line/70 bg-deep/40 p-3 text-xs leading-relaxed text-faint">
          <Info size={14} className="mt-0.5 shrink-0" />
          These are Kepler practice papers assembled from the verified chapter bank. They follow the
          CBSE blueprint but are not official CBSE releases.
        </p>
      </section>

      <p className="flex items-center gap-2 text-xs text-faint">
        <ShieldCheck size={14} /> In board-pattern papers, Section A is auto-marked. Written sections
        and the Master Paper come with a marking scheme so you can check method marks.
      </p>
    </div>
  );
}
