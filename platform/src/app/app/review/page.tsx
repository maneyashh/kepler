import Link from "next/link";
import { ArrowRight, CalendarClock, CheckCircle2, Repeat2 } from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import { type Grade } from "@/content";
import { getMasteryForGrade } from "@/lib/engine";
import { Pip } from "@/components/pip";
import { Meter } from "@/components/meter";
import { cn, formatDate, relativeWhen } from "@/lib/utils";

export const metadata = { title: "Review — Kepler" };

export default async function ReviewPage() {
  const user = await requireOnboarded();
  const grade = (user.grade === 10 ? 10 : 9) as Grade;
  const mastery = await getMasteryForGrade(user.id, grade);
  const variant = grade === 10 ? "orbit" : "guide";
  const now = Date.now();

  const started = mastery.filter((row) => row.evidence > 0);
  const due = started
    .filter((row) => row.nextReview && row.nextReview.getTime() <= now)
    .sort((a, b) => (a.nextReview?.getTime() ?? 0) - (b.nextReview?.getTime() ?? 0));
  const upcoming = started
    .filter((row) => row.nextReview && row.nextReview.getTime() > now)
    .sort((a, b) => (a.nextReview?.getTime() ?? 0) - (b.nextReview?.getTime() ?? 0));

  return (
    <div className="space-y-6">
      <header className="max-w-2xl">
        <p className="eyebrow">Spaced retrieval</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Review queue
        </h1>
        <p className="mt-2 text-mute">
          Short, timed re-checks of what you have already learned. This is the difference between
          knowing it tonight and knowing it in the exam.
        </p>
      </header>

      <section className="panel overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/60 px-5 py-4">
          <div className="flex items-center gap-2">
            <Repeat2 size={17} className="text-violet" />
            <h2 className="font-display text-lg font-bold">Due now</h2>
            <span className={cn("chip", due.length > 0 && "border-violet/40 bg-violet/10 text-violet")}>
              {due.length}
            </span>
          </div>
          {due.length > 0 && (
            <Link
              href={`/app/learn/${due[0].conceptId}?mode=review`}
              className="btn-primary px-4 py-2 text-sm"
            >
              Start review <ArrowRight size={15} />
            </Link>
          )}
        </div>

        {due.length === 0 ? (
          <div className="flex items-center gap-4 px-5 py-6">
            <Pip size={72} mood="happy" variant={variant} />
            <div>
              <p className="font-display text-base font-bold">Nothing due right now.</p>
              <p className="text-sm text-mute">
                Spacing is doing its job. Come back when the next re-check lands — or practise
                something shaky below.
              </p>
            </div>
          </div>
        ) : (
          <ul className="divide-y divide-line/50">
            {due.map((row) => (
              <li key={row.conceptId}>
                <Link
                  href={`/app/learn/${row.conceptId}?mode=review`}
                  className="group flex items-center gap-4 px-5 py-4 transition hover:bg-raise/40"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet/15 text-violet">
                    <Repeat2 size={16} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink group-hover:text-accent-soft">
                      {row.concept.title}
                    </p>
                    <p className="text-xs text-faint">
                      {row.concept.chapterTitle} · was {row.percent}% · due{" "}
                      {relativeWhen(row.nextReview)}
                    </p>
                  </div>
                  <span className="btn-ghost shrink-0 px-3 py-1.5 text-xs">
                    Re-check <ArrowRight size={13} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {started.length > 0 && (
        <section className="panel p-5">
          <div className="flex items-center gap-2">
            <CalendarClock size={16} className="text-accent-soft" />
            <h2 className="font-display text-base font-bold">Scheduled ahead</h2>
          </div>
          <p className="mt-1 text-xs text-faint">
            Intervals grow as your evidence strengthens. A shaky concept comes back sooner.
          </p>
          <ul className="mt-4 space-y-3">
            {[...due, ...upcoming].slice(0, 8).map((row) => (
              <li key={row.conceptId} className="flex items-center gap-3">
                <span className="w-24 shrink-0 text-xs font-semibold text-mute">
                  {row.nextReview ? formatDate(row.nextReview) : "—"}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-ink">{row.concept.title}</p>
                  <Meter
                    value={row.estimate}
                    tone={row.estimate >= 0.8 ? "mint" : row.estimate < 0.4 ? "amber" : "accent"}
                    className="mt-1 max-w-[240px]"
                  />
                </div>
                <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.1em] text-faint">
                  {row.nextReview && row.nextReview.getTime() <= now ? "due" : relativeWhen(row.nextReview)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {started.length === 0 && (
        <section className="panel-soft flex items-center gap-4 p-5">
          <CheckCircle2 size={20} className="text-mint" />
          <p className="text-sm text-mute">
            No reviews yet because nothing has been learned. Start a concept from{" "}
            <Link href="/app/chapters" className="link">
              your chapters
            </Link>{" "}
            and it will enter the queue automatically.
          </p>
        </section>
      )}
    </div>
  );
}
