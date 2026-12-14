import type { Dataset } from "./data/dataset";
import { buildExamView, phaseFacts } from "./exam-view";
import { formatCurrencyCents, formatDateRange, formatNumber } from "./format";
import { examFormatLabel, regionLabel } from "./labels";

/** One exam reduced to the facts shown side by side. Safe to send to the browser. */
export type ComparedExam = {
  slug: string;
  shortName: string;
  hasStudyPlan: boolean;
  rows: { label: string; value: string }[];
};

/** Row labels in the order they are shown, so every column lines up. */
export const comparisonLabels = [
  "Instituição",
  "Onde fica",
  "Formato",
  "Taxa",
  "Vagas",
  "Fases",
  "Dias de prova",
  "Resultado",
] as const;

/** Keys used in the data for the final result, in no particular order. */
const finalResultKeys = new Set(["final-result", "result", "first-call"]);

const notInformed = "Não informado";

/** Facts of the latest edition of every exam, sorted by name. */
export function buildComparison(dataset: Dataset): ComparedExam[] {
  return dataset.exams
    .map((exam) => {
      const view = buildExamView(dataset, exam.slug);
      const edition = view?.edition;
      const structure = view?.structure;
      const events = view?.events ?? [];

      const examDays = events
        .filter((event) => event.category === "exam-day" && event.startDate)
        .map((event) => `${event.label}: ${formatDateRange(event.startDate as string, event.endDate)}`);
      // The final result: the first dated event marked as such; otherwise the
      // last dated result. Events are already sorted by date.
      const results = events.filter((event) => event.category === "result" && event.startDate);
      const lastResult = results.find((event) => finalResultKeys.has(event.key)) ?? results.at(-1);

      const values: Record<(typeof comparisonLabels)[number], string> = {
        Instituição: exam.institution,
        "Onde fica": exam.states.map(regionLabel).join(", "),
        Formato: examFormatLabel[exam.examFormat],
        Taxa: edition?.feeCents !== undefined ? formatCurrencyCents(edition.feeCents) : notInformed,
        Vagas: edition?.vacanciesApprox !== undefined ? formatNumber(edition.vacanciesApprox) : notInformed,
        Fases:
          structure?.phases
            .map((phase) => {
              const facts = phaseFacts(phase);
              return facts.length > 0 ? `${phase.label} (${facts.join(", ")})` : phase.label;
            })
            .join("; ") ?? notInformed,
        "Dias de prova": examDays.length > 0 ? examDays.join("; ") : "Ainda não divulgado",
        Resultado: lastResult?.startDate
          ? `${lastResult.label}: ${formatDateRange(lastResult.startDate, lastResult.endDate)}`
          : "Ainda não divulgado",
      };

      return {
        slug: exam.slug,
        shortName: exam.shortName,
        hasStudyPlan: exam.hasStudyPlan,
        rows: comparisonLabels.map((label) => ({ label, value: values[label] })),
      };
    })
    .sort((a, b) => a.shortName.localeCompare(b.shortName, "pt-BR"));
}
