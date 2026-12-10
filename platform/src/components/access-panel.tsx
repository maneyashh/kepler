"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useSettings, type Settings } from "./settings-provider";
import { Pip } from "./pip";
import { cn } from "@/lib/utils";

const TOGGLES: Array<{
  key: keyof Pick<
    Settings,
    "dyslexia" | "readAloud" | "largeText" | "highContrast" | "reduceMotion" | "lowBandwidth"
  >;
  title: string;
  hint: string;
}> = [
  {
    key: "dyslexia",
    title: "Dyslexia-friendly text",
    hint: "Switches to Atkinson Hyperlegible with extra spacing.",
  },
  {
    key: "readAloud",
    title: "Read aloud",
    hint: "Adds a speaker button to questions and explanations.",
  },
  {
    key: "largeText",
    title: "Larger text",
    hint: "Scales the whole interface up.",
  },
  {
    key: "highContrast",
    title: "High contrast",
    hint: "Black background, white text, yellow actions.",
  },
  {
    key: "reduceMotion",
    title: "Reduce motion",
    hint: "Stops Pip's animations and page transitions.",
  },
  {
    key: "lowBandwidth",
    title: "Low bandwidth",
    hint: "Removes backgrounds and blur to save data.",
  },
];

export function AccessPanel({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { settings, update } = useSettings();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={() => onOpenChange(false)}
      onClick={(event) => {
        if (event.target === ref.current) onOpenChange(false);
      }}
      className="m-auto w-[min(94vw,540px)] rounded-xl2 bg-transparent p-0 backdrop:bg-black/75"
      aria-label="Reading and access options"
    >
      <div className="panel max-h-[88vh] overflow-y-auto p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Pip size={56} mood="listen" animated={!settings.reduceMotion} />
            <div>
              <h2 className="font-display text-xl font-bold">Reading & access</h2>
              <p className="text-sm text-mute">Tune the page to how you learn best.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="btn-quiet h-10 w-10 rounded-full p-0"
            aria-label="Close access options"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-6 space-y-2">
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
                  "flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition",
                  active
                    ? "border-accent/50 bg-accent/10"
                    : "border-line bg-deep/50 hover:border-line hover:bg-raise",
                )}
              >
                <span>
                  <span className="block text-sm font-bold text-ink">{toggle.title}</span>
                  <span className="block text-xs text-mute">{toggle.hint}</span>
                </span>
                <span
                  className={cn(
                    "relative h-6 w-11 shrink-0 rounded-full border transition",
                    active ? "border-accent bg-accent" : "border-line bg-panel",
                  )}
                  aria-hidden="true"
                >
                  <span
                    className={cn(
                      "absolute top-0.5 h-4.5 w-4.5 rounded-full transition-all",
                      active ? "left-[22px] bg-[#08101f]" : "left-0.5 bg-mute",
                    )}
                    style={{ height: 18, width: 18 }}
                  />
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-xs leading-relaxed text-faint">
          Settings apply instantly and are saved to your account. Motion also follows your device
          preference the first time you open Kepler.
        </p>
      </div>
    </dialog>
  );
}
