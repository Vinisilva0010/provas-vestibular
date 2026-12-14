"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/cn";
import type { ComparedExam } from "@/lib/compare";

const MAX_SELECTED = 3;
const tones = ["bg-sun-soft", "bg-coral-soft", "bg-violet-soft"];

export function ExamComparer({ exams, initial }: { exams: ComparedExam[]; initial: string[] }) {
  const [selected, setSelected] = useState<string[]>(initial.filter((slug) => exams.some((e) => e.slug === slug)));
  const chosen = selected
    .map((slug) => exams.find((exam) => exam.slug === slug))
    .filter((exam): exam is ComparedExam => exam !== undefined);
  const full = selected.length >= MAX_SELECTED;

  function toggle(slug: string) {
    setSelected((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : full ? current : [...current, slug],
    );
  }

  return (
    <div>
      <fieldset className="rounded-2xl border-4 border-ink bg-paper p-5 shadow-card">
        <legend className="px-2 text-xl font-extrabold">Escolha até {MAX_SELECTED} provas</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {exams.map((exam) => {
            const isOn = selected.includes(exam.slug);
            return (
              <button
                key={exam.slug}
                type="button"
                aria-pressed={isOn}
                disabled={!isOn && full}
                onClick={() => toggle(exam.slug)}
                className={cn(
                  "min-h-12 rounded-full border-3 border-ink px-5 text-lg font-extrabold",
                  isOn ? "bg-sun" : "bg-paper",
                  "disabled:cursor-not-allowed disabled:border-dashed",
                )}
              >
                {exam.shortName}
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="mt-4 text-lg font-extrabold">
          {chosen.length === 0
            ? "Nenhuma prova escolhida."
            : `${chosen.length} de ${MAX_SELECTED} escolhidas${full ? ". Tire uma para escolher outra." : "."}`}
        </p>
      </fieldset>

      {chosen.length > 0 && (
        <div className={cn("mt-10 grid gap-7", chosen.length === 2 && "lg:grid-cols-2", chosen.length === 3 && "lg:grid-cols-3")}>
          {chosen.map((exam, index) => (
            <article
              key={exam.slug}
              aria-label={exam.shortName}
              className={cn("rounded-2xl border-4 border-ink p-6 shadow-card", tones[index % tones.length])}
            >
              <h2 className="display-type text-6xl leading-[0.9]">{exam.shortName}</h2>
              <dl className="mt-6 flex flex-col gap-4">
                {exam.rows.map((row) => (
                  <div key={row.label} className="border-t-3 border-ink pt-3">
                    <dt className="text-base font-extrabold uppercase tracking-wide">{row.label}</dt>
                    <dd className="mt-1 text-lg font-bold">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-wrap gap-4 text-lg font-extrabold">
                <Link href={`/provas/${exam.slug}`}>Ver a prova</Link>
                {exam.hasStudyPlan && <Link href={`/provas/${exam.slug}/plano`}>Montar plano</Link>}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
