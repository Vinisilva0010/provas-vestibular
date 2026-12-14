import type { Metadata } from "next";
import { openGraph } from "@/lib/seo";
import { ExamComparer } from "@/components/compare/exam-comparer";
import { Professor } from "@/components/professor/professor";
import { buildComparison } from "@/lib/compare";
import { getDataset } from "@/lib/data/get-dataset";

export const metadata: Metadata = {
  title: "Comparar provas",
  description: "Coloque até três provas lado a lado: taxa, vagas, fases, dias de prova e resultado.",
  alternates: { canonical: "/comparar" },
  openGraph: openGraph("/comparar", "Comparar provas", "Coloque até três provas lado a lado: taxa, vagas, fases, dias de prova e resultado."),
};

export default async function ComparePage() {
  const exams = buildComparison(await getDataset());
  const initial = ["fuvest", "unicamp", "unesp"].filter((slug) => exams.some((exam) => exam.slug === slug));

  return (
    <main className="mx-auto max-w-7xl px-5 pt-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="display-type text-[clamp(3rem,9vw,7rem)] leading-[0.88]">Comparar provas</h1>
          <p className="mt-4 max-w-2xl text-xl">
            Escolha até três provas para ver lado a lado a taxa, as vagas, as fases, os dias de prova e o resultado.
            Tudo vem dos editais de cada prova.
          </p>
        </div>
        <Professor pose="thinking" size="lg" className="self-center sm:self-end" />
      </div>
      <div className="mt-10">
        <ExamComparer exams={exams} initial={initial} />
      </div>
    </main>
  );
}
