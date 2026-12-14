import type { Dataset } from "./data/dataset";
import type { ExamEvent } from "./data/schemas";
import { type ExamView, finalResultEvent, phaseFacts } from "./exam-view";
import { formatCurrencyCents, formatDateRange, formatNumber, formatShortDate } from "./format";
import { siteName } from "./site";

/** Longest description sent to search engines; longer text is cut at a word. */
const MAX_DESCRIPTION = 160;

export const siteDescription =
  "Datas, inscrições, como é a prova, o que elimina e os editais oficiais do Enem, Fuvest, Unicamp, Unesp, UERJ, ITA, IME, UFRGS e UFPR, com a fonte de cada informação.";

/**
 * Full Open Graph block for a page. Next.js replaces (does not merge) a nested
 * openGraph object, so every page sends the whole block.
 */
export function openGraph(path: string, title?: string, description?: string, type: "website" | "article" = "website") {
  return {
    siteName,
    locale: "pt_BR",
    type,
    url: path,
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
  };
}

export function clip(text: string, max = MAX_DESCRIPTION): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

function dated(events: ExamEvent[], category: ExamEvent["category"]) {
  return events.filter((event) => event.category === category && event.startDate);
}

function when(event: ExamEvent): string {
  return formatDateRange(event.startDate as string, event.endDate);
}

/** "IME 2027" or just "IME" when there is no edition. */
export function examLabel(view: ExamView): string {
  return view.editionYear ? `${view.exam.shortName} ${view.editionYear}` : view.exam.shortName;
}

/** Exams named after a university or foundation take the feminine article in Portuguese. */
const feminine = new Set(["fuvest", "unicamp", "unesp", "uerj", "ufrgs", "ufpr"]);

/** Portuguese contractions for the exam name: "do Enem", "da Fuvest". */
export function articles(slug: string) {
  const isFeminine = feminine.has(slug) || /^u[a-z]*$/.test(slug);
  return isFeminine
    ? { the: "a", of: "da", in: "na" }
    : { the: "o", of: "do", in: "no" };
}

export function examTitle(view: ExamView): string {
  return `${examLabel(view)}: datas, inscrição, como é a prova e edital`;
}

/** One sentence per fact, built from the data, cut to the length search engines show. */
export function examDescription(view: ExamView): string {
  const parts: string[] = [];
  const firstDay = dated(view.events, "exam-day")[0];
  if (firstDay) parts.push(`${firstDay.label} em ${when(firstDay)}.`);
  if (view.edition?.feeCents !== undefined) parts.push(`Taxa de ${formatCurrencyCents(view.edition.feeCents)}.`);
  if (view.edition?.vacanciesApprox !== undefined) parts.push(`${formatNumber(view.edition.vacanciesApprox)} vagas.`);
  parts.push("Datas e regras conferidas no edital oficial.");
  return clip(`${examLabel(view)}: ${parts.join(" ")}`);
}

/**
 * `answer` is the full text (structured data and llms.txt). When `link` is
 * set, the page shows `shownAnswer` followed by the link instead of a raw
 * address, which would not wrap on a phone.
 */
export type FaqItem = { question: string; answer: string; shownAnswer?: string; link?: { label: string; url: string } };

/**
 * Questions people search for, answered only with the official data. A
 * question is left out when the data has no answer, so nothing is guessed.
 */
