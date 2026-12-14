import type { FaqItem } from "@/lib/seo";

/** Common questions about the exam, answered only with the official data shown on the page. */
export function ExamFaq({ title, items, checkedAt }: { title: string; items: FaqItem[]; checkedAt?: string }) {
  return (
    <section aria-labelledby="perguntas-frequentes" className="mx-auto max-w-7xl px-5 pt-20">
      <h2 id="perguntas-frequentes" className="display-type text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.9]">
        {title}
      </h2>
      {checkedAt && <p className="mt-3 text-lg font-extrabold">Respostas conferidas nas fontes oficiais em {checkedAt}.</p>}
      <dl className="mt-8 grid gap-5 lg:grid-cols-2">
        {items.map((item) => (
          <div key={item.question} className="min-w-0 rounded-2xl border-3 border-ink bg-paper p-6 shadow-card">
            <dt className="text-2xl font-extrabold">{item.question}</dt>
            <dd className="mt-3 text-lg font-bold [overflow-wrap:anywhere]">
              {item.link ? (
                <>
                  {item.shownAnswer}{" "}
                  <a href={item.link.url} rel="noopener noreferrer" target="_blank" className="underline decoration-3 underline-offset-4">
                    {item.link.label}
                  </a>
                </>
              ) : (
                item.answer
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
