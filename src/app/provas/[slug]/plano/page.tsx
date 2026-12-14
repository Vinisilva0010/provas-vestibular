import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlanBuilder } from "@/components/plan/plan-builder";
import { Professor } from "@/components/professor/professor";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { getStudyPlan, studyPlans } from "@/content/study-plans";
import { getDataset } from "@/lib/data/get-dataset";
import { JsonLd } from "@/components/seo/json-ld";
import { buildExamView } from "@/lib/exam-view";
import { articles, breadcrumbJsonLd, clip, examLabel, openGraph } from "@/lib/seo";
import { resolveSiteUrl } from "@/lib/site-url";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const dataset = await getDataset();
  return dataset.exams.filter((exam) => Object.hasOwn(studyPlans, exam.slug)).map((exam) => ({ slug: exam.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const view = buildExamView(await getDataset(), slug);
  const plan = getStudyPlan(slug);
  if (!view || !plan) return { title: "Plano não encontrado" };
  const a = articles(slug);
  const title = `Plano de estudo ${a.of} ${examLabel(view)}: semanas e horas por matéria`;
  const description = clip(
    `Plano de estudo ${a.of} ${examLabel(view)} até o dia da prova, em base, prática e reta final. ${plan.basis}`,
  );
  const path = `/provas/${slug}/plano`;
  return { title, description, alternates: { canonical: path }, openGraph: openGraph(path, title, description, "article") };
}

export default async function StudyPlanPage({ params }: Props) {
  const { slug } = await params;
  const view = buildExamView(await getDataset(), slug);
  const plan = getStudyPlan(slug);
  if (!view || !plan) notFound();

  const examDates = view.events.flatMap((event) =>
    event.category === "exam-day" && event.startDate ? [{ label: event.label, startDate: event.startDate }] : [],
  );

  const base = resolveSiteUrl(process.env);

  return (
    <main className="mx-auto max-w-7xl px-5 pt-10">
      <JsonLd
        data={breadcrumbJsonLd(base, [
          { name: "Início", path: "/" },
          { name: "Provas", path: "/provas" },
          { name: view.exam.shortName, path: `/provas/${slug}` },
          { name: "Plano de estudo", path: `/provas/${slug}/plano` },
        ])}
      />
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge tone="violet" className="text-lg">
            Análise nossa
          </Badge>
          <h1 className="display-type mt-4 text-[clamp(3rem,9vw,7rem)] leading-[0.88]">
            Plano de estudo: {view.exam.shortName}
          </h1>
          <p className="mt-4 max-w-2xl text-xl">{plan.basis}</p>
          <div className="mt-6">
            <ButtonLink href={`/provas/${slug}`} variant="secondary">
              Voltar para a {view.exam.shortName}
            </ButtonLink>
          </div>
        </div>
        <Professor pose="reading" size="lg" className="self-center sm:self-end" />
      </div>

      <div className="mt-10">
        <PlanBuilder plan={plan} examDates={examDates} />
      </div>

      <section className="mt-12 rounded-2xl border-4 border-dashed border-ink bg-paper p-5">
        <h2 className="display-type text-3xl leading-none">Não esqueça</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-lg">
          {plan.warnings.map((warning) => (
            <li key={warning}>{warning}</li>
          ))}
        </ul>
        <p className="mt-4 text-base">
          Este plano é uma sugestão nossa, montada a partir da estrutura oficial da prova. Ajuste as horas para as
          matérias que você mais erra.
        </p>
      </section>
    </main>
  );
}
