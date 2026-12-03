export type TransitionSchedule = {
  launched: boolean;
  showEastKildonanNotice: boolean;
  showDecemberBreak: boolean;
};

const winnipegDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Winnipeg",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export const INITIAL_TRANSITION_SCHEDULE: TransitionSchedule = {
  launched: false,
  showEastKildonanNotice: true,
  showDecemberBreak: true,
};

export function getTransitionSchedule(now: Date): TransitionSchedule {
  const parts = winnipegDate.formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((value) => value.type === type)!.value;
  const localDate = `${part("year")}-${part("month")}-${part("day")}`;

  return {
    launched: localDate >= "2026-12-04",
    showEastKildonanNotice: localDate <= "2026-12-11",
    showDecemberBreak: localDate < "2027-01-04",
  };
}

// All three changeovers fall in Winnipeg's winter (CST, UTC−06:00).
const CHANGEOVERS = [
  Date.parse("2026-12-04T00:00:00-06:00"),
  Date.parse("2026-12-12T00:00:00-06:00"),
  Date.parse("2027-01-04T00:00:00-06:00"),
];

export function nextTransitionRefresh(now: Date): number | null {
  const next = CHANGEOVERS.find((time) => time > now.getTime());
  // Cap long timers; browsers use signed 32-bit timeout values.
  return next === undefined
    ? null
    : Math.min(next - now.getTime() + 50, 24 * 60 * 60 * 1000);
}
