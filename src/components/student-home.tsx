"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Layers,
  Play,
  RefreshCw,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import type { DailyPlan, Student } from "@/lib/types";
import { CONCEPTS, getConcept } from "@/lib/curriculum";
import { useAccessibility } from "./accessibility-provider";
import { cn, formatLongDate, relativeTime } from "@/lib/utils";
import { StarMap, StarLegend } from "./star-map";
import { Ring, Sparkline } from "./ui";
import { CheckInDialog } from "./check-in-dialog";
import { Mascot } from "./mascot";

const MISSION_META = {
  repair: {
    icon: AlertCircle,
    tint: "bg-rose/15 text-rose",
    ring: "border-rose/25",
    bg: "bg-rose/[0.05]",
    label: "Fix a tricky bit",
  },
  strengthen: {
    icon: Layers,
    tint: "bg-sky/15 text-blue",
    ring: "border-sky/25",
    bg: "bg-sky/[0.05]",
    label: "Build it stronger",
  },
  retrieve: {
    icon: RefreshCw,
    tint: "bg-lav/15 text-lav",
    ring: "border-lav/25",
    bg: "bg-lav/[0.05]",
    label: "Remember it",
  },
  stretch: {
    icon: ArrowUpRight,
    tint: "bg-sun/30 text-[#a97600]",
    ring: "border-sun/40",
    bg: "bg-sun/[0.08]",
    label: "Reach a little",
  },
  reflect: {
    icon: Sparkles,
    tint: "bg-teal/15 text-teal",
    ring: "border-teal/25",
    bg: "bg-teal/[0.05]",
    label: "Look back",
  },
} as const;

function StartMissionButton({
  studentId,
  missionId,
  done,
  onError,
  big = false,
}: {
  studentId: string;
  missionId: string;
  done: boolean;
  onError: (message: string) => void;
  big?: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function start() {
    setLoading(true);
    onError("");
    try {
      const response = await fetch("/api/session/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId, missionId }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        error?: string;
        session?: { id: string };
      };
      if (!data.ok || !data.session) throw new Error(data.error ?? "Could not start mission.");
      router.push(`/student/session/${data.session.id}`);
    } catch (caught) {
      onError(caught instanceof Error ? caught.message : "Could not start mission.");
      setLoading(false);
    }
  }

  if (done) {
    return (
      <span className="inline-flex h-10 items-center gap-1.5 rounded-full border-2 border-teal/25 bg-teal/10 px-4 text-[12px] font-extrabold text-teal">
        <Check size={14} /> Done
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={start}
      disabled={loading}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-full border-2 font-extrabold transition-all",
        big ? "h-11 px-5 text-[13.5px]" : "h-9 px-4 text-[12px]",
        "border-ink bg-sun text-ink shadow-pop hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none disabled:opacity-60",
      )}
    >
      {loading ? (
        <span className="h-3 w-3 animate-spin rounded-full border-2 border-ink/20 border-t-ink" />
      ) : (
        <Play size={12} fill="currentColor" />
      )}
      {loading ? "Opening" : done ? "Done" : "Start"}
    </button>
  );
}

