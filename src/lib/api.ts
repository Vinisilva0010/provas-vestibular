import type { Dataset } from "./data/dataset";
import { buildExamView } from "./exam-view";

/**
 * Public read-only JSON API. It serves the same verified data as the pages,
 * so every field keeps its source and the date it was checked.
 */

/** Public data with no credentials, so any client may read it. */
export const apiHeaders = { "Access-Control-Allow-Origin": "*" };

const API_VERSION = 1;

const publishedAt = (dataset: Dataset) => new Date(dataset.generatedAt * 1000).toISOString();

export function examListPayload(dataset: Dataset) {
  return {
    apiVersion: API_VERSION,
    generatedAt: publishedAt(dataset),
    exams: [...dataset.exams]
      .sort((a, b) => a.slug.localeCompare(b.slug))
      .map((exam) => ({
        id: exam.id,
        slug: exam.slug,
        shortName: exam.shortName,
        officialName: exam.officialName,
        states: exam.states,
        hasStudyPlan: exam.hasStudyPlan,
        href: `/api/provas/${exam.slug}`,
      })),
  };
}

export function examDetailPayload(dataset: Dataset, slug: string) {
  const view = buildExamView(dataset, slug);
  if (!view) return null;
  return {
    apiVersion: API_VERSION,
    generatedAt: publishedAt(dataset),
    exam: view.exam,
    editionYear: view.editionYear ?? null,
    edition: view.edition ?? null,
    structure: view.structure ?? null,
    events: view.events,
  };
}
