import { describe, expect, it } from "vitest";
import { studyPlans } from "@/content/study-plans";
import { formatHours, splitWeeks, weeklyHours, weeksUntil } from "./study-plan";

const ranges = (weeks: number) => splitWeeks(weeks).map((phase) => [phase.key, phase.startWeek, phase.endWeek]);

describe("splitWeeks", () => {
  it("splits the time into base, practice and final review", () => {
    expect(ranges(24)).toEqual([["base", 1, 12], ["practice", 13, 19], ["final", 20, 24]]);
    expect(ranges(10)).toEqual([["base", 1, 5], ["practice", 6, 8], ["final", 9, 10]]);
    expect(ranges(3)).toEqual([["base", 1, 1], ["practice", 2, 2], ["final", 3, 3]]);
  });

  it("keeps only the last phases when there is little time", () => {
    expect(ranges(2)).toEqual([["practice", 1, 1], ["final", 2, 2]]);
    expect(ranges(1)).toEqual([["final", 1, 1]]);
  });

  it("treats invalid numbers as the closest valid value", () => {
    expect(ranges(0)).toEqual([["final", 1, 1]]);
    expect(ranges(Number.NaN)).toEqual([["final", 1, 1]]);
    expect(splitWeeks(500).at(-1)?.endWeek).toBe(104);
  });
});

describe("weeklyHours", () => {
  it("splits the weekly hours by share, rounded to half hours and never zero", () => {
    expect(
      weeklyHours(10, [
        { name: "A", share: 0.2 },
        { name: "B", share: 0.04 },
      ]),
    ).toEqual([
      { name: "A", hours: 2 },
      { name: "B", hours: 0.5 },
    ]);
  });
});

describe("weeksUntil", () => {
  it("counts the weeks until the next date that has not passed", () => {
    expect(weeksUntil(["2026-11-08", "2026-12-06"], "2026-11-21")).toBe(3);
    expect(weeksUntil(["2026-11-21"], "2026-11-21")).toBe(1);
  });

  it("returns null when every date has passed", () => {
    expect(weeksUntil(["2026-11-08"], "2026-11-21")).toBeNull();
    expect(weeksUntil([], "2026-11-21")).toBeNull();
  });
});

describe("formatHours", () => {
  it("writes hours in plain Portuguese", () => {
    expect(formatHours(2)).toBe("2 h");
    expect(formatHours(1.5)).toBe("1h30");
    expect(formatHours(0.5)).toBe("30 min");
  });
});

describe("study plan content", () => {
  it.each(Object.entries(studyPlans))("%s has shares that add up to 100%%", (_slug, plan) => {
    const total = plan.subjects.reduce((sum, subject) => sum + subject.share, 0);
    expect(Math.abs(total - 1)).toBeLessThan(0.001);
  });

  it.each(Object.entries(studyPlans))("%s has unique subjects and tasks for every phase", (slug, plan) => {
    expect(plan.examSlug).toBe(slug);
    const names = plan.subjects.map((subject) => subject.name);
    expect(new Set(names).size).toBe(names.length);
    expect(plan.tasks.base.length).toBeGreaterThan(0);
    expect(plan.tasks.practice.length).toBeGreaterThan(0);
    expect(plan.tasks.final.length).toBeGreaterThan(0);
  });
});
