"use client";

import { useId, useState, useSyncExternalStore } from "react";
import type { StudyPlanContent } from "@/content/study-plans";
import { cn } from "@/lib/cn";
import { todayInExamTimeZone } from "@/lib/dates/days-until";
import { formatDate } from "@/lib/format";
import { formatHours, splitWeeks, weeklyHours, weeksUntil, type PlanPhaseKey } from "@/lib/study-plan";

const subscribe = () => () => {};
const phaseInfo: Record<PlanPhaseKey, { title: string; tone: string }> = {
  base: { title: "Base", tone: "bg-sun" },
  practice: { title: "Prática", tone: "bg-coral" },
  final: { title: "Reta final", tone: "bg-violet-soft" },
};
const hourOptions = [5, 10, 15, 20, 25, 30];
const fieldClass = "mt-2 w-full rounded-xl border-3 border-ink bg-paper px-4 py-3 text-lg font-extrabold";

type Props = { plan: StudyPlanContent; examDates: { label: string; startDate: string }[] };

export function PlanBuilder({ plan, examDates }: Props) {
  const today = useSyncExternalStore(subscribe, () => todayInExamTimeZone(), () => null);
  const [weeksInput, setWeeksInput] = useState("");
  const [hours, setHours] = useState(15);
  const ids = { weeks: useId(), hours: useId() };

  const nextExam = today === null ? undefined : examDates.find((date) => date.startDate >= today);
  const autoWeeks = today === null ? null : weeksUntil(examDates.map((date) => date.startDate), today);
  const weeks = weeksInput === "" ? (autoWeeks ?? 24) : Number(weeksInput);
  const phases = splitWeeks(weeks);
  const subjects = weeklyHours(hours, plan.subjects);
  const total = subjects.reduce((sum, subject) => sum + subject.hours, 0);

  return (
    <div>
      <div className="grid gap-5 rounded-2xl border-4 border-ink bg-paper p-5 shadow-card md:grid-cols-2">
        <div>
          <label htmlFor={ids.weeks} className="text-lg font-extrabold">
            Semanas até a prova
          </label>
          <input
            id={ids.weeks}
            type="number"
            min={1}
            max={104}
            inputMode="numeric"
            value={weeksInput === "" ? weeks : weeksInput}
            onChange={(event) => setWeeksInput(event.target.value)}
            className={fieldClass}
          />
          <p className="mt-2 text-base">
            {nextExam
              ? `Contamos até ${nextExam.label}, em ${formatDate(nextExam.startDate)}. Se você vai fazer a próxima edição, mude o número.`
              : "Não há prova marcada nesta edição. Coloque quantas semanas faltam para a próxima."}
          </p>
        </div>
        <div>
          <label htmlFor={ids.hours} className="text-lg font-extrabold">
            Horas de estudo por semana
          </label>
          <select
            id={ids.hours}
            value={hours}
            onChange={(event) => setHours(Number(event.target.value))}
            className={fieldClass}
          >
            {hourOptions.map((option) => (
              <option key={option} value={option}>
                {option} horas
              </option>
            ))}
          </select>
          <p className="mt-2 text-base">Total distribuído: {formatHours(total)} por semana.</p>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {phases.map((phase) => (
          <section key={phase.key} className={cn("rounded-2xl border-4 border-ink p-5 shadow-card", phaseInfo[phase.key].tone)}>
            <h2 className="display-type text-4xl leading-none">{phaseInfo[phase.key].title}</h2>
            <p className="mt-2 text-lg font-extrabold">
              {phase.startWeek === phase.endWeek
                ? `Semana ${phase.startWeek}`
                : `Semanas ${phase.startWeek} a ${phase.endWeek}`}
            </p>
            <h3 className="mt-5 text-lg font-extrabold">O que fazer</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-lg">
              {plan.tasks[phase.key].map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="display-type text-4xl leading-none">Horas por matéria, toda semana</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {subjects.map((subject, index) => (
            <li key={subject.name} className="rounded-2xl border-3 border-ink bg-paper p-4">
              <p className="flex items-baseline justify-between gap-3">
                <span className="text-xl font-extrabold">{subject.name}</span>
                <span className="shrink-0 rounded-lg border-2 border-ink bg-sun px-2 py-0.5 text-lg font-extrabold">
                  {formatHours(subject.hours)}
                </span>
              </p>
              <p className="mt-2 text-base">{plan.subjects[index]?.why}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
