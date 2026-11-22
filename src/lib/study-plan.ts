import { toEpochDay } from "./dates/iso-date";

export type PlanPhaseKey = "base" | "practice" | "final";
export type PlanPhase = { key: PlanPhaseKey; startWeek: number; endWeek: number };

const MAX_WEEKS = 104;

function clampWeeks(weeks: number): number {
  if (!Number.isFinite(weeks)) return 1;
  return Math.min(MAX_WEEKS, Math.max(1, Math.floor(weeks)));
}

/**
 * Splits the weeks left into three phases: base (about 50%), practice
 * (about 30%) and final review (the rest, at least one week).
 */
export function splitWeeks(weeksLeft: number): PlanPhase[] {
  const weeks = clampWeeks(weeksLeft);
  let sizes: [PlanPhaseKey, number][];
  if (weeks === 1) {
    sizes = [["final", 1]];
  } else if (weeks === 2) {
    sizes = [["practice", 1], ["final", 1]];
  } else {
    let base = Math.round(weeks * 0.5);
    const practice = Math.max(1, Math.round(weeks * 0.3));
    let final = weeks - base - practice;
    if (final < 1) {
      base -= 1 - final;
      final = 1;
    }
    sizes = [["base", base], ["practice", practice], ["final", final]];
  }

  let next = 1;
  return sizes.map(([key, size]) => {
    const phase = { key, startWeek: next, endWeek: next + size - 1 };
    next += size;
    return phase;
  });
}

/** Hours per subject each week, rounded to half hours, at least 30 minutes. */
export function weeklyHours(hoursPerWeek: number, subjects: { name: string; share: number }[]) {
  return subjects.map((subject) => ({
    name: subject.name,
    hours: Math.max(0.5, Math.round(hoursPerWeek * subject.share * 2) / 2),
  }));
}

/** Weeks from today until the next date that has not passed, or null. */
export function weeksUntil(dates: string[], todayIsoDate: string): number | null {
  const today = toEpochDay(todayIsoDate);
  const upcoming = dates.map(toEpochDay).filter((day) => day >= today).sort((a, b) => a - b);
  const next = upcoming[0];
  if (next === undefined) return null;
  return Math.max(1, Math.ceil((next - today) / 7));
}

/** "2 h", "1h30", "30 min" */
export function formatHours(hours: number): string {
  if (hours < 1) return "30 min";
  return Number.isInteger(hours) ? `${hours} h` : `${Math.floor(hours)}h30`;
}
