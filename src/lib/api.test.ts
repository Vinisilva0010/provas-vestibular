import { describe, expect, it } from "vitest";
import { examDetailPayload, examListPayload } from "./api";
import type { Dataset } from "./data/dataset";

const exam = (slug: string, shortName: string) => ({
  id: `pvb-exam-${slug}`,
  type: "exam",
  slug,
  shortName,
  officialName: `${shortName} oficial`,
  states: ["SP"],
  hasStudyPlan: true,
  summary: "Resumo",
});

const dataset = {
  generatedAt: 1700000000,
  exams: [exam("fuvest", "Fuvest"), exam("enem", "Enem")],
  events: [
    {
      id: "pvb-event-fuvest-2027-phase-1",
      examSlug: "fuvest",
      editionYear: 2027,
      key: "phase-1",
      label: "1ª fase",
      status: "official",
      startDate: "2026-11-01",
    },
  ],
  editions: [{ id: "pvb-edition-fuvest-2027", examSlug: "fuvest", editionYear: 2027 }],
  structures: [],
} as unknown as Dataset;

describe("examListPayload", () => {
  it("lists every exam in slug order with a link to its details", () => {
    const payload = examListPayload(dataset);
    expect(payload.apiVersion).toBe(1);
    expect(payload.generatedAt).toBe("2023-11-14T22:13:20.000Z");
    expect(payload.exams.map((item) => item.slug)).toEqual(["enem", "fuvest"]);
    expect(payload.exams[1]).toEqual({
      id: "pvb-exam-fuvest",
      slug: "fuvest",
      shortName: "Fuvest",
      officialName: "Fuvest oficial",
      states: ["SP"],
      hasStudyPlan: true,
      href: "/api/provas/fuvest",
    });
  });
});

describe("examDetailPayload", () => {
  it("returns null for an unknown exam", () => {
    expect(examDetailPayload(dataset, "unicamp")).toBeNull();
  });

  it("returns the latest edition with its events", () => {
    const payload = examDetailPayload(dataset, "fuvest");
    expect(payload?.exam.slug).toBe("fuvest");
    expect(payload?.editionYear).toBe(2027);
    expect(payload?.edition?.id).toBe("pvb-edition-fuvest-2027");
    expect(payload?.structure).toBeNull();
    expect(payload?.events.map((event) => event.key)).toEqual(["phase-1"]);
  });

  it("uses null when an exam has no edition yet", () => {
    const payload = examDetailPayload(dataset, "enem");
    expect(payload?.editionYear).toBeNull();
    expect(payload?.edition).toBeNull();
    expect(payload?.events).toEqual([]);
  });
});
