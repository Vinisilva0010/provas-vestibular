import type { MetadataRoute } from "next";
import { getStudyPlan } from "@/content/study-plans";
import { getDataset } from "@/lib/data/get-dataset";
import { examCheckedAt } from "@/lib/seo";
import { resolveSiteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const dataset = await getDataset();
  const base = resolveSiteUrl(process.env);
  // The date the data was last published, not the current time.
  const lastModified = new Date(dataset.generatedAt * 1000);
  // Exam pages change when their data was last checked.
  const examModified = (slug: string) => {
    const checked = examCheckedAt(dataset, slug);
    return checked ? new Date(`${checked}T12:00:00-03:00`) : lastModified;
  };

  return [
    { url: `${base}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/provas`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/calendario`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/comparar`, lastModified, changeFrequency: "weekly", priority: 0.6 },
    { url: `${base}/calculadora`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/fontes`, lastModified, changeFrequency: "weekly", priority: 0.5 },
    ...dataset.exams.flatMap((exam) => [
      {
        url: `${base}/provas/${exam.slug}`,
        lastModified: examModified(exam.slug),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      },
      ...(getStudyPlan(exam.slug)
        ? [
            {
              url: `${base}/provas/${exam.slug}/plano`,
              lastModified: examModified(exam.slug),
              changeFrequency: "monthly" as const,
              priority: 0.7,
            },
          ]
        : []),
    ]),
  ];
}
