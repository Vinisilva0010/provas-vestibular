// @vitest-environment node
import { describe, expect, it } from "vitest";
import { isOfficialUrl } from "@/lib/data/official-domains";
import { realDataset } from "@/test/real-dataset";
import { collectSources } from "./sources";

describe("collectSources", () => {
  const sources = collectSources(realDataset());

  it("lists every exam with at least one source", () => {
    expect(sources.length).toBe(realDataset().exams.length);
    for (const exam of sources) expect(exam.sources.length, exam.slug).toBeGreaterThan(0);
  });

  it("lists each address once, with official https links only", () => {
    for (const exam of sources) {
      const urls = [...exam.sources, ...exam.documents].map((source) => source.url);
      expect(new Set(urls).size, exam.slug).toBe(urls.length);
      for (const url of urls) expect(isOfficialUrl(url), url).toBe(true);
    }
  });

  it("keeps the latest check date of a repeated source", () => {
    const uerj = sources.find((exam) => exam.slug === "uerj");
    const calendar = uerj?.sources.find((source) => source.url === "https://www.vestibular.uerj.br/");
    expect(calendar?.checkedAt).toBe("2026-12-13");
  });
});