export function examFaq(view: ExamView): FaqItem[] {
  const { exam, edition, structure, events } = view;
  const name = examLabel(view);
  const a = articles(exam.slug);
  const items: FaqItem[] = [];

  const examDays = dated(events, "exam-day");
  items.push({
    question: `Quando é a prova ${a.of} ${name}?`,
    answer:
      examDays.length > 0
        ? examDays.map((event) => `${event.label}: ${when(event)}.`).join(" ")
        : "As datas de prova ainda não foram divulgadas pela organização.",
  });

  const registration = dated(events, "registration");
  if (registration.length > 0) {
    items.push({
      question: `Quando são as inscrições ${a.of} ${name}?`,
      answer: registration.map((event) => `${event.label}: ${when(event)}.`).join(" "),
    });
  }

  if (edition?.feeCents !== undefined) {
    items.push({
      question: `Quanto custa a inscrição ${a.of} ${name}?`,
      answer: [`A taxa é de ${formatCurrencyCents(edition.feeCents)}.`, edition.feeNote].filter(Boolean).join(" "),
    });
  }

  if (edition?.vacanciesApprox !== undefined) {
    items.push({
      question: `Quantas vagas ${a.the} ${name} oferece?`,
      answer: edition.vacanciesNote ?? `Cerca de ${formatNumber(edition.vacanciesApprox)} vagas.`,
    });
  }

  if (structure) {
    const phases = structure.phases.map((phase) => {
      const facts = phaseFacts(phase);
      const subjects = phase.subjects.join(", ");
      return `${phase.label}${facts.length > 0 ? ` (${facts.join(", ")})` : ""}: ${subjects}.`;
    });
    items.push({ question: `Como é a prova ${a.of} ${name}?`, answer: phases.join(" ") });

    if (structure.eliminationRules && structure.eliminationRules.length > 0) {
      items.push({
        question: `O que elimina o candidato ${a.in} ${name}?`,
        answer: structure.eliminationRules.slice(0, 4).join(" "),
      });
    }
  }

  const result = finalResultEvent(events);
  items.push({
    question: `Quando sai o resultado ${a.of} ${name}?`,
    answer: result
      ? `${result.label}: ${when(result)}.`
      : "A data do resultado ainda não foi divulgada pela organização.",
  });

  const notice = edition?.documents?.find((document) => document.kind === "notice");
  items.push({
    question: `Onde está o edital ${a.of} ${name}?`,
    ...(notice
      ? {
          answer: `No site oficial: ${notice.label} (${notice.url}).`,
          shownAnswer: "No site oficial:",
          link: { label: notice.label, url: notice.url },
        }
      : {
          answer: `No site oficial da prova: ${exam.officialSiteUrl}.`,
          shownAnswer: "No site oficial da prova:",
          link: { label: exam.officialSiteUrl.replace(/^https:\/\//, ""), url: exam.officialSiteUrl },
        }),
  });

  return items;
}

/** The newest date any document of this exam was checked, for "atualizado em". */
export function examCheckedAt(dataset: Dataset, slug: string): string | undefined {
  const dates = [
    ...dataset.exams.filter((item) => item.slug === slug),
    ...dataset.editions.filter((item) => item.examSlug === slug),
    ...dataset.events.filter((item) => item.examSlug === slug),
    ...dataset.structures.filter((item) => item.examSlug === slug),
  ].map((item) => item.checkedAt);
  return dates.sort().at(-1);
}

type JsonLd = Record<string, unknown>;

export function websiteJsonLd(base: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: `${base}/`,
    inLanguage: "pt-BR",
    description: siteDescription,
  };
}

export function breadcrumbJsonLd(base: string, trail: { name: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${base}${item.path}`,
    })),
  };
}

export function faqJsonLd(items: FaqItem[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** Exam days as schema.org events, in Brasília time. Only dated, announced days. */
export function examEventsJsonLd(view: ExamView, base: string): JsonLd[] {
  const { exam } = view;
  const region = exam.states.filter((state) => state !== "BR");
  return dated(view.events, "exam-day").map((event) => ({
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${examLabel(view)} — ${event.label}`,
    startDate: event.startDate,
    endDate: event.endDate ?? event.startDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: region.length > 0 ? `Locais de prova divulgados pela organização (${region.join(", ")})` : "Locais de prova divulgados pela organização",
      address: {
        "@type": "PostalAddress",
        addressCountry: "BR",
        ...(region.length === 1 ? { addressRegion: region[0] } : {}),
      },
    },
    organizer: { "@type": "Organization", name: exam.institution, url: exam.officialSiteUrl },
    description: `${event.label}. Fonte: ${event.sourceName}, conferido em ${formatShortDate(event.checkedAt)}.`,
    url: `${base}/provas/${exam.slug}`,
    inLanguage: "pt-BR",
  }));
}

/** Safe to put inside a script tag: "<" can never close it. */
export function serializeJsonLd(data: JsonLd | JsonLd[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
