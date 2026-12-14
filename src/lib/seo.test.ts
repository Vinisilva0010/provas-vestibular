// @vitest-environment node
import { describe, expect, it } from "vitest";
import { buildExamView } from "@/lib/exam-view";
import { realDataset } from "@/test/real-dataset";
import {
  articles,
  clip,
  examDescription,
  examEventsJsonLd,
  examFaq,
  examTitle,
  faqJsonLd,
  serializeJsonLd,
} from "./seo";

const dataset = realDataset();
const view = (slug: string) => {
  const found = buildExamView(dataset, slug);
  if (!found) throw new Error(slug);
  return found;
};

describe("titles and descriptions", () => {
  it("names the exam and the year", () => {
    expect(examTitle(view("ime"))).toBe("IME 2027: datas, inscrição, como é a prova e edital");
  });

  it("keeps every description within 160 characters and built from the data", () => {
    for (const exam of dataset.exams) {
      const description = examDescription(view(exam.slug));
      expect(description.length, exam.slug).toBeLessThanOrEqual(160);
    }
    expect(examDescription(view("ime"))).toContain("20 de setembro de 2026");
  });

  it("cuts long text at a word", () => {
    expect(clip("um dois três quatro", 12)).toBe("um dois…");
    expect(clip("curto", 12)).toBe("curto");
  });
});

describe("Portuguese articles", () => {
  it("uses the feminine for universities and the masculine for the others", () => {
    expect(articles("fuvest").of).toBe("da");
    expect(articles("ufrgs").in).toBe("na");
    expect(articles("enem").of).toBe("do");
    expect(articles("ime").the).toBe("o");
  });
});

describe("examFaq", () => {
  it("answers only from the data and never leaves an answer empty", () => {
    for (const exam of dataset.exams) {
      for (const item of examFaq(view(exam.slug))) {
        expect(item.answer.trim().length, `${exam.slug}: ${item.question}`).toBeGreaterThan(0);
      }
    }
  });

  it("gives the official dates, fee and notice", () => {
    const faq = examFaq(view("ufrgs"));
    const answer = (start: string) => faq.find((item) => item.question.startsWith(start))?.answer ?? "";
    expect(answer("Quando é a prova da UFRGS")).toContain("28 de novembro de 2026");
    expect(answer("Quanto custa")).toContain("R$ 180,00");
    expect(answer("Onde está o edital")).toContain("https://www.ufrgs.br/");
  });
});

describe("structured data", () => {
  it("lists exam days as scheduled events in Brazil", () => {
    const events = examEventsJsonLd(view("ime"), "https://example.org");
    expect(events.length).toBeGreaterThan(0);
    expect(events[0]).toMatchObject({ "@type": "Event", startDate: "2026-09-20" });
  });

  it("builds an FAQ page with one answer per question", () => {
    const data = faqJsonLd([{ question: "P?", answer: "R." }]);
    expect(data).toMatchObject({ "@type": "FAQPage", mainEntity: [{ name: "P?", acceptedAnswer: { text: "R." } }] });
  });

  it("cannot close the script tag it is placed in", () => {
    expect(serializeJsonLd({ text: "</script><script>alert(1)</script>" })).not.toContain("</script>");
  });
});

describe("edital answer", () => {
  it("keeps the address in the text and gives the page a named link", () => {
    for (const exam of dataset.exams) {
      const item = examFaq(view(exam.slug)).find((entry) => entry.question.startsWith("Onde está o edital"));
      expect(item?.link?.url.startsWith("https://"), exam.slug).toBe(true);
      expect(item?.answer).toContain(item?.link?.url ?? "missing");
    }
  });
});
