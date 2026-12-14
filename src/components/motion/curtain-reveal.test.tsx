import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CurtainReveal } from "./curtain-reveal";
import { MotionProvider } from "./motion-provider";

describe("CurtainReveal", () => {
  it("keeps the watched element unclipped and clips only the inner one", () => {
    render(
      <MotionProvider>
        <CurtainReveal className="outer">
          <p>Nove provas</p>
        </CurtainReveal>
      </MotionProvider>,
    );
    const text = screen.getByText("Nove provas");
    const inner = text.parentElement as HTMLElement;
    const outer = inner.parentElement as HTMLElement;
    expect(outer).toHaveClass("outer");
    expect(outer.style.clipPath).toBe("");
    expect(inner.style.clipPath).toContain("110%");
  });
});
