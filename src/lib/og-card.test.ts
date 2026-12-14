// @vitest-environment node
import { describe, expect, it } from "vitest";
import { ogLine } from "./og-card";

describe("ogLine", () => {
  it("keeps the name before the first comma", () => {
    expect(ogLine("Universidade Federal do Rio Grande do Sul (UFRGS), com o vestibular organizado pela Coperse")).toBe(
      "Universidade Federal do Rio Grande do Sul (UFRGS)",
    );
  });

  it("cuts long names at a word", () => {
    expect(ogLine("um dois três quatro cinco", 12)).toBe("um dois…");
  });
});
