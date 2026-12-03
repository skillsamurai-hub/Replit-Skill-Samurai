"use client";

import { useEffect, useState } from "react";
import {
  getTransitionSchedule,
  INITIAL_TRANSITION_SCHEDULE,
  nextTransitionRefresh,
} from "@/lib/sprk-transition-schedule";

export function useTransitionSchedule() {
  // Match the static export on the first render, then use the visitor's current
  // instant in Winnipeg rather than the build date or their browser time zone.
  const [schedule, setSchedule] = useState(INITIAL_TRANSITION_SCHEDULE);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const refresh = () => {
      clearTimeout(timer);
      const now = new Date();
      setSchedule(getTransitionSchedule(now));
      const delay = nextTransitionRefresh(now);
      if (delay !== null) timer = setTimeout(refresh, delay);
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") refresh();
    };

    refresh();
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return schedule;
}
