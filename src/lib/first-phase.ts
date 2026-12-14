/**
 * First-phase checks: from the number of correct answers, tells whether the
 * candidate is out by the rules of the official notice. Only exams whose rules
 * depend on correct answers alone are here; rules that need the scores of every
 * candidate (standardised scores, cut-off per course) are only explained.
 *
 * Each rule repeats what data/structures/<exam>-2027.json says. If a notice
 * changes, change both.
 */

export type ScoreInput = { key: string; label: string; max: number };

export type CheckResult = {
  /** True when no rule of this check eliminates the candidate. */
  passes: boolean;
  /** Plain sentences, in order, explaining the result. */
  lines: string[];
};

export type FirstPhaseRule = {
  examSlug: string;
  name: string;
  /** What this check covers, in one sentence. */
  scope: string;
  inputs: ScoreInput[];
  evaluate: (scores: Record<string, number>) => CheckResult;
  /** What the check cannot tell. */
  limits: string[];
};

const decimal = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 2 });

/** Whole number between 0 and max; anything else becomes 0 or max. */
export function clampScore(value: number, max: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(max, Math.max(0, Math.floor(value)));
}

function read(scores: Record<string, number>, inputs: ScoreInput[]): Record<string, number> {
  return Object.fromEntries(inputs.map((input) => [input.key, clampScore(scores[input.key] ?? 0, input.max)]));
}

function total(values: Record<string, number>): number {
  return Object.values(values).reduce((sum, value) => sum + value, 0);
}

const fuvestInputs: ScoreInput[] = [{ key: "total", label: "Acertos na 1ª fase", max: 80 }];

const itaInputs: ScoreInput[] = [
  { key: "math", label: "Matemática", max: 12 },
  { key: "physics", label: "Física", max: 12 },
  { key: "chemistry", label: "Química", max: 12 },
  { key: "english", label: "Inglês", max: 12 },
];

const imeInputs: ScoreInput[] = [
  { key: "math", label: "Matemática", max: 15 },
  { key: "physics", label: "Física", max: 15 },
  { key: "chemistry", label: "Química", max: 10 },
];

const uerjInputs: ScoreInput[] = [{ key: "total", label: "Acertos no Exame de Qualificação", max: 60 }];

const unespInputs: ScoreInput[] = [{ key: "total", label: "Acertos na 1ª fase", max: 90 }];

const ufrgsInputs: ScoreInput[] = [
  { key: "math", label: "Matemática", max: 15 },
  { key: "physics", label: "Física", max: 15 },
  { key: "chemistry", label: "Química", max: 15 },
  { key: "biology", label: "Biologia", max: 15 },
  { key: "history", label: "História", max: 15 },
  { key: "portuguese", label: "Língua Portuguesa", max: 15 },
  { key: "foreign", label: "Língua Estrangeira", max: 15 },
  { key: "literature", label: "Literatura", max: 15 },
  { key: "geography", label: "Geografia", max: 15 },
];

/** UERJ concept for a number of correct answers out of 60. */
export function uerjConcept(correct: number): { concept: "A" | "B" | "C" | "D" | "E"; points: number } {
  const percent = (clampScore(correct, 60) / 60) * 100;
  if (percent > 70) return { concept: "A", points: 20 };
  if (percent > 60) return { concept: "B", points: 15 };
  if (percent > 50) return { concept: "C", points: 10 };
  if (percent > 40) return { concept: "D", points: 5 };
  return { concept: "E", points: 0 };
}

