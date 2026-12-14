import type { Dataset } from "./data/dataset";

export type SourceLink = { name: string; url: string; checkedAt: string; official: boolean };
export type ExamSources = { slug: string; shortName: string; sources: SourceLink[]; documents: SourceLink[] };

/**
 * Every source the site used, by exam: one line per address, with the most
 * recent date it was checked, plus the official documents of each edition.
 */
export function collectSources(dataset: Dataset): ExamSources[] {
  return dataset.exams
    .map((exam) => {
      const byUrl = new Map<string, SourceLink>();
      const documents = [
        exam,
        ...dataset.editions.filter((item) => item.examSlug === exam.slug),
        ...dataset.structures.filter((item) => item.examSlug === exam.slug),
        ...dataset.events.filter((item) => item.examSlug === exam.slug),
      ];
      for (const document of documents) {
        const known = byUrl.get(document.sourceUrl);
        if (!known || known.checkedAt < document.checkedAt) {
          byUrl.set(document.sourceUrl, {
            name: document.sourceName,
            url: document.sourceUrl,
            checkedAt: document.checkedAt,
            official: document.nature === "official",
          });
        }
      }

      const officialDocuments = new Map<string, SourceLink>();
      for (const edition of dataset.editions.filter((item) => item.examSlug === exam.slug)) {
        for (const document of edition.documents ?? []) {
          if (!officialDocuments.has(document.url) && !byUrl.has(document.url)) {
            officialDocuments.set(document.url, {
              name: document.label,
              url: document.url,
              checkedAt: edition.checkedAt,
              official: true,
            });
          }
        }
      }

      const byName = (a: SourceLink, b: SourceLink) => a.name.localeCompare(b.name, "pt-BR");
      return {
        slug: exam.slug,
        shortName: exam.shortName,
        sources: [...byUrl.values()].sort(byName),
        documents: [...officialDocuments.values()].sort(byName),
      };
    })
    .sort((a, b) => a.shortName.localeCompare(b.shortName, "pt-BR"));
}
