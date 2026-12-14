import { getDataset } from "@/lib/data/get-dataset";
import { buildExamView } from "@/lib/exam-view";
import { formatDateRange } from "@/lib/format";
import { ogCard, ogLine, ogSize } from "@/lib/og-card";
import { examLabel } from "@/lib/seo";

export const alt = "Datas, inscrição e edital da prova";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  const dataset = await getDataset();
  return dataset.exams.map((exam) => ({ slug: exam.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const view = buildExamView(await getDataset(), slug);
  if (!view) {
    return ogCard({ kicker: "Provas", title: "Prova não encontrada", lines: [] });
  }
  const firstDay = view.events.find((event) => event.category === "exam-day" && event.startDate);
  return ogCard({
    kicker: "Datas, inscrição e edital",
    title: examLabel(view),
    lines: [
      ogLine(view.exam.institution),
      ...(firstDay?.startDate ? [`${firstDay.label}: ${formatDateRange(firstDay.startDate, firstDay.endDate)}`] : []),
    ],
  });
}
