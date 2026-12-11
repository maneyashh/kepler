"use client";

import { useEffect } from "react";

export function StudyTracker({
  chapterId,
  type,
  title,
}: {
  chapterId: string;
  type: "notes_view" | "formula_view";
  title?: string;
}) {
  useEffect(() => {
    const payload = JSON.stringify({ type, chapterId, title });
    void fetch("/api/study/event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
    }).catch(() => undefined);
  }, [chapterId, type, title]);

  return null;
}
