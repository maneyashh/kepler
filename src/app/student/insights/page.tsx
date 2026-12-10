import Link from "next/link";
import type { Metadata } from "next";
import {
  Activity,
  ArrowRight,
  Brain,
  Compass,
  Gauge,
  HeartPulse,
  Sparkles,
  Star,
  Target,
} from "lucide-react";
import { getDB } from "@/lib/db";
import { getStudentWithPlan } from "@/lib/queries";
import { CONCEPTS, getConcept } from "@/lib/curriculum";
import { calibrationInsight, subjectStrength } from "@/lib/twin-engine";
import { average, cn, formatShortDate, relativeTime } from "@/lib/utils";
import { LineChart } from "@/components/line-chart";
import { Meter, Ring, Sparkline } from "@/components/ui";
import { Mascot } from "@/components/mascot";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "My growth — Kepler" };

export default async function InsightsPage() {
  const { student } = await getStudentWithPlan("maya-chen");
  const db = await getDB();
  const history = student.history.slice(-14);
  const illumination = student.twin.illumination;
  const delta = illumination - (history[0]?.illumination ?? illumination);
  const focusMinutes = history.reduce((sum, point) => sum + point.minutes, 0);
  const active = student.twin.misconceptions
    .filter((item) => item.status !== "repaired")
    .sort((a, b) => b.severity - a.severity);
  const subjects = subjectStrength(student).sort((a, b) => b.score - a.score);
  const strongest = subjects[0];
  const weakest = subjects[subjects.length - 1];
  const weakestMisconception = active.find(
    (item) => getConcept(item.conceptId).subject === weakest.subject,
  );
  const calibrationGap = student.twin.calibration.predicted - student.twin.calibration.actual;
  const topConcepts = CONCEPTS.map((concept) => ({
    concept,
    score: student.twin.mastery[concept.id]?.score ?? 0,
    trend: student.twin.mastery[concept.id]?.trend ?? 0,
  }))
    .filter((item) => item.score >= 55)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  const fragile = CONCEPTS.map((concept) => ({
    concept,
    score: student.twin.mastery[concept.id]?.score ?? 0,
  }))
    .filter((item) => item.score > 0)
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);
  const sessions = db.sessions
    .filter((session) => session.studentId === student.id && session.completedAt)
    .sort((a, b) => (a.completedAt ?? "").localeCompare(b.completedAt ?? ""))
    .slice(-3)
    .reverse();
  const averageMinutes = Math.round(
    average(history.filter((point) => point.minutes > 0).map((point) => point.minutes)),
  );

  return (
    <div className="mx-auto max-w-[1240px] px-5 pb-28 pt-7 sm:px-8 md:pb-14">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="label">My growth</div>
          <h1 className="display mt-2 text-[42px] leading-[1] sm:text-[52px]">
            Look how far <span className="text-teal">you&apos;ve come.</span>
          </h1>
          <p className="mt-3 max-w-[560px] text-[14px] font-semibold leading-[1.75] text-muted">
            This is not a report card. It shows what changed, what stuck, and what Kepler learned
            about how you like to learn.
          </p>
        </div>
        <div className="flex items-center gap-2.5 rounded-2xl border-2 border-ink/10 bg-panel px-4 py-3 shadow-candy">
          <Mascot size={44} mood="happy" />
          <div className="text-[11px] font-bold text-faint">
            Last 14 days
            <br />
            <span className="text-[12px] font-extrabold text-ink">
              {formatShortDate(new Date(Date.now() - 13 * 86_400_000).toISOString())} — today
            </span>
          </div>
        </div>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="panel flex items-center gap-4 border-sun/30 bg-gradient-to-br from-sun/[0.12] to-panel p-4">
          <Ring value={illumination} size={58} stroke={6} color="#ffc93c">
            <span className="mono text-[12px] font-extrabold text-ink">{illumination}%</span>
          </Ring>
          <div>
            <div className="label">Your light</div>
            <div className="mono mt-1 text-[22px] font-extrabold leading-none text-ink">
              {illumination}%
              <span className={cn("ml-2 text-[11px]", delta >= 0 ? "text-teal" : "text-rose")}>
                {delta >= 0 ? "+" : ""}
                {delta}
              </span>
            </div>
            <div className="mt-1 text-[10.5px] font-bold text-faint">across the whole sky</div>
          </div>
        </div>
        <div className="panel flex items-center gap-4 border-lav/25 bg-gradient-to-br from-lav/[0.1] to-panel p-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lav/15 text-lav">
            <Activity size={19} />
          </span>
          <div>
            <div className="label">Focus time</div>
            <div className="mono mt-1 text-[22px] font-extrabold leading-none text-ink">
              {focusMinutes} min
            </div>
            <div className="mt-1 text-[10.5px] font-bold text-faint">
              about {averageMinutes} min on busy days
            </div>
          </div>
        </div>
        <div className="panel flex items-center gap-4 border-teal/25 bg-gradient-to-br from-teal/[0.09] to-panel p-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal/15 text-teal">
            <Target size={19} />
          </span>
          <div>
            <div className="label">Knowing yourself</div>
            <div className="mono mt-1 text-[22px] font-extrabold leading-none text-ink">
              {Math.abs(calibrationGap)} pts
            </div>
            <div className="mt-1 text-[10.5px] font-bold text-faint">
              {calibrationGap > 10
                ? "you feel more sure"
                : calibrationGap < -10
                  ? "you underestimate yourself"
                  : "nicely tuned"}
            </div>
          </div>
        </div>
        <div className="panel flex items-center gap-4 border-rose/20 bg-gradient-to-br from-rose/[0.08] to-panel p-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose/10 text-rose">
            <Compass size={19} />
          </span>
          <div>
            <div className="label">Tricky stars</div>
            <div className="mono mt-1 text-[22px] font-extrabold leading-none text-ink">
              {active.length}
            </div>
            <div className="mt-1 text-[10.5px] font-bold text-faint">
              {active.length === 0 ? "your sky is clear" : "we are working on them"}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <section className="panel p-5 lg:col-span-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="label">Your light</div>
              <h2 className="display mt-1 text-[21px] text-ink">How your sky got brighter</h2>
            </div>
            <div className="flex items-center gap-4 text-[10.5px] font-bold text-faint">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-gold" /> light
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-teal" /> focus
              </span>
            </div>
          </div>
          <div className="mt-4">
            <LineChart
              values={history.map((point) => point.illumination)}
              labels={history.map((point) => formatShortDate(`${point.date}T12:00:00`))}
              height={230}
              min={Math.max(0, Math.min(...history.map((point) => point.illumination)) - 5)}
              max={Math.min(100, Math.max(...history.map((point) => point.illumination)) + 5)}
              color="#e85b4f"
            />
          </div>
          <div className="mt-3 grid gap-3 border-t-2 border-ink/[0.06] pt-4 sm:grid-cols-3">
            <div>
              <div className="text-[10.5px] font-bold text-faint">Best focus</div>
              <div className="mono mt-1 text-[15px] font-extrabold text-ink">
                {Math.max(...history.map((point) => point.focus))}%
              </div>
            </div>
            <div>
              <div className="text-[10.5px] font-bold text-faint">Best day</div>
              <div className="mt-1 text-[12.5px] font-extrabold text-ink">
                {formatShortDate(
                  `${history.reduce((best, point) => (point.focus > best.focus ? point : best), history[0]).date}T12:00:00`,
                )}
              </div>
            </div>
            <div>
              <div className="text-[10.5px] font-bold text-faint">Focus trend</div>
              <div className="mt-1">
                <Sparkline
                  values={history.map((point) => point.focus)}
                  width={150}
                  height={26}
                  color="#21bfa9"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="panel p-5 lg:col-span-4">
          <div className="flex items-center gap-2 text-teal">
            <Gauge size={14} />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.1em]">
              Feeling check
            </span>
          </div>
          <h2 className="display mt-1.5 text-[21px] text-ink">Do you know what you know?</h2>
          <div className="mt-4 space-y-3.5">
            <div>
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="text-muted">You guessed</span>
                <span className="mono font-extrabold text-ink">
                  {student.twin.calibration.predicted}%
                </span>
              </div>
              <div className="mt-1.5">
                <Meter value={student.twin.calibration.predicted} color="#9b8cff" height={7} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="text-muted">What you showed</span>
                <span className="mono font-extrabold text-ink">
                  {student.twin.calibration.actual}%
                </span>
              </div>
              <div className="mt-1.5">
                <Meter value={student.twin.calibration.actual} color="#21bfa9" height={7} />
              </div>
            </div>
          </div>
          <div className="mt-4 rounded-2xl border-2 border-sun/30 bg-sun/[0.1] p-3.5">
            <div className="flex items-center gap-2 text-gold">
              <Brain size={13} />
              <span className="text-[10.5px] font-extrabold uppercase tracking-[0.08em]">
                What this means
              </span>
            </div>
            <p className="mt-1.5 text-[11.5px] font-semibold leading-[1.65] text-muted">
              {calibrationInsight(student)}
            </p>
          </div>
          <div className="mt-2 text-[10px] font-bold text-faint">
            {student.twin.calibration.samples} check-ins so far
          </div>
          <div className="mt-4 border-t-2 border-ink/[0.06] pt-3.5">
            <div className="label">How Kepler uses this</div>
            <p className="mt-1.5 text-[11px] font-semibold leading-[1.7] text-muted">
              If you feel more sure than your work shows, the next mission starts with a quick
              check. If you underestimate yourself, Kepler raises the challenge sooner. The plan
              always starts from you.
            </p>
          </div>
        </section>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <section className="panel p-5 lg:col-span-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="label">What is working</div>
              <h2 className="display mt-1 text-[20px] text-ink">Your bright stars</h2>
            </div>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun/25 text-gold">
              <Sparkles size={15} />
            </span>
          </div>
          <div className="mt-4 space-y-3.5">
            {topConcepts.map(({ concept, score, trend }) => (
              <div key={concept.id}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-extrabold text-ink">{concept.name}</span>
                  <span className="mono text-[10.5px] font-bold text-muted">{score}%</span>
                </div>
                <div className="mt-1.5">
                  <Meter value={score} color="#21bfa9" height={7} />
                </div>
                <div className="mt-1 text-[10px] font-bold text-faint">
                  {concept.subject} · {trend >= 0 ? "+" : ""}
                  {trend} this week
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="panel p-5 lg:col-span-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="label">What needs light</div>
              <h2 className="display mt-1 text-[20px] text-ink">Growing edges</h2>
            </div>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose/10 text-rose">
              <HeartPulse size={15} />
            </span>
          </div>
          <div className="mt-4 space-y-3.5">
            {active.slice(0, 2).map((item) => (
              <div key={item.id}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-extrabold text-ink">{item.label}</span>
                  <span className="mono text-[10.5px] font-bold text-rose">{item.severity}</span>
                </div>
                <div className="mt-1.5">
                  <Meter value={item.severity} color="#e85b4f" height={7} />
                </div>
                <div className="mt-1 text-[10px] font-bold text-faint">
                  {getConcept(item.conceptId).name}
                </div>
              </div>
            ))}
            {fragile.slice(0, 1).map(({ concept, score }) => (
              <div key={concept.id}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-extrabold text-ink">{concept.name}</span>
                  <span className="mono text-[10.5px] font-bold text-muted">{score}%</span>
                </div>
                <div className="mt-1.5">
                  <Meter value={score} color="#9b8cff" height={7} />
                </div>
                <div className="mt-1 text-[10px] font-bold text-faint">forming, not failing</div>
              </div>
            ))}
          </div>
          <Link
            href="/student/map"
            className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-extrabold text-muted transition-colors hover:text-ink"
          >
            Open my sky <ArrowRight size={12} />
          </Link>
        </section>

        <section className="panel relative overflow-hidden p-5 lg:col-span-4">
          <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-teal/10 blur-3xl decorative" />
          <div className="flex items-center gap-2 text-teal">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal/15">
              <Star size={13} />
            </span>
            <span className="text-[10.5px] font-extrabold uppercase tracking-[0.1em]">
              The pattern
            </span>
          </div>
          <p className="relative mt-3.5 text-[14px] font-bold leading-[1.55] text-ink/90">
            &ldquo;Your strongest subject is {strongest.subject.toLowerCase()}. The one that needs
            more light is {weakest.subject.toLowerCase()}. That is not about ability — it is{" "}
            {weakestMisconception
              ? `one tricky bit in ${getConcept(weakestMisconception.conceptId).name.toLowerCase()}`
              : "a few small gaps we have not named yet"}
            .&rdquo;
          </p>
          <div className="mt-4 space-y-2 border-t-2 border-ink/[0.06] pt-3">
            {subjects.map((subject) => (
              <div key={subject.subject} className="flex items-center gap-3">
                <span className="w-14 text-[10.5px] font-bold text-faint">{subject.subject}</span>
                <div className="flex-1">
                  <Meter
                    value={subject.score}
                    color={subject.subject === strongest.subject ? "#21bfa9" : "#9b8cff"}
                    height={7}
                  />
                </div>
                <span className="mono w-7 text-right text-[10.5px] font-bold text-muted">
                  {subject.score}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="panel mt-4 p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="label">Your words</div>
            <h2 className="display mt-1 text-[21px] text-ink">What you said after the work</h2>
          </div>
          <span className="chip text-muted">
            {sessions.length} finished {sessions.length === 1 ? "mission" : "missions"}
          </span>
        </div>
        {sessions.length === 0 ? (
          <div className="mt-4 rounded-2xl border-2 border-lav/20 bg-lav/[0.06] p-4">
            <p className="text-[12px] font-bold text-muted">
              No finished missions yet. Your first note will show up here — one sentence is plenty.
            </p>
          </div>
        ) : (
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {sessions.map((session) => (
              <div
                key={session.id}
                className="rounded-2xl border-2 border-ink/[0.07] bg-cream/60 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10.5px] font-extrabold text-muted">
                    {getConcept(session.conceptId).name}
                  </span>
                  <span className="text-[9.5px] font-bold text-faint">
                    {relativeTime(session.completedAt)}
                  </span>
                </div>
                <p className="mt-2 text-[14px] font-bold leading-snug text-ink/90">
                  &ldquo;{session.reflection?.takeaway}&rdquo;
                </p>
                <div className="mt-3 flex items-center justify-between text-[10px] font-bold text-faint">
                  <span>feeling {session.reflection?.confidence}/5</span>
                  <span className="mono">
                    {session.masteryBefore} → {session.masteryAfter ?? "—"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
