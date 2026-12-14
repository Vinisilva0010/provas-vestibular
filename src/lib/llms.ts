import type { Dataset } from "./data/dataset";
import { buildExamView } from "./exam-view";
import { formatShortDate } from "./format";
import { examCheckedAt, examFaq, examLabel, siteDescription } from "./seo";
import { siteName } from "./site";
import { getStudyPlan } from "@/content/study-plans";

/**
 * llms.txt (https://llmstxt.org): a plain Markdown map of the site for AI
 * assistants. The short file lists the pages; the full one also carries every
 * answer of the exam pages, built from the same official data.
 */
export function buildLlmsTxt(dataset: Dataset, base: string, full: boolean): string {
  const lines: string[] = [
    `# ${siteName}`,
    "",
    `> ${siteDescription}`,
    "",
    "Todas as informações vêm dos sites oficiais de cada prova (editais, manuais e páginas da instituição). Cada dado guarda o link da fonte e o dia em que foi conferido. Datas que a instituição ainda não divulgou aparecem como \"Ainda não divulgado\"; o site nunca estima datas. Datas no horário de Brasília.",
    "",
    "## Provas",
    "",
  ];

  const views = [...dataset.exams]
    .sort((a, b) => a.shortName.localeCompare(b.shortName, "pt-BR"))
    .flatMap((exam) => {
      const view = buildExamView(dataset, exam.slug);
      return view ? [view] : [];
    });

  for (const view of views) {
    const { exam } = view;
    lines.push(`- [${examLabel(view)}](${base}/provas/${exam.slug}): ${exam.summary}`);
    if (getStudyPlan(exam.slug)) {
      lines.push(`- [Plano de estudo ${examLabel(view)}](${base}/provas/${exam.slug}/plano): semanas até a prova e horas por matéria`);
    }
  }

  lines.push(
    "",
    "## Ferramentas",
    "",
    `- [Calendário](${base}/calendario): todas as datas de todas as provas`,
    `- [Comparar provas](${base}/comparar): até três provas lado a lado`,
    `- [Calculadora da 1ª fase](${base}/calculadora): aplica as regras de eliminação do edital aos acertos`,
    `- [Fontes](${base}/fontes): todos os links oficiais usados e a data da conferência`,
    "",
    "## Dados abertos",
    "",
    `- [API de provas](${base}/api/provas): lista em JSON`,
    `- [API de uma prova](${base}/api/provas/fuvest): exemplo com todos os dados e fontes de uma prova`,
  );

  if (!full) {
    lines.push("", "## Optional", "", `- [Versão completa](${base}/llms-full.txt): todas as respostas de cada prova`);
    return `${lines.join("\n")}\n`;
  }

  for (const view of views) {
    const checked = examCheckedAt(dataset, view.exam.slug);
    lines.push(
      "",
      `## ${examLabel(view)}`,
      "",
      `${view.exam.officialName}. ${view.exam.institution}.`,
      `Página: ${base}/provas/${view.exam.slug}. Site oficial: ${view.exam.officialSiteUrl}.`,
      ...(checked ? [`Conferido nas fontes oficiais em ${formatShortDate(checked)}.`] : []),
      "",
    );
    for (const item of examFaq(view)) {
      lines.push(`### ${item.question}`, "", item.answer, "");
    }
  }
  return `${lines.join("\n").trimEnd()}\n`;
}
