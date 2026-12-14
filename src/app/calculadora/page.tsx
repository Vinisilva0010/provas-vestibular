import type { Metadata } from "next";
import { openGraph } from "@/lib/seo";
import { FirstPhaseCalculator } from "@/components/calculator/first-phase-calculator";
import { Professor } from "@/components/professor/professor";

export const metadata: Metadata = {
  title: "Calculadora da 1ª fase",
  description:
    "Digite seus acertos e veja se você passa pelas regras de eliminação da Fuvest, do ITA, do IME, da UERJ, da Unesp e da UFRGS.",
  alternates: { canonical: "/calculadora" },
  openGraph: openGraph("/calculadora", "Calculadora da 1ª fase", "Digite seus acertos e veja se você passa pelas regras de eliminação da Fuvest, do ITA, do IME, da UERJ, da Unesp e da UFRGS."),
};

export default function CalculatorPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 pt-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="display-type text-[clamp(3rem,9vw,7rem)] leading-[0.88]">Calculadora da 1ª fase</h1>
          <p className="mt-4 max-w-2xl text-xl">
            Depois de conferir o gabarito, digite quantas questões você acertou. O site aplica as regras de
            eliminação do edital e mostra se você passa por elas. A nota de corte de cada curso só sai na lista
            oficial.
          </p>
        </div>
        <Professor pose="reading" size="lg" className="self-center sm:self-end" />
      </div>
      <div className="mt-10">
        <FirstPhaseCalculator />
      </div>
    </main>
  );
}
