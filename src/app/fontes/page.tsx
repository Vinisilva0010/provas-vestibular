import type { Metadata } from "next";
import { openGraph } from "@/lib/seo";
import { Professor } from "@/components/professor/professor";
import { getDataset } from "@/lib/data/get-dataset";
import { formatShortDate } from "@/lib/format";
import { collectSources, type SourceLink } from "@/lib/sources";

export const metadata: Metadata = {
  title: "Fontes",
  description: "De onde vem cada informação do site: os editais e páginas oficiais de cada prova e a data em que foram conferidos.",
  alternates: { canonical: "/fontes" },
  openGraph: openGraph("/fontes", "Fontes", "De onde vem cada informação do site: os editais e páginas oficiais de cada prova e a data em que foram conferidos."),
};

function SourceList({ items }: { items: SourceLink[] }) {
  return (
    <ul className="mt-3 flex flex-col gap-3">
      {items.map((item) => (
        <li key={item.url} className="text-lg font-bold">
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="font-extrabold">
            {item.name}
          </a>
          <span> — conferido em {formatShortDate(item.checkedAt)}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function SourcesPage() {
  const exams = collectSources(await getDataset());

  return (
    <main className="mx-auto max-w-7xl px-5 pt-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="display-type text-[clamp(3rem,9vw,7rem)] leading-[0.88]">Fontes</h1>
          <p className="mt-4 max-w-2xl text-xl">
            Toda informação do site vem do site oficial de cada prova: editais, manuais e páginas da instituição.
            Abaixo estão todos os endereços usados e o dia em que cada um foi conferido.
          </p>
        </div>
        <Professor pose="reading" size="lg" className="self-center sm:self-end" />
      </div>

      <section className="mt-10 rounded-2xl border-4 border-ink bg-paper p-6 shadow-card">
        <h2 className="display-type text-4xl">Como os dados são conferidos</h2>
        <ul className="mt-4 flex list-disc flex-col gap-2 pl-6 text-lg font-bold">
          <li>Só entram links de domínios oficiais das instituições, como gov.br, fuvest.br e unicamp.br.</li>
          <li>Cada informação guarda o nome do documento, o link e a data em que foi conferida.</li>
          <li>Os dados são assinados antes de ir para o banco, e o site recusa qualquer dado com assinatura errada.</li>
          <li>Data que a instituição ainda não divulgou aparece como &ldquo;Ainda não divulgado&rdquo;, nunca como palpite.</li>
          <li>
            &ldquo;Anunciado&rdquo; marca uma data divulgada pela instituição que o site não conseguiu ler direto do
            documento oficial; confira no link antes de se programar.
          </li>
        </ul>
      </section>

      <div className="mt-10 grid gap-7 md:grid-cols-2">
        {exams.map((exam) => (
          <article key={exam.slug} className="rounded-2xl border-4 border-ink bg-paper p-6 shadow-card">
            <h2 className="display-type text-5xl leading-[0.9]">{exam.shortName}</h2>
            <h3 className="mt-5 text-xl font-extrabold">Fontes usadas</h3>
            <SourceList items={exam.sources} />
            {exam.documents.length > 0 && (
              <>
                <h3 className="mt-6 text-xl font-extrabold">Outros documentos oficiais</h3>
                <SourceList items={exam.documents} />
              </>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}
