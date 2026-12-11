"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { useSettings, type Settings } from "./settings-provider";
import { Pip } from "./pip";
import { cn } from "@/lib/utils";

const TOGGLES: Array<{ key: keyof Omit<Settings, "language">; label: string }> = [
  { key: "dyslexia", label: "Dyslexia-friendly text" },
  { key: "readAloud", label: "Read aloud" },
  { key: "largeText", label: "Larger text" },
  { key: "highContrast", label: "High contrast" },
  { key: "reduceMotion", label: "Reduce motion" },
  { key: "lowBandwidth", label: "Low bandwidth" },
];

export function OnboardingForm({
  name,
  initialGrade,
  initialExamDate,
}: {
  name: string;
  initialGrade: number;
  initialExamDate: string | null;
}) {
  const router = useRouter();
  const { settings, update } = useSettings();
  const [grade, setGrade] = useState(initialGrade === 10 ? 10 : 9);
  const [examDate, setExamDate] = useState(initialExamDate ?? "");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      const response = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          grade,
          examDate: examDate || null,
          settings,
        }),
      });
      if (!response.ok) {
        const data = await response.json();
        setError(data.error ?? "Could not save. Try again.");
        setPending(false);
        return;
      }
      router.push("/app");
      router.refresh();
    } catch {
      setError("Could not reach the server. Try again.");
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-8">
      <div>
        <p className="eyebrow">Step 1</p>
        <h2 className="mt-2 font-display text-2xl font-bold">Which class are you in, {name.split(" ")[0]}?</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[9, 10].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setGrade(option)}
              aria-pressed={grade === option}
              className={cn(
                "rounded-xl2 border p-5 text-left transition",
                grade === option
                  ? "border-accent bg-accent/10 shadow-glow"
                  : "border-line bg-deep/50 hover:border-accent/40",
              )}
            >
              <span className="font-display text-lg font-bold">Class {option}</span>
              <span className="mt-1 block text-sm text-mute">
                {option === 9
                  ? "Number systems, polynomials, linear equations and more."
                  : "Real numbers, quadratics, APs, trigonometry and board prep."}
              </span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-faint">
          You can change this later. Standard Maths only for Class 10.
        </p>
      </div>

      <div>
        <p className="eyebrow">Step 2</p>
        <h2 className="mt-2 font-display text-2xl font-bold">When is your next maths exam?</h2>
        <p className="mt-1 text-sm text-mute">
          Optional. It changes how much revision Kepler schedules.
        </p>
        <input
          type="date"
          className="field mt-4 max-w-xs"
          value={examDate}
          onChange={(event) => setExamDate(event.target.value)}
          aria-label="Next maths exam date"
        />
      </div>

      <div>
        <p className="eyebrow">Step 3</p>
        <h2 className="mt-2 font-display text-2xl font-bold">How should the page read?</h2>
        <p className="mt-1 text-sm text-mute">These apply instantly. You can change them any time.</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {TOGGLES.map((toggle) => {
            const active = settings[toggle.key];
            return (
              <button
                key={toggle.key}
                type="button"
                role="switch"
                aria-checked={active}
                onClick={() => update({ [toggle.key]: !active })}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition",
                  active
                    ? "border-accent/50 bg-accent/10 text-ink"
                    : "border-line bg-deep/50 text-mute hover:bg-raise",
                )}
              >
                {toggle.label}
                <span
                  className={cn(
                    "relative h-5 w-9 shrink-0 rounded-full border transition",
                    active ? "border-accent bg-accent" : "border-line bg-panel",
                  )}
                  aria-hidden="true"
                >
                  <span
                    className={cn(
                      "absolute top-0.5 h-4 w-4 rounded-full transition-all",
                      active ? "left-[18px] bg-[#08101f]" : "left-0.5 bg-mute",
                    )}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <p role="alert" className="rounded-lg border border-rose/40 bg-rose/10 px-3 py-2 text-sm text-rose">
          {error}
        </p>
      )}

      <div className="flex items-center gap-4 rounded-xl2 border border-line/70 bg-deep/50 p-4">
        <Pip size={80} mood="happy" animated={!settings.reduceMotion} />
        <div className="flex-1">
          <p className="text-sm font-semibold text-ink">Ready when you are.</p>
          <p className="text-xs text-mute">
            First up: pick a chapter, read the notes, and take the auto-marked concept check. It
            takes about 10 minutes.
          </p>
        </div>
        <button type="submit" className="btn-primary shrink-0" disabled={pending}>
          {pending ? <Loader2 size={16} className="animate-spin" /> : null}
          Enter Kepler <ArrowRight size={16} />
        </button>
      </div>
    </form>
  );
}
