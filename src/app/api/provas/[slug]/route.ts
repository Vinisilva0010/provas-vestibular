import { apiHeaders, examDetailPayload } from "@/lib/api";
import { getDataset } from "@/lib/data/get-dataset";

export async function generateStaticParams() {
  const dataset = await getDataset();
  return dataset.exams.map((exam) => ({ slug: exam.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const payload = examDetailPayload(await getDataset(), slug);
  if (!payload) {
    return Response.json({ error: "Exam not found." }, { status: 404, headers: apiHeaders });
  }
  return Response.json(payload, { headers: apiHeaders });
}
