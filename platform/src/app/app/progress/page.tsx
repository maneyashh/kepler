import Link from "next/link";
import { ArrowUpRight, Check, Clock, Lightbulb, Target, X } from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import { chaptersForGrade, getItem, type Grade } from "@/content";
import { getMasteryForGrade, recentAttempts } from "@/lib/engine";
import { Ring, Meter } from "@/components/meter";
import { Pip } from "@/components/pip";
import { cn, relativeWhen } from "@/lib/utils";

export const metadata = { title: "Progress — Kepler" };

export default async function ProgressPage() {
  const user = await requireOnboarded();
  const grade = (user.grade === 10 ? 10 : 9) as Grade;
  const mastery = await getMasteryForGrade(user.id, grade);
  const attempts = await recentAttempts(user.id, 40);
  const variant = grade === 10 ? "orbit" : "guide";

  const answered = mastery.reduce((sum, row) => sum + row.evidence, 0);
  const secure = mastery.filter((row) => row.evidence > 0 && row.estimate >= 0.8).length;
  const started = mastery.filter((row) => row.evidence > 0).length;
  const due = mastery.filter(
    (row) => row.nextReview && row.nextReview.getTime() <= Date.now() && row.evidence > 0,
  ).length;
  const unaided = attempts.filter((attempt) => attempt.correct && attempt.hints === 0).length;
  const average = mastery.reduce((sum, row) => sum + (row.evidence > 0 ? row.estimate : 0), 0) /
    Math.max(1, mastery.length);

  const shaky = mastery
    .filter((row) => row.evidence > 0 && row.estimate < 0.7)
    .sort((a, b) => a.estimate - b.estimate)
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <header className="max-w-2xl">
        <p className="eyebrow">Evidence, not vibes</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          What you can actually do
        </h1>
        <p className="mt-2 text-mute">
          Mastery is computed from your answers, hints and timing — never set by hand or inflated by
          watching a video.
        </p>
      </header>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="panel flex items-center gap-4 p-5">
          <Ring value={average} size={64} stroke={6} />
          <div>
            <p className="font-display text-xl font-bold">{Math.round(average * 100)}%</p>
            <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Average mastery</p>
          </div>
        </div>
        <div className="panel p-5">
          <p className="font-display text-2xl font-bold text-mint">{secure}</p>
          <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Secure concepts</p>
          <p className="mt-1 text-xs text-mute">Cleared worksheet + re-check</p>
        </div>
        <div className="panel p-5">
          <p className="font-display text-2xl font-bold text-ink">{answered}</p>
          <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Questions answered</p>
          <p className="mt-1 text-xs text-mute">{unaided} clean, no hints</p>
        </div>
        <div className="panel p-5">
          <p className={cn("font-display text-2xl font-bold", due > 0 ? "text-violet" : "text-ink")}>
            {due}
          </p>
          <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Due for review</p>
          <p className="mt-1 text-xs text-mute">
            {started} of {mastery.length} started
          </p>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="panel min-w-0 p-5">
          <div className="flex items-center gap-2">
            <Target size={17} className="text-accent-soft" />
            <h2 className="font-display text-lg font-bold">Concept map</h2>
          </div>
          <div className="mt-4 space-y-5">
            {chaptersForGrade(grade).map((chapter) => {
              const rows = mastery.filter((row) => row.concept.chapterId === chapter.id);
              return (
                <div key={chapter.id}>
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-ink">
                      {chapter.no}. {chapter.title}
                    </h3>
                    <span className="text-[11px] font-semibold text-faint">
                      {rows.filter((row) => row.evidence > 0 && row.estimate >= 0.8).length}/
                      {rows.length}
                    </span>
                  </div>
                  <ul className="mt-2 space-y-2.5">
                    {rows.map((row) => (
                      <li key={row.conceptId} className="flex items-center gap-3">
                        <Link
                          href={`/app/learn/${row.conceptId}`}
                          className="min-w-0 flex-1 text-sm text-mute transition hover:text-ink"
                        >
                          <span className="flex items-center gap-2">
                            {row.evidence > 0 && row.estimate >= 0.8 ? (
                              <Check size={14} className="shrink-0 text-mint" />
                            ) : (
                              <span
                                className={cn(
                                  "h-2 w-2 shrink-0 rounded-full",
                                  row.evidence === 0
                                    ? "bg-white/20"
                                    : row.estimate < 0.4
                                      ? "bg-amber"
                                      : "bg-accent",
                                )}
                              />
                            )}
                            <span className="truncate">{row.concept.title}</span>
                          </span>
                        </Link>
                        <Meter
                          value={row.evidence === 0 ? 0 : row.estimate}
                          tone={
                            row.evidence === 0
                              ? "accent"
                              : row.estimate >= 0.8
                                ? "mint"
                                : row.estimate < 0.4
                                  ? "amber"
                                  : "accent"
                          }
                          className="max-w-[120px]"
                        />
                        <span className="w-8 shrink-0 text-right text-[11px] font-semibold text-faint">
                          {row.evidence === 0 ? "—" : `${row.percent}%`}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <div className="min-w-0 space-y-4">
          <section className="panel p-5">
            <div className="flex items-center gap-3">
              <Pip size={56} mood={shaky.length ? "think" : "happy"} variant={variant} />
              <div>
                <p className="eyebrow">Next best move</p>
                <p className="mt-1 text-sm text-mute">
                  {due > 0
                    ? `Clear your ${due} due review${due === 1 ? "" : "s"} first.`
                    : shaky.length
                      ? "Repair your weakest idea before adding a new one."
                      : "Keep the streak of understanding going."}
                </p>
              </div>
            </div>
            {shaky.length > 0 ? (
              <ul className="mt-4 space-y-2">
                {shaky.map((row) => (
                  <li key={row.conceptId}>
                    <Link
                      href={`/app/learn/${row.conceptId}`}
                      className="flex items-center justify-between gap-2 rounded-lg border border-line/70 bg-deep/40 px-3 py-2 text-sm transition hover:border-accent/40"
                    >
                      <span className="truncate text-ink">{row.concept.title}</span>
                      <span className="shrink-0 text-xs font-semibold text-amber">
                        {row.percent}%
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <Link href="/app/chapters" className="btn-ghost mt-4 w-full text-sm">
                Pick a new concept <ArrowUpRight size={14} />
              </Link>
            )}
          </section>

          <section className="panel p-5">
            <h2 className="font-display text-base font-bold">Recent answers</h2>
            {attempts.length === 0 ? (
              <p className="mt-2 text-sm text-mute">No answers yet. Your first session starts here.</p>
            ) : (
              <ul className="mt-3 space-y-3">
                {attempts.slice(0, 12).map((attempt) => {
                  const found = getItem(attempt.itemId);
                  return (
                    <li key={attempt.id} className="flex items-start gap-2.5">
                      <span
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                          attempt.correct ? "bg-mint/15 text-mint" : "bg-amber/15 text-amber",
                        )}
                      >
                        {attempt.correct ? <Check size={12} /> : <X size={12} />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="line-clamp-1 text-sm text-ink">
                          {found?.item.prompt ?? "Question"}
                        </span>
                        <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-faint">
                          <span>{found?.concept.title ?? "Concept"}</span>
                          <span className="inline-flex items-center gap-1">
                            <Lightbulb size={10} /> {attempt.hints}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock size={10} /> {Math.max(1, Math.round(attempt.ms / 1000))}s
                          </span>
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section className="panel-soft p-5">
            <h2 className="font-display text-sm font-bold">How mastery is scored</h2>
            <p className="mt-1 text-xs leading-relaxed text-mute">
              Each correct answer raises the estimate; hints lower the size of that gain. Wrong
              answers drop it. Confidence grows with evidence, and the review interval stretches
              only when a concept survives a delayed re-check. A handful of lucky answers cannot
              make a concept “secure”.
            </p>
            <p className="mt-2 text-xs text-faint">
              Next reviews: {mastery.filter((row) => row.nextReview).length} scheduled ·{" "}
              {mastery.filter((row) => row.nextReview && row.nextReview.getTime() <= Date.now()).length}{" "}
              due {relativeWhen(new Date())}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