export const firstPhaseRules: FirstPhaseRule[] = [
  {
    examSlug: "fuvest",
    name: "Fuvest",
    scope: "1ª fase: 80 questões.",
    inputs: fuvestInputs,
    evaluate(scores) {
      const { total: correct } = read(scores, fuvestInputs) as { total: number };
      if (correct < 24) {
        return {
          passes: false,
          lines: [`${correct} acertos: abaixo de 24 (30% da prova), o mínimo para não ser eliminado.`],
        };
      }
      return {
        passes: true,
        lines: [
          `${correct} acertos: acima do mínimo de 24.`,
          "A convocação para a 2ª fase depende da sua carreira: vão até 4 candidatos por vaga, pela ordem de acertos.",
        ],
      };
    },
    limits: ["Não sabemos quantos acertos bastam para a sua carreira; isso só sai na lista de convocados."],
  },
  {
    examSlug: "ita",
    name: "ITA",
    scope: "1ª fase: 12 questões de cada matéria.",
    inputs: itaInputs,
    evaluate(scores) {
      const values = read(scores, itaInputs);
      const lines: string[] = [];
      let passes = true;
      for (const input of itaInputs) {
        if ((values[input.key] ?? 0) < 5) {
          passes = false;
          lines.push(`${input.label}: ${values[input.key]} acertos, abaixo do mínimo de 5.`);
        }
      }
      const average = (((values.math ?? 0) + (values.physics ?? 0) + (values.chemistry ?? 0)) / 36) * 10;
      if (average < 5) {
        passes = false;
        lines.push(`Média de Matemática, Física e Química: ${decimal.format(average)}, abaixo do mínimo de 5,0.`);
      } else {
        lines.push(`Média de Matemática, Física e Química: ${decimal.format(average)} (mínimo 5,0).`);
      }
      if (passes) lines.unshift("Você não seria eliminado na 1ª fase.");
      return { passes, lines };
    },
    limits: ["A ida para a 2ª fase também depende da classificação entre os candidatos."],
  },
  {
    examSlug: "ime",
    name: "IME",
    scope: "1ª fase: 15 questões de Matemática, 15 de Física e 10 de Química.",
    inputs: imeInputs,
    evaluate(scores) {
      const values = read(scores, imeInputs);
      const minimums: Record<string, number> = { math: 6, physics: 6, chemistry: 4 };
      const lines: string[] = [];
      let passes = true;
      for (const input of imeInputs) {
        const minimum = minimums[input.key] ?? 0;
        if ((values[input.key] ?? 0) < minimum) {
          passes = false;
          lines.push(`${input.label}: ${values[input.key]} acertos, abaixo do mínimo de ${minimum}.`);
        }
      }
      const correct = total(values);
      const average = (correct / 40) * 10;
      if (correct < 20) {
        passes = false;
        lines.push(`${correct} acertos no total: média ${decimal.format(average)}, abaixo do mínimo de 5,0.`);
      } else {
        lines.push(`${correct} acertos no total: média ${decimal.format(average)} (mínimo 5,0).`);
      }
      if (passes) lines.unshift("Você não seria eliminado na 1ª fase.");
      return { passes, lines };
    },
    limits: ["A ida para a 2ª fase também depende da classificação entre os candidatos."],
  },
  {
    examSlug: "uerj",
    name: "UERJ",
    scope: "Exame de Qualificação: 60 questões.",
    inputs: uerjInputs,
    evaluate(scores) {
      const { total: correct } = read(scores, uerjInputs) as { total: number };
      const { concept, points } = uerjConcept(correct);
      if (concept === "E") {
        return {
          passes: false,
          lines: [`${correct} acertos: conceito E (40% ou menos). Reprovado neste exame, sem pontos.`],
        };
      }
      return {
        passes: true,
        lines: [
          `${correct} acertos: conceito ${concept}, que vale ${points} pontos na nota final.`,
          "Quem faz os dois Exames de Qualificação fica com a maior pontuação.",
        ],
      };
    },
    limits: ["Questões anuladas depois dos recursos contam como acerto para todos."],
  },
  {
    examSlug: "unesp",
    name: "Unesp",
    scope: "1ª fase: 90 questões de igual valor, nota de 0 a 100.",
    inputs: unespInputs,
    evaluate(scores) {
      const { total: correct } = read(scores, unespInputs) as { total: number };
      const grade = (correct / 90) * 100;
      if (grade < 20) {
        return {
          passes: false,
          lines: [`${correct} acertos: nota ${decimal.format(grade)}, abaixo de 20 pontos, o que desclassifica.`],
        };
      }
      return {
        passes: true,
        lines: [
          `${correct} acertos: nota ${decimal.format(grade)} de 100.`,
          "Vão para a 2ª fase até 7 vezes o número de vagas de cada curso e sistema de inscrição, pela ordem das notas.",
        ],
      };
    },
    limits: ["Se a sua nota objetiva do Enem 2026 for maior, ela pode substituir a da 1ª fase."],
  },
  {
    examSlug: "ufrgs",
    name: "UFRGS",
    scope: "Nove provas de 15 questões.",
    inputs: ufrgsInputs,
    evaluate(scores) {
      const values = read(scores, ufrgsInputs);
      const lines: string[] = [];
      let passes = true;
      const zeros = ufrgsInputs.filter((input) => (values[input.key] ?? 0) === 0).map((input) => input.label);
      if (zeros.length > 0) {
        passes = false;
        lines.push(`Nenhum acerto em: ${zeros.join(", ")}. É preciso acertar ao menos 1 em cada prova.`);
      }
      const correct = total(values);
      if (correct < 41) {
        passes = false;
        lines.push(`${correct} acertos no total, abaixo do mínimo de 41 (30% de 135).`);
      } else {
        lines.push(`${correct} acertos no total (mínimo 41).`);
      }
      if (passes) lines.unshift("Pelos acertos, você não seria eliminado.");
      return { passes, lines };
    },
    limits: [
      "O escore padronizado de cada prova depende de todos os candidatos e também pode eliminar.",
      "A redação precisa de pelo menos 4,5 de 15.",
    ],
  },
];

export function getFirstPhaseRule(slug: string): FirstPhaseRule | undefined {
  return firstPhaseRules.find((rule) => rule.examSlug === slug);
}
