import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { getStudyPlan } from "@/content/study-plans";
import { clampScore, firstPhaseRules, getFirstPhaseRule, uerjConcept } from "./first-phase";

function rule(slug: string) {
  const found = getFirstPhaseRule(slug);
  if (!found) throw new Error(`no rule for ${slug}`);
  return found;
}

describe("clampScore", () => {
  it("keeps whole numbers inside the range", () => {
    expect(clampScore(7, 12)).toBe(7);
    expect(clampScore(7.9, 12)).toBe(7);
    expect(clampScore(-3, 12)).toBe(0);
    expect(clampScore(99, 12)).toBe(12);
    expect(clampScore(Number.NaN, 12)).toBe(0);
  });
});

describe("firstPhaseRules", () => {
  it("covers only exams that exist in the data and have a study plan", () => {
    for (const { examSlug } of firstPhaseRules) {
      expect(() => readFileSync(join(process.cwd(), `data/exams/${examSlug}.json`))).not.toThrow();
      expect(getStudyPlan(examSlug), examSlug).toBeDefined();
    }
  });

  it("uses the question counts of the official structure", () => {
    const counts: Record<string, number> = {};
    for (const { examSlug, inputs } of firstPhaseRules) {
      counts[examSlug] = inputs.reduce((sum, input) => sum + input.max, 0);
    }
    expect(counts).toEqual({ fuvest: 80, ita: 48, ime: 40, uerj: 60, unesp: 90, ufrgs: 135 });
  });
});

describe("Fuvest", () => {
  it("eliminates below 24 correct answers", () => {
    expect(rule("fuvest").evaluate({ total: 23 }).passes).toBe(false);
    expect(rule("fuvest").evaluate({ total: 24 }).passes).toBe(true);
  });
});

describe("ITA", () => {
  it("needs 5 in every subject and an average of 5.0 in math, physics and chemistry", () => {
    expect(rule("ita").evaluate({ math: 6, physics: 6, chemistry: 6, english: 5 }).passes).toBe(true);
    expect(rule("ita").evaluate({ math: 12, physics: 12, chemistry: 12, english: 4 }).passes).toBe(false);
    // 17 of 36 correct gives 4.72, below 5.0, even with 5 in each subject.
    const low = rule("ita").evaluate({ math: 5, physics: 6, chemistry: 6, english: 12 });
    expect(low.passes).toBe(false);
    expect(low.lines.join(" ")).toContain("4,72");
  });
});

describe("IME", () => {
  it("needs 6 in math, 6 in physics, 4 in chemistry and 20 in total", () => {
    expect(rule("ime").evaluate({ math: 8, physics: 8, chemistry: 4 }).passes).toBe(true);
    expect(rule("ime").evaluate({ math: 5, physics: 15, chemistry: 10 }).passes).toBe(false);
    expect(rule("ime").evaluate({ math: 15, physics: 15, chemistry: 3 }).passes).toBe(false);
    expect(rule("ime").evaluate({ math: 7, physics: 7, chemistry: 5 }).passes).toBe(false);
  });
});

describe("UERJ", () => {
  it("turns correct answers into the concepts of the notice", () => {
    expect(uerjConcept(24)).toEqual({ concept: "E", points: 0 });
    expect(uerjConcept(25)).toEqual({ concept: "D", points: 5 });
    expect(uerjConcept(30)).toEqual({ concept: "D", points: 5 });
    expect(uerjConcept(31)).toEqual({ concept: "C", points: 10 });
    expect(uerjConcept(36)).toEqual({ concept: "C", points: 10 });
    expect(uerjConcept(37)).toEqual({ concept: "B", points: 15 });
    expect(uerjConcept(42)).toEqual({ concept: "B", points: 15 });
    expect(uerjConcept(43)).toEqual({ concept: "A", points: 20 });
    expect(rule("uerj").evaluate({ total: 24 }).passes).toBe(false);
  });
});

describe("Unesp", () => {
  it("disqualifies a grade below 20 of 100", () => {
    expect(rule("unesp").evaluate({ total: 17 }).passes).toBe(false);
    expect(rule("unesp").evaluate({ total: 18 }).passes).toBe(true);
  });
});

describe("UFRGS", () => {
  const nine = (value: number) =>
    Object.fromEntries(rule("ufrgs").inputs.map((input) => [input.key, value])) as Record<string, number>;

  it("needs one correct answer in every test and 41 in total", () => {
    expect(rule("ufrgs").evaluate(nine(5)).passes).toBe(true);
    expect(rule("ufrgs").evaluate(nine(4)).passes).toBe(false);
    const withZero = rule("ufrgs").evaluate({ ...nine(15), geography: 0 });
    expect(withZero.passes).toBe(false);
    expect(withZero.lines[0]).toContain("Geografia");
  });
});
