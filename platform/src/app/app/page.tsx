import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Flame,
  Repeat2,
  ScanSearch,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import {
  buildPlan,
  dueCount,
  getMasteryForGrade,
  recentAttempts,
} from "@/lib/engine";
import { chaptersForGrade, getItem, type Grade } from "@/content";
import { Pip } from "@/components/pip";
import { Meter, Ring } from "@/components/meter";
import { daysUntil, greeting } from "@/lib/utils";
import { cn } from "@/lib/utils";

const KIND_STYLE: Record<string, { label: string; className: string }> = {
  review: { label: "Retrieval", className: "border-violet/40 bg-violet/10 text-violet" },
  repair: { label: "Repair", className: "border-amber/40 bg-amber/10 text-amber" },
  learn: { label: "New", className: "border-accent/40 bg-accent/10 text-accent-soft" },
};

export default async function TodayPage() {
  const user = await requireOnboarded();
  const grade = (user.grade === 10 ? 10 : 9) as Grade;

  const plan = await buildPlan(user.id, grade);
  const mastery = await getMasteryForGrade(user.id, grade);
  const due = await dueCount(user.id, grade);
  const attempts = await recentAttempts(user.id, 6);

  const answered = mastery.reduce((sum, item) => sum + item.evidence, 0);
  const secure = mastery.filter((item) => item.evidence > 0 && item.estimate >= 0.8).length;
  const started = mastery.filter((item) => item.evidence > 0).length;
  const average =
    mastery.reduce((sum, item) => sum + (item.evidence > 0 ? item.estimate : 0), 0) /
    Math.max(1, mastery.length);
  const weakest = [...mastery]
    .filter((item) => item.evidence > 0)
    .sort((a, b) => a.estimate - b.estimate)[0];
  const examIn = daysUntil(user.examDate);
  const variant = grade === 10 ? "orbit" : "guide";

  const insight =
    due > 0
      ? `You have ${due} review${due === 1 ? "" : "s"} due. Do those first — they take less time than they feel like.`
      : weakest
        ? `Your shakiest idea is “${weakest.concept.title}”. Fifteen focused minutes there beats a new chapter.`
        : "Nothing is due yet. Start with a diagnostic so I can find your real gap.";

  return (
    <div className="space-y-6">
      <section className="panel relative overflow-hidden p-6 sm:p-7">
        <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow">
              {greeting()} · {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {user.name.split(" ")[0]}, here is your orbit.
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="chip">CBSE Maths · Class {grade}</span>
              <span className="chip">
                <Target size={13} /> {plan.length} focus items
              </span>
              {examIn !== null && (
                <span className={cn("chip", examIn <= 14 && "border-amber/40 bg-amber/10 text-amber")}>
                  <Clock size={13} /> Exam in {examIn} day{examIn === 1 ? "" : "s"}
                </span>
              )}
              <Link href="/app/diagnose/all" className="chip hover:border-accent/50 hover:text-accent-soft">
                <ScanSearch size={13} /> Find my gaps
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="text-center">
              <Ring value={average} size={78} stroke={7} label={`${Math.round(average * 100)}%`} />
              <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-faint">Avg mastery</p>
            </div>
            <div className="hidden text-center sm:block">
              <p className="font-display text-3xl font-bold text-mint">{secure}</p>
              <p className="text-[11px] uppercase tracking-[0.14em] text-faint">Secure</p>
            </div>
            <div className="hidden text-center sm:block">
              <p className="font-display text-3xl font-bold text-ink">{answered}</p>
              <p className="text-[11px] uppercase tracking-[0.14em] text-faint">Answered</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.55fr_1fr]">
        <div className="min-w-0 space-y-6">
          <section aria-labelledby="today-focus">
            <div className="mb-3 flex items-end justify-between">
              <div>
                <h2 id="today-focus" className="font-display text-xl font-bold">
                  Today&apos;s focus
                </h2>
                <p className="text-sm text-mute">Chosen from your evidence, not a fixed syllabus pace.</p>
              </div>
              {due > 0 && (
                <Link href="/app/review" className="btn-quiet text-xs">
                  <Repeat2 size={14} /> {due} due
                </Link>
              )}
            </div>

            <div className="space-y-3">
              {plan.map((task, index) => {
                const style = KIND_STYLE[task.kind] ?? KIND_STYLE.learn;
                const params = new URLSearchParams({ mode: task.kind });
                return (
                  <article
                    key={task.conceptId}
                    className="panel group flex flex-col gap-4 p-5 transition hover:border-accent/40 sm:flex-row sm:items-center"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-raise font-display text-sm font-bold text-mute">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold", style.className)}>
                          {style.label}
                        </span>
                        <span className="text-xs text-faint">{task.chapterTitle}</span>
                      </div>
                      <h3 className="mt-1.5 truncate font-display text-base font-bold">{task.title}</h3>
                      <p className="mt-1 text-sm text-mute">{task.reason}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="hidden items-center gap-1 text-xs text-faint sm:flex">
                        <Clock size={13} /> {task.minutes} min
                      </span>
                      <Link
                        href={`/app/learn/${task.conceptId}?${params.toString()}`}
                        className="btn-primary px-4 py-2 text-sm"
                      >
                        Start <ArrowRight size={15} />
                      </Link>
                    </div>
                  </article>
                );
              })}

              {plan.length === 0 && (
                <div className="panel flex items-center gap-4 p-6">
                  <Pip size={72} mood="celebrate" />
                  <div>
                    <h3 className="font-display text-lg font-bold">Everything is current.</h3>
                    <p className="text-sm text-mute">
                      No reviews due and nothing shaky. Come back when your next review lands.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </section>

          <section aria-labelledby="chapters">
            <div className="mb-3 flex items-end justify-between">
              <div>
                <h2 id="chapters" className="font-display text-xl font-bold">
                  Your chapters
                </h2>
                <p className="text-sm text-mute">Progress is evidence per concept, not pages watched.</p>
              </div>
              <Link href="/app/chapters" className="btn-quiet text-xs">
                All chapters <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {chaptersForGrade(grade).map((chapter) => {
                const rows = mastery.filter((item) => item.concept.chapterId === chapter.id);
                const chapterAvg =
                  rows.reduce((sum, item) => sum + (item.evidence > 0 ? item.estimate : 0), 0) /
                  Math.max(1, rows.length);
                const secureHere = rows.filter(
                  (item) => item.evidence > 0 && item.estimate >= 0.8,
                ).length;
                const target =
                  rows.find((item) => item.evidence === 0 || item.estimate < 0.8) ?? rows[0];
                return (
                  <Link
                    key={chapter.id}
                    href={target ? `/app/learn/${target.conceptId}` : "/app/chapters"}
                    className="panel group min-w-0 p-4 transition hover:border-accent/40"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-raise text-xs font-bold text-mute">
                        {chapter.no}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-display text-sm font-bold group-hover:text-accent-soft">
                          {chapter.title}
                        </h3>
                        <p className="text-[11px] text-faint">
                          {rows.length} concept{rows.length === 1 ? "" : "s"} · {secureHere} secure
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-semibold text-faint">
                        {Math.round(chapterAvg * 100)}%
                      </span>
                    </div>
                    <span className="mt-3 block">
                      <Meter
                        value={chapterAvg}
                        tone={
                          chapterAvg >= 0.8 ? "mint" : chapterAvg > 0 && chapterAvg < 0.4 ? "amber" : "accent"
                        }
                      />
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>

        <div className="min-w-0 space-y-4">
          <section className="panel p-5">
            <div className="flex items-center gap-3">
              <Pip size={64} mood={due > 0 ? "listen" : "happy"} variant={variant} />
              <div>
                <p className="eyebrow">Pip says</p>
                <p className="mt-1 text-sm leading-relaxed text-ink">{insight}</p>
              </div>
            </div>
            {weakest ? (
              <Link
                href={`/app/learn/${weakest.conceptId}`}
                className="btn-ghost mt-4 w-full text-xs"
              >
                Fix “{weakest.concept.title}” <ArrowRight size={14} />
              </Link>
            ) : (
              <Link href="/app/diagnose/all" className="btn-ghost mt-4 w-full text-xs">
                <ScanSearch size={14} /> Run a 5-minute gap check
              </Link>
            )}
          </section>

          <section className="panel p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold">Due for review</h2>
              <span className={cn("chip", due > 0 && "border-violet/40 bg-violet/10 text-violet")}>
                {due}
              </span>
            </div>
            <p className="mt-2 text-sm text-mute">
              {due > 0
                ? "Short retrieval, not re-teaching. This is what makes it last."
                : "Nothing due right now. Spacing is doing its job."}
            </p>
            <Link href="/app/review" className="btn-ghost mt-4 w-full text-sm">
              <Repeat2 size={15} /> Open review
            </Link>
          </section>

          <section className="panel p-5">
            <h2 className="font-display text-base font-bold">Recent evidence</h2>
            {attempts.length === 0 ? (
              <p className="mt-2 text-sm text-mute">
                No attempts yet. Your first diagnostic will fill this in.
              </p>
            ) : (
              <ul className="mt-3 space-y-2.5">
                {attempts.map((attempt) => {
                  const found = getItem(attempt.itemId);
                  return (
                    <li key={attempt.id} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={cn(
                          "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                          attempt.correct ? "bg-mint" : "bg-amber",
                        )}
                        aria-hidden="true"
                      />
                      <span className="min-w-0">
                        <span className="line-clamp-1 text-ink">
                          {found?.item.prompt ?? "Question"}
                        </span>
                        <span className="text-xs text-faint">
                          {found?.concept.title ?? "Concept"} · {attempt.hints} hint
                          {attempt.hints === 1 ? "" : "s"}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section className="panel-soft p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-ink">
              <TrendingUp size={16} className="text-mint" /> {started} of {mastery.length} concepts started
            </div>
            <p className="mt-1 text-xs text-mute">
              {secure} secure · {answered} questions answered
            </p>
            <div className="mt-3 flex items-center gap-2 text-xs text-faint">
              <Flame size={13} className="text-amber" /> Consistency, not streaks — nothing resets.
            </div>
          </section>

          <section className="panel-soft p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-ink">
              <Sparkles size={16} className="text-accent-soft" /> How this works
            </div>
            <p className="mt-1 text-xs leading-relaxed text-mute">
              A concept is only “secure” after repeated, unaided correct answers — including a
              delayed re-check. Hints reduce the credit, because the goal is independence.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
