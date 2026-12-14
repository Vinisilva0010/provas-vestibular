// @vitest-environment node
import { describe, expect, it } from "vitest";
import { realDataset } from "@/test/real-dataset";
import { buildLlmsTxt } from "./llms";

const base = "https://example.org";

describe("buildLlmsTxt", () => {
  const dataset = realDataset();

  it("starts with the title and summary the llms.txt format expects", () => {
    const text = buildLlmsTxt(dataset, base, false);
    expect(text.startsWith("# Provas para entrar na faculdade\n\n> ")).toBe(true);
  });

  it("links every exam page with absolute addresses", () => {
    const text = buildLlmsTxt(dataset, base, false);
    for (const exam of dataset.exams) expect(text).toContain(`(${base}/provas/${exam.slug})`);
    expect(text).toContain(`${base}/llms-full.txt`);
  });

  it("the full version answers the common questions with official data", () => {
    const text = buildLlmsTxt(dataset, base, true);
    expect(text).toContain("### Quando é a prova do IME 2027?");
    expect(text).toContain("20 de setembro de 2026");
    expect(text).toContain("### Quanto custa a inscrição da UFRGS 2027?");
    expect(text).toContain("R$ 180,00");
  });
});
