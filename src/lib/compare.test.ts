// @vitest-environment node
import { describe, expect, it } from "vitest";
import { realDataset } from "@/test/real-dataset";
import { buildComparison, comparisonLabels } from "./compare";

describe("buildComparison", () => {
  const compared = buildComparison(realDataset());

  it("has every exam of the data folder, sorted by name", () => {
    const names = compared.map((exam) => exam.shortName);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, "pt-BR")));
    expect(compared.map((exam) => exam.slug)).toContain("ime");
    expect(compared.map((exam) => exam.slug)).toContain("ufrgs");
  });

  it("gives every exam the same rows in the same order, never empty", () => {
    for (const exam of compared) {
      expect(exam.rows.map((row) => row.label)).toEqual([...comparisonLabels]);
      for (const row of exam.rows) expect(row.value.trim().length, `${exam.slug} ${row.label}`).toBeGreaterThan(0);
    }
  });

  it("shows the fee, vacancies and exam days from the official data", () => {
    const ime = compared.find((exam) => exam.slug === "ime");
    const value = (label: string) => ime?.rows.find((row) => row.label === label)?.value;
    expect(value("Taxa")).toBe("R$ 140,00");
    expect(value("Vagas")).toBe("100");
    expect(value("Dias de prova")).toContain("20 de setembro de 2026");
  });

  it("shows the final result, not an intermediate list or a later call", () => {
    const result = (slug: string) =>
      compared.find((exam) => exam.slug === slug)?.rows.find((row) => row.label === "Resultado")?.value;
    expect(result("unicamp")).toContain("1ª chamada");
    expect(result("uerj")).toContain("Resultado e classificação");
    expect(result("ime")).toContain("Resultado final");
  });
});
