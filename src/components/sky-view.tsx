"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Compass, Play, Star } from "lucide-react";
import type { DailyPlan, Student } from "@/lib/types";
import { CONCEPTS, SUBJECTS, getConcept } from "@/lib/curriculum";
import { cn } from "@/lib/utils";
import { StarMap, StarLegend } from "./star-map";
import { useAccessibility } from "./accessibility-provider";
import { Meter, Ring } from "./ui";

function StartConceptButton({
  studentId,
  conceptId,
  missionId,
  label,
  compact = false,
}: {
  studentId: string;
  conceptId: string;
  missionId?: string;
  label?: string;
  compact?: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function start() {
    setLoading(true);
    setError("");
    try {
      const endpoint = missionId ? "/api/session/start" : "/api/session/start-concept";
      const body = missionId ? { studentId, missionId } : { studentId, conceptId };
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await response.json()) as {
        ok: boolean;
        error?: string;
        session?: { id: string };
      };
      if (!data.ok || !data.session) throw new Error(data.error ?? "Could not start mission.");
      router.push(`/student/session/${data.session.id}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not start mission.");
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={start}
        disabled={loading}
        className={cn(
          "btn btn-primary disabled:opacity-50",
          compact ? "h-9 w-auto px-3.5 text-[11px]" : "h-11 w-full px-4 text-[13.5px]",
        )}
      >
        {loading ? (
          <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ink/20 border-t-ink" />
        ) : (
          <Play size={13} fill="currentColor" />
        )}
        {loading ? "Opening…" : label ?? "Start a short mission"}
      </button>
      {error && <p className="mt-2 text-[11px] font-bold text-rose">{error}</p>}
    </div>
  );
}

export function SkyView({
  student,
  plan,
  initialConcept,
}: {
  student: Student;
  plan: DailyPlan;
  initialConcept?: string;
}) {
  const [subject, setSubject] = useState<string>("All");
  const { settings } = useAccessibility();
  const [selectedId, setSelectedId] = useState<string>(
    initialConcept && getConcept(initialConcept).id === initialConcept
      ? initialConcept
      : "comparing-fractions",
  );

  const filteredConcepts = useMemo(
    () =>
      subject === "All" ? CONCEPTS : CONCEPTS.filter((concept) => concept.subject === subject),
    [subject],
  );

  const selected = getConcept(selectedId);
  const selectedState = student.twin.mastery[selected.id];
  const selectedMisconception = student.twin.misconceptions.find(
    (item) => item.conceptId === selected.id && item.status !== "repaired",
  );
  const planMission = plan.missions.find(
    (mission) => mission.conceptId === selected.id && mission.status !== "done",
  );
  const activeMisconceptions = student.twin.misconceptions
    .filter((item) => item.status !== "repaired")
    .sort((a, b) => b.severity - a.severity);

  const darkMatter =
    subject === "All"
      ? activeMisconceptions
      : activeMisconceptions.filter((item) => getConcept(item.conceptId).subject === subject);

  return (
    <div className="mx-auto max-w-[1240px] px-5 pb-28 pt-7 sm:px-8 md:pb-14">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="label">My sky</div>
          <h1 className="display mt-2 text-[42px] leading-[1] sm:text-[52px]">
            Every star is an <span className="text-lav">idea.</span>
          </h1>
          <p className="mt-3 max-w-[540px] text-[14px] font-semibold leading-[1.75] text-muted">
            Brighter stars are ideas you know well. Red rings show tricky bits. Bigger stars hold up
            lots of other ideas.
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border-2 border-ink/10 bg-panel px-4 py-3 shadow-candy">
          <Ring value={student.twin.illumination} size={50} stroke={5} color="#ffc93c">
            <span className="mono text-[11px] font-extrabold text-ink">
              {student.twin.illumination}%
            </span>
          </Ring>
          <div>
            <div className="text-[12px] font-extrabold text-ink">Your sky is lit</div>
            <div className="mt-0.5 text-[10.5px] font-bold text-faint">
              {activeMisconceptions.length} tricky stars
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {["All", ...SUBJECTS].map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setSubject(option)}
            aria-pressed={subject === option}
            className={cn(
              "inline-flex h-10 items-center gap-1.5 rounded-full border-2 px-4 text-[12px] font-extrabold transition-all",
              subject === option
                ? "border-ink bg-sun text-ink shadow-pop"
                : "border-ink/10 bg-panel text-muted hover:border-ink/25 hover:text-ink",
            )}
          >
            {subject === option && <Check size={15} />}
            {option}
          </button>
        ))}
        <span className="ml-1 text-[11px] font-bold text-faint">
          {filteredConcepts.length} stars
        </span>
        <div className="ml-auto hidden lg:block">
          <StarLegend />
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <section className="panel min-w-0 overflow-hidden bg-panel lg:col-span-8">
          <div className="h-[380px] sm:h-[500px]">
            <StarMap
              concepts={filteredConcepts}
              mastery={student.twin.mastery}
              misconceptions={student.twin.misconceptions}
              selectedId={selectedId}
              onSelect={setSelectedId}
              showLabels
              showClusters={subject === "All"}
              reducedMotion={settings.reduceMotion}
              lowBandwidth={settings.lowBandwidth}
              highContrast={settings.highContrast}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink/[0.06] px-5 py-3.5">
            <StarLegend className="lg:hidden" />
            <label className="order-3 flex w-full items-center gap-2 sm:order-none sm:w-auto">
              <span className="shrink-0 text-[11px] font-bold text-faint">Jump to a star</span>
              <select
                aria-label="Choose a star"
                value={
                  filteredConcepts.some((concept) => concept.id === selectedId)
                    ? selectedId
                    : (filteredConcepts[0]?.id ?? "")
                }
                onChange={(event) => setSelectedId(event.target.value)}
                className="h-9 min-w-0 flex-1 rounded-xl border-2 border-ink/10 bg-panel px-2 text-[12px] font-bold text-ink sm:flex-none"
              >
                {filteredConcepts.map((concept) => (
                  <option key={concept.id} value={concept.id}>
                    {concept.name}
                  </option>
                ))}
              </select>
            </label>
            <span className="text-[11px] font-bold text-faint">
              {activeMisconceptions.length} tricky stars
            </span>
          </div>
        </section>

        <aside className="min-w-0 lg:col-span-4">
          <div className="panel overflow-hidden">
            <div className="border-b-2 border-ink/[0.06] bg-gradient-to-br from-lav/[0.08] to-panel px-5 py-4">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-lav/15 px-2.5 py-1 text-[10px] font-extrabold text-lav">
                  {selected.subject}
                </span>
                <span className="text-[10px] font-bold text-faint">{selected.cluster}</span>
              </div>
              <h2 className="display mt-2 text-[27px] leading-none text-ink">{selected.name}</h2>
            </div>

            <div className="px-5 py-4">
              <p className="text-[12.5px] font-semibold leading-[1.7] text-muted">
                {selected.description}
              </p>

              <div className="mt-4 rounded-2xl border-2 border-sun/30 bg-sun/[0.1] p-3.5">
                <div className="label">The big idea</div>
                <p className="mt-1.5 text-[16px] font-extrabold leading-[1.3] text-ink">
                  {selected.bigIdea}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-4">
                <Ring value={selectedState?.score ?? 0} size={54} stroke={5}>
                  <span className="mono text-[11px] font-extrabold text-ink">
                    {selectedState?.score ?? 0}%
                  </span>
                </Ring>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[10.5px] font-extrabold">
                    <span className="text-faint">How bright</span>
                    <span className="mono text-muted">{selectedState?.score ?? 0}/100</span>
                  </div>
                  <div className="mt-2">
                    <Meter value={selectedState?.score ?? 0} color="#ffc93c" height={7} />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[10px] font-bold text-faint">
                    <span>{selectedState?.evidence ?? 0} times seen</span>
                    <span>sure {selectedState?.confidence ?? 0}%</span>
                  </div>
                </div>
              </div>

              {selected.prerequisites.length > 0 && (
                <div className="mt-4">
                  <div className="label">Built on</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selected.prerequisites.map((prereqId) => {
                      const prereq = getConcept(prereqId);
                      const score = student.twin.mastery[prereqId]?.score ?? 0;
                      return (
                        <button
                          key={prereqId}
                          type="button"
                          onClick={() => setSelectedId(prereqId)}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border-2 px-2.5 py-1 text-[10.5px] font-bold transition-colors",
                            score >= 55
                              ? "border-ink/10 bg-panel text-muted hover:border-ink/25 hover:text-ink"
                              : "border-rose/25 bg-rose/[0.06] text-rose",
                          )}
                        >
                          {prereq.name}
                          <span className="mono text-[9px] font-bold text-faint">{score}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {selectedMisconception && (
                <div className="mt-4 rounded-2xl border-2 border-rose/20 bg-rose/[0.05] p-3.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.08em] text-rose">
                      <Star size={11} /> Tricky bit
                    </div>
                    <span className="mono text-[10px] font-extrabold text-rose">
                      {selectedMisconception.severity}
                    </span>
                  </div>
                  <div className="mt-1.5 text-[12px] font-extrabold text-ink">
                    {selectedMisconception.label}
                  </div>
                  <p className="mt-1 text-[10.5px] font-semibold leading-relaxed text-muted">
                    {selectedMisconception.description}
                  </p>
                  <div className="mt-2.5">
                    <Meter value={selectedMisconception.severity} color="#e85b4f" height={5} />
                  </div>
                </div>
              )}

              <div className="mt-5">
                <StartConceptButton
                  studentId={student.id}
                  conceptId={selected.id}
                  missionId={planMission?.id}
                  label={
                    planMission
                      ? `Start today's ${planMission.minutes}-min mission`
                      : selectedMisconception
                        ? "Fix this tricky bit"
                        : "Visit this star"
                  }
                />
              </div>

              <Link
                href="/student"
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 text-[11px] font-extrabold text-faint transition-colors hover:text-muted"
              >
                Back to today&apos;s plan <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <section className="panel mt-4 p-5 sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="label">Tricky stars</div>
            <h2 className="display mt-1 text-[22px] text-ink">Ideas that pull on nearby stars</h2>
          </div>
          <span className="text-[11px] font-bold text-faint">
            {darkMatter.length} tricky {darkMatter.length === 1 ? "star" : "stars"}
          </span>
        </div>

        {darkMatter.length === 0 ? (
          <div className="mt-5 flex items-center gap-3 rounded-2xl border-2 border-teal/20 bg-teal/[0.06] p-4">
            <Compass size={18} className="text-teal" />
            <p className="text-[12.5px] font-bold text-teal">
              No tricky stars here. Great day to explore something new!
            </p>
          </div>
        ) : (
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {darkMatter.map((item) => {
              const concept = getConcept(item.conceptId);
              const root = item.rootConceptId ? getConcept(item.rootConceptId) : null;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border-2 border-ink/[0.07] bg-cream/60 p-4 transition-all hover:-translate-y-0.5 hover:border-rose/30"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[13px] font-extrabold text-ink">{item.label}</div>
                      <div className="mt-1 text-[10.5px] font-bold text-faint">
                        {concept.name}
                        {root ? ` · from ${root.name}` : ""}
                      </div>
                    </div>
                    <span className="mono rounded-full bg-rose/10 px-2 py-0.5 text-[10px] font-extrabold text-rose">
                      {item.severity}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-[11px] font-semibold leading-relaxed text-muted">
                    {item.description}
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex-1">
                      <Meter value={item.severity} color="#e85b4f" height={5} />
                    </div>
                    <StartConceptButton
                      studentId={student.id}
                      conceptId={item.conceptId}
                      label="Fix it"
                      compact
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
