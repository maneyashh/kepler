import { CalendarDays, Feather, Wind } from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import type { Grade } from "@/content";
import { Pip } from "@/components/pip";
import { daysUntil, greeting } from "@/lib/utils";

export const metadata = { title: "Today — Kepler" };

const QUOTES = [
  {
    text: "It does not matter how slowly you go as long as you do not stop.",
    by: "Confucius",
  },
  {
    text: "The expert in anything was once a beginner.",
    by: "Helen Hayes",
  },
  {
    text: "A problem is a chance for you to do your best.",
    by: "Duke Ellington",
  },
  {
    text: "Mathematics is not about numbers, equations, computations or algorithms: it is about understanding.",
    by: "William Paul Thurston",
  },
  {
    text: "Quiet progress is still progress.",
    by: "Kepler",
  },
  {
    text: "You do not have to see the whole staircase. Just take the first step.",
    by: "Martin Luther King Jr.",
  },
  {
    text: "One worked example, read slowly, is worth ten rushed ones.",
    by: "Kepler",
  },
];

const REMINDERS = [
  {
    title: "Go slower than feels natural",
    body: "Read one line, then look away and say it in your own words. That pause is where learning happens.",
  },
  {
    title: "Leave a clean gap",
    body: "If a step is unclear, mark the gap and move on. You can return with a calmer mind.",
  },
  {
    title: "Mistakes are information",
    body: "A wrong line tells you exactly where to look next. It is not a verdict on you.",
  },
];

export default async function TodayPage() {
  const user = await requireOnboarded();
  const grade = (user.grade === 10 ? 10 : 9) as Grade;
  const examIn = daysUntil(user.examDate);
  const day = Math.floor(Date.now() / 86_400_000);
  const quote = QUOTES[day % QUOTES.length];
  const reminder = REMINDERS[day % REMINDERS.length];
  const firstName = user.name.split(" ")[0];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow">
            {greeting()} · Class {grade} · Standard 041
          </p>
          <p className="mt-1 text-sm text-mute">{firstName}, this page is deliberately quiet.</p>
        </div>
        {examIn !== null && (
          <span className="chip">
            <CalendarDays size={13} /> Exam in {examIn} days
          </span>
        )}
      </header>

      <section className="panel relative overflow-hidden p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-10 -top-12 opacity-40">
          <Pip size={210} mood="calm" />
        </div>
        <div className="relative max-w-xl">
          <Feather size={22} className="text-sun" />
          <blockquote className="mt-5">
            <p className="font-display text-3xl font-bold leading-snug tracking-tight sm:text-4xl">
              “{quote.text}”
            </p>
            <footer className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-faint">
              {quote.by}
            </footer>
          </blockquote>
        </div>
      </section>

      <section className="panel p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/10 text-accent">
            <Wind size={18} />
          </span>
          <div>
            <p className="eyebrow">One calm thing</p>
            <h2 className="mt-0.5 font-display text-xl font-bold">{reminder.title}</h2>
          </div>
        </div>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-mute">{reminder.body}</p>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        {REMINDERS.map((item) => (
          <article key={item.title} className="panel-soft p-5">
            <h3 className="font-display text-base font-bold">{item.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-mute">{item.body}</p>
          </article>
        ))}
      </section>

      <p className="flex items-center justify-center gap-2 pb-2 text-center text-xs text-faint">
        <Feather size={13} /> No links, no queue, no score. Just a quiet place to begin.
      </p>
    </div>
  );
}