export function StudentHome({
  student,
  plan,
  initialCheckIn,
}: {
  student: Student;
  plan: DailyPlan;
  initialCheckIn: boolean;
}) {
  const router = useRouter();
  const { settings } = useAccessibility();
  const [checkInOpen, setCheckInOpen] = useState(initialCheckIn);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialCheckIn) setCheckInOpen(true);
  }, [initialCheckIn]);

  const activeMisconceptions = student.twin.misconceptions
    .filter((item) => item.status !== "repaired")
    .sort((a, b) => b.severity - a.severity);
  const week = student.history.slice(-7);
  const weekMinutes = week.reduce((sum, point) => sum + point.minutes, 0);
  const illuminationDelta =
    week.length > 1 ? Math.round(student.twin.illumination - week[0].illumination) : 0;
  const maxMinutes = Math.max(20, ...week.map((point) => point.minutes));
  const missionDone = plan.missions.filter((mission) => mission.status === "done").length;

  const energyLabel =
    student.wellbeing.energy <= 2
      ? "low"
      : student.wellbeing.energy >= 4
        ? "high"
        : "medium";

  return (
    <div className="mx-auto max-w-[1240px] px-5 pb-28 pt-7 sm:px-8 md:pb-14">
      {/* Hero */}
      <section className="panel relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sun/[0.1] via-panel to-lav/[0.12]" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-pink/20 blur-3xl decorative" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4 sm:gap-6">
            <Mascot size={92} mood="wave" className="hidden shrink-0 sm:block" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip border-sun/40 bg-sun/15 text-ink">{formatLongDate()}</span>
                {student.examInDays !== null && (
                  <span className="chip border-rose/25 bg-rose/[0.06] text-rose">
                    {student.examInDays} days to the fractions check-in
                  </span>
                )}
              </div>
              <h1 className="display mt-3 text-[40px] leading-[1.02] sm:text-[52px]">
                {plan.greeting}
              </h1>
              <p className="mt-2 max-w-[520px] text-[14px] font-semibold leading-[1.7] text-muted">
                You have {student.wellbeing.availableMinutes} minutes and {energyLabel} energy.
                Here is a small plan made just for today — {plan.totalMinutes} minutes, no rush.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2.5 rounded-full border-2 border-ink/10 bg-panel py-1.5 pl-1.5 pr-4">
              <Ring value={student.twin.illumination} size={38} stroke={4}>
                <span className="mono text-[9.5px] font-extrabold text-ink">
                  {student.twin.illumination}%
                </span>
              </Ring>
              <div>
                <div className="text-[11px] font-extrabold text-ink">Your sky</div>
                <div className="text-[10px] font-bold text-faint">lit up so far</div>
              </div>
            </div>
            <button
              id="tour-checkin"
              type="button"
              onClick={() => setCheckInOpen(true)}
              className="btn btn-primary h-11 px-5 text-[13.5px]"
            >
              <Zap size={15} />
              Check in
            </button>
          </div>
        </div>
      </section>

      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-2xl border-2 border-rose/25 bg-rose/[0.07] px-4 py-3 text-[12.5px] font-bold text-rose">
          <AlertCircle size={15} />
          {error}
        </div>
      )}

      {/* Missions */}
      <section id="tour-missions" className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-2 px-1">
          <div>
            <div className="label">Today&apos;s orbit</div>
            <h2 className="display mt-1.5 text-[28px] text-ink">
              {missionDone === plan.missions.length ? "All done today!" : "Your tiny missions"}
            </h2>
          </div>
          <span className="chip border-teal/25 bg-teal/[0.07] text-teal">
            {missionDone} of {plan.missions.length} done
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {plan.missions.map((mission, index) => {
            const meta = MISSION_META[mission.type] ?? MISSION_META.reflect;
            const Icon = meta.icon;
            const done = mission.status === "done";
            return (
              <article
                key={mission.id}
                className={cn(
                  "panel-soft relative flex flex-col overflow-hidden p-5 transition-all",
                  !done && "hover:-translate-y-1",
                  done && "opacity-60",
                  !done && meta.bg,
                )}
              >
                <div className="flex items-center justify-between">
                  <span className={cn("flex h-10 w-10 items-center justify-center rounded-2xl", meta.tint)}>
                    <Icon size={18} />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border-2 border-ink/10 bg-panel px-2.5 py-1 text-[10.5px] font-extrabold text-muted">
                    <Clock3 size={10} /> {mission.minutes} min
                  </span>
                </div>
                <div className="mt-4 flex-1">
                  <div className={cn("text-[10.5px] font-extrabold uppercase tracking-[0.1em]", meta.tint.split(" ")[1])}>
                    {meta.label}
                  </div>
                  <h3 className="mt-1 text-[17px] font-extrabold leading-snug text-ink">
                    {mission.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-[12.5px] font-semibold leading-[1.65] text-muted">
                    {mission.objective}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-[10.5px] font-bold text-faint">
                    {index === 0 && !done ? "Start here" : `Mission ${index + 1}`}
                  </span>
                  <StartMissionButton
                    studentId={student.id}
                    missionId={mission.id}
                    done={done}
                    onError={setError}
                    big
                  />
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-2xl border-2 border-lav/20 bg-lav/[0.06] px-4 py-3.5">
          <Sparkles size={16} className="mt-0.5 shrink-0 text-lav" />
          <p className="text-[12.5px] font-semibold leading-[1.65] text-ink/80">
            <span className="font-extrabold text-ink">Why this plan? </span>
            {plan.reasoning}
          </p>
        </div>
      </section>

      {/* Sky + behind the scenes */}
      <div className="mt-8 grid gap-4 lg:grid-cols-12">
        <section id="tour-sky" className="panel min-w-0 overflow-hidden lg:col-span-7">
          <div className="flex items-start justify-between px-5 pt-5">
            <div>
              <div className="label">Your sky</div>
              <h2 className="display mt-1 text-[22px] text-ink">The ideas you know</h2>
            </div>
            <Link href="/student/map" className="pill-button h-9 text-[11.5px]">
              Open full sky <ArrowUpRight size={12} />
            </Link>
          </div>
          <div className="relative mt-1 h-[320px] sm:h-[370px]">
            <StarMap
              concepts={CONCEPTS}
              mastery={student.twin.mastery}
              misconceptions={student.twin.misconceptions}
              onSelect={(id) => router.push(`/student/map?concept=${id}`)}
              showLabels
              reducedMotion={settings.reduceMotion}
              lowBandwidth={settings.lowBandwidth}
              highContrast={settings.highContrast}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink/[0.06] px-5 py-3.5">
            <StarLegend />
            <span className="text-[10.5px] font-bold text-faint">Tap a star to open it</span>
          </div>
        </section>

        <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
          <section id="tour-tricky" className="panel p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="label">Tricky stars</div>
                <h2 className="display mt-1 text-[20px] text-ink">What needs a little light</h2>
              </div>
              <span className="mono flex h-8 w-8 items-center justify-center rounded-full bg-rose/10 text-[12px] font-extrabold text-rose">
                {activeMisconceptions.length}
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {activeMisconceptions.slice(0, 3).map((item) => {
                const concept = getConcept(item.conceptId);
                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-2xl border-2 border-ink/[0.06] bg-cream/60 px-3 py-2.5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose/10 text-rose">
                      <Star size={14} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12.5px] font-extrabold text-ink">{item.label}</div>
                      <div className="text-[10.5px] font-bold text-faint">{concept.name}</div>
                    </div>
                  </div>
                );
              })}
              {activeMisconceptions.length === 0 && (
                <p className="rounded-2xl bg-teal/[0.07] px-4 py-3 text-[12px] font-bold text-teal">
                  No tricky stars right now. Beautiful!
                </p>
              )}
            </div>
            <Link
              href="/student/map"
              className="mt-4 inline-flex items-center gap-1.5 text-[11.5px] font-extrabold text-muted transition-colors hover:text-ink"
            >
              Explore your sky <ArrowRight size={12} />
            </Link>
          </section>

          <section className="panel relative flex-1 overflow-hidden p-5">
            <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-sun/15 blur-3xl decorative" />
            <div className="flex items-center gap-2 text-gold">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sun/25">
                <Sparkles size={13} />
              </span>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.1em]">
                A note from Kepler
              </span>
            </div>
            <p className="relative mt-4 text-[15px] font-bold leading-[1.55] text-ink/90">
              &ldquo;{plan.missions[0]?.objective ?? "Pick any star and let's see what happens."}&rdquo;
            </p>
            <div className="mt-4 flex items-center justify-between border-t-2 border-ink/[0.06] pt-3">
              <span className="text-[10.5px] font-bold text-faint">
                Updated {relativeTime(student.twin.lastUpdated)}
              </span>
              <Mascot size={44} mood="happy" />
            </div>
          </section>
        </div>
      </div>

      {/* Rhythm */}
      <section id="tour-rhythm" className="panel mt-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="label">This week</div>
            <h2 className="display mt-1 text-[22px] text-ink">Your learning rhythm</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="chip bg-panel text-muted">{weekMinutes} min this week</span>
            <span className="chip border-teal/20 bg-teal/[0.07] text-teal">
              +{Math.max(0, illuminationDelta)} light
            </span>
          </div>
        </div>
        <div className="mt-5 flex items-end gap-2">
          {week.map((point) => {
            const day = new Date(`${point.date}T12:00:00`).toLocaleDateString("en-US", {
              weekday: "narrow",
            });
            return (
              <div key={point.date} className="group flex flex-1 flex-col items-center gap-1.5">
                <div className="relative flex h-[70px] w-full items-end">
                  <div
                    className="w-full rounded-t-xl rounded-b-md bg-gradient-to-t from-lav/25 to-lav transition-all group-hover:from-sun/30 group-hover:to-sun"
                    style={{ height: `${Math.max(6, (point.minutes / maxMinutes) * 100)}%` }}
                  />
                </div>
                <span className="text-[10px] font-extrabold text-faint">{day}</span>
              </div>
            );
          })}
          <div className="ml-3 hidden items-center gap-2 border-l-2 border-ink/[0.06] pl-4 sm:flex">
            <Sparkline values={week.map((point) => point.focus)} width={100} height={40} color="#21bfa9" />
            <div className="text-[10.5px] font-bold text-faint">focus trend</div>
          </div>
        </div>
      </section>

      <CheckInDialog
        student={student}
        open={checkInOpen}
        onClose={() => setCheckInOpen(false)}
      />
    </div>
  );
}
