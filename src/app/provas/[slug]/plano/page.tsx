import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlanBuilder } from "@/components/plan/plan-builder";
import { Professor } from "@/components/professor/professor";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { getStudyPlan, studyPlans } from "@/content/study-plans";
import { getDataset } from "@/lib/data/get-dataset";
import { buildExamView } from "@/lib/exam-view";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const dataset = await getDataset();
  return dataset.exams.filter((exam) => Object.hasOwn(studyPlans, exam.slug)).map((exam) => ({ slug: exam.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const view = buildExamView(await getDataset(), slug);
  if (!view || !getStudyPlan(slug)) return { title: "Plano não encontrado" };
  return {
    title: `Plano de estudo para a ${view.exam.shortName}`,
    description: `Plano de estudo da ${view.exam.shortName} dividido em base, prática e reta final, com horas por matéria.`,
  };
}

export default async function StudyPlanPage({ params }: Props) {
  const { slug } = await params;
  const view = buildExamView(await getDataset(), slug);
  const plan = getStudyPlan(slug);
  if (!view || !plan) notFound();

  const examDates = view.events.flatMap((event) =>
    event.category === "exam-day" && event.startDate ? [{ label: event.label, startDate: event.startDate }] : [],
  );

  return (
    <main className="mx-auto max-w-7xl px-5 pt-10">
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
