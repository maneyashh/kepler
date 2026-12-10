import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function newId(prefix: string) {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 9)}`;
}

export function pct(value: number) {
  return `${Math.round(value * 100)}%`;
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function daysUntil(dateISO: string | null | undefined) {
  if (!dateISO) return null;
  const target = new Date(`${dateISO}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / 86_400_000);
}

export function formatDate(date: Date | string | null | undefined) {
  if (!date) return "—";
  const value = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(value.getTime())) return "—";
  return value.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export function relativeWhen(date: Date | string | null | undefined) {
  if (!date) return "not yet";
  const value = typeof date === "string" ? new Date(date) : date;
  const diff = Math.round((value.getTime() - Date.now()) / 86_400_000);
  if (diff <= 0) return "today";
  if (diff === 1) return "tomorrow";
  return `in ${diff} days`;
}

export function greeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 5) return "Late night";
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

const SUPERSCRIPTS = "⁰¹²³⁴⁵⁶⁷⁸⁹";

export function superscriptToCaret(input: string) {
  return input.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (run) => {
    const digits = [...run].map((ch) => SUPERSCRIPTS.indexOf(ch)).join("");
    return `^${digits}`;
  });
}

export function normalizeAnswer(input: string) {
  return superscriptToCaret(input)
    .trim()
    .toLowerCase()
    .replace(/[−–—]/g, "-")
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/√\s*\(?([0-9a-z.]+)\)?/g, "sqrt($1)")
    .replace(/π/g, "pi")
    .replace(/\s+/g, "")
    .replace(/^\+/, "");
}
