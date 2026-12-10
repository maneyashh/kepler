"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, BatteryMedium, Clock3, Heart, X } from "lucide-react";
import type { Student } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { ScaleDots } from "./ui";
import { Mascot } from "./mascot";

export function CheckInDialog({
  student,
  open,
  onClose,
}: {
  student: Student;
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [energy, setEnergy] = useState(student.wellbeing.energy);
  const [stress, setStress] = useState(student.wellbeing.stress);
  const [minutes, setMinutes] = useState(student.wellbeing.availableMinutes);
  const [note, setNote] = useState(student.wellbeing.note ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dialogRef = useFocusTrap<HTMLDivElement>(open);

  useEffect(() => {
    if (open) {
      setEnergy(student.wellbeing.energy);
      setStress(student.wellbeing.stress);
      setMinutes(student.wellbeing.availableMinutes);
      setNote(student.wellbeing.note ?? "");
      setError(null);
    }
  }, [open, student]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  async function submit() {
    setSaving(true);
    setError(null);
    try {
      const response = await fetch("/api/checkin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: student.id,
          energy,
          stress,
          availableMinutes: minutes,
          note: note.trim() || undefined,
        }),
      });
      const data = (await response.json()) as { ok: boolean; error?: string };
      if (!data.ok) throw new Error(data.error ?? "Could not save check-in.");
      onClose();
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save check-in.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className={cn(
        "fixed inset-0 z-[60] flex items-center justify-center px-4 py-6 transition-opacity duration-300",
        open ? "opacity-100" : "pointer-events-none opacity-0",
      )}
      aria-hidden={!open}
      inert={!open}
    >
      <div className="absolute inset-0 bg-[#04050c]/75 backdrop-blur-[3px]" onClick={onClose} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Today's check-in"
        tabIndex={-1}
        className={cn(
          "panel relative z-10 max-h-[92vh] w-full max-w-[500px] overflow-y-auto bg-panel outline-none transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]",
          open ? "translate-y-0 scale-100 opacity-100" : "translate-y-5 scale-[0.97] opacity-0",
        )}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-br from-sun/20 via-pink/10 to-transparent" />
        <div className="relative flex items-start justify-between px-6 pt-6">
          <div className="flex items-start gap-4">
            <Mascot size={64} mood="happy" className="hidden shrink-0 sm:block" />
            <div>
              <div className="label">Quick check-in</div>
              <h2 className="display mt-1.5 text-[28px] leading-[1.05]">How are you today?</h2>
              <p className="mt-1.5 text-[12.5px] font-semibold text-muted">
                No right answers. This just helps Kepler plan a good day for you.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink/10 bg-panel text-muted transition-colors hover:text-ink"
            aria-label="Close check-in"
          >
            <X size={15} />
          </button>
        </div>

        <div className="relative space-y-4 px-6 py-6">
          <div className="rounded-2xl border-2 border-sun/30 bg-sun/[0.08] p-4">
            <div className="flex items-center gap-2 text-gold">
              <BatteryMedium size={15} />
              <span className="text-[12.5px] font-extrabold">How much energy do you have?</span>
              <span className="mono ml-auto text-[11px] font-extrabold text-muted">{energy}/5</span>
            </div>
            <div className="mt-3.5">
              <ScaleDots
                value={energy}
                max={5}
                name="Energy"
                color="#ffc93c"
                onChange={setEnergy}
                lowLabel="running on empty"
                highLabel="full of beans"
              />
            </div>
          </div>

          <div className="rounded-2xl border-2 border-sky/30 bg-sky/[0.07] p-4">
            <div className="flex items-center gap-2 text-blue">
              <Heart size={15} />
              <span className="text-[12.5px] font-extrabold">How heavy does today feel?</span>
              <span className="mono ml-auto text-[11px] font-extrabold text-muted">{stress}/5</span>
            </div>
            <div className="mt-3.5">
              <ScaleDots
                value={stress}
                max={5}
                name="How heavy today feels"
                color="#4dabf7"
                onChange={setStress}
                lowLabel="light"
                highLabel="heavy"
              />
            </div>
          </div>

          <div className="rounded-2xl border-2 border-teal/25 bg-teal/[0.06] p-4">
            <div className="flex items-center gap-2 text-teal">
              <Clock3 size={15} />
              <span className="text-[12.5px] font-extrabold">How much time do you have?</span>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {[10, 25, 45, 60].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setMinutes(value)}
                  aria-pressed={minutes === value}
                  className={cn(
                    "rounded-xl border-2 py-2.5 text-[12.5px] font-extrabold transition-all",
                    minutes === value
                      ? "border-teal bg-panel text-teal shadow-pop"
                      : "border-ink/10 bg-panel/70 text-muted hover:border-teal/40",
                  )}
                >
                  {value}m
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="checkin-note" className="text-[12px] font-extrabold text-ink">
              Anything on your mind? <span className="font-bold text-faint">(optional)</span>
            </label>
            <textarea
              id="checkin-note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={2}
              maxLength={280}
              placeholder="Long day. Practice was cancelled. Quiz on Friday."
              className="field mt-2 resize-none text-[13px]"
            />
          </div>

          {error && <p className="text-[12px] font-bold text-rose">{error}</p>}
        </div>

        <div className="relative flex items-center justify-between gap-3 border-t-2 border-ink/[0.07] px-6 py-4">
          <button type="button" onClick={onClose} className="btn btn-quiet h-10 px-3">
            Not now
          </button>
          <button
            type="button"
            onClick={submit}
            disabled={saving}
            className="btn btn-primary h-11 px-5 text-[13.5px] disabled:opacity-50"
          >
            {saving ? "Making a new plan…" : "Make my plan"}
            {!saving && <ArrowRight size={15} />}
          </button>
        </div>
      </div>
    </div>
  );
}
