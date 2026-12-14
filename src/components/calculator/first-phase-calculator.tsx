"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { clampScore, firstPhaseRules } from "@/lib/first-phase";

const fieldClass = "w-full rounded-xl border-3 border-ink bg-paper px-4 py-3 text-2xl font-extrabold";

export function FirstPhaseCalculator() {
  const [slug, setSlug] = useState(firstPhaseRules[0]?.examSlug ?? "");
  const [scores, setScores] = useState<Record<string, Record<string, string>>>({});
  const baseId = useId();

  const rule = firstPhaseRules.find((item) => item.examSlug === slug);
  if (!rule) return null;

  const typed = scores[slug] ?? {};
  const filled = rule.inputs.every((input) => (typed[input.key] ?? "") !== "");
  const numbers = Object.fromEntries(rule.inputs.map((input) => [input.key, Number(typed[input.key] ?? 0)]));
  const result = filled ? rule.evaluate(numbers) : null;

  function update(key: string, max: number, value: string) {
    const clean = value === "" ? "" : String(clampScore(Number(value), max));
    setScores((current) => ({ ...current, [slug]: { ...(current[slug] ?? {}), [key]: clean } }));
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <div className="rounded-2xl border-4 border-ink bg-paper p-5 shadow-card">
        <fieldset>
          <legend className="text-xl font-extrabold">Prova</legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {firstPhaseRules.map((item) => (
              <button
                key={item.examSlug}
                type="button"
                aria-pressed={item.examSlug === slug}
                onClick={() => setSlug(item.examSlug)}
                className={cn(
                  "min-h-12 rounded-full border-3 border-ink px-5 text-lg font-extrabold",
                  item.examSlug === slug ? "bg-sun" : "bg-paper",
                )}
              >
                {item.name}
              </button>
            ))}
          </div>
        </fieldset>

        <p className="mt-6 text-lg font-bold">{rule.scope} Digite quantas questões você acertou.</p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {rule.inputs.map((input) => {
            const id = `${baseId}-${slug}-${input.key}`;
            return (
              <div key={input.key}>
                <label htmlFor={id} className="text-lg font-extrabold">
                  {input.label} <span className="font-bold">(de 0 a {input.max})</span>
                </label>
                <input
                  id={id}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={input.max}
                  step={1}
                  value={typed[input.key] ?? ""}
                  onChange={(event) => update(input.key, input.max, event.target.value)}
                  className={cn(fieldClass, "mt-2")}
                />
              </div>
            );
          })}
        </div>
      </div>

      <section aria-live="polite" aria-label="Resultado" className="flex flex-col gap-5">
        {result === null ? (
          <div className="rounded-2xl border-4 border-dashed border-ink bg-paper p-6 text-xl font-extrabold">
            Preencha todos os campos para ver o resultado.
          </div>
        ) : (
          <div
            className={cn(
              "rounded-2xl border-4 border-ink p-6 shadow-card",
              result.passes ? "bg-sun-soft" : "bg-coral-soft",
            )}
          >
            <p className="display-type text-5xl leading-[0.95]">
              {result.passes ? "Passa pelas regras" : "Eliminado pelas regras"}
            </p>
            <ul className="mt-5 flex list-disc flex-col gap-2 pl-6 text-lg font-bold">
              {result.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        )}
        <div className="rounded-2xl border-3 border-ink bg-paper p-5">
          <p className="text-lg font-extrabold">O que esta conta não sabe</p>
          <ul className="mt-3 flex list-disc flex-col gap-2 pl-6 text-lg font-bold">
            {rule.limits.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
          <p className="mt-4 text-lg font-bold">
            As regras vêm do edital. Veja todas em{" "}
            <Link href={`/provas/${rule.examSlug}`} className="font-extrabold">
              {rule.name}
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
