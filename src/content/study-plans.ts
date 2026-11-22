/**
 * Study plans: our own analysis, built from each exam's official structure.
 * Kept in the code (not in the database) because it is editorial text that
 * rarely changes and is not official data.
 */

export type StudyPlanContent = {
  examSlug: string;
  /** Why the hours are split this way, in one or two sentences. */
  basis: string;
  /** Shares must add up to 1. */
  subjects: { name: string; share: number; why: string }[];
  tasks: { base: string[]; practice: string[]; final: string[] };
  /** Rules of the exam the student must not forget. */
  warnings: string[];
};

const fuvest: StudyPlanContent = {
  examSlug: "fuvest",
  basis:
    "A 1ª fase cobra 12 matérias em 80 questões. Na 2ª fase, Português e redação valem 100 dos 200 pontos, e o resto vem das disciplinas específicas da sua carreira. Por isso Português e redação recebem mais horas.",
  subjects: [
    { name: "Português e literatura", share: 0.2, why: "Cai na 1ª fase e vale 50 pontos no 1º dia da 2ª fase, com as obras de leitura obrigatória." },
    { name: "Redação", share: 0.15, why: "Vale 50 pontos na 2ª fase, e nota zero elimina." },
    { name: "Matemática", share: 0.15, why: "Cai na 1ª fase e é disciplina específica de muitas carreiras na 2ª fase." },
    { name: "Física", share: 0.08, why: "Cai na 1ª fase; dê mais horas se for específica da sua carreira." },
    { name: "Química", share: 0.08, why: "Cai na 1ª fase; dê mais horas se for específica da sua carreira." },
    { name: "Biologia", share: 0.08, why: "Cai na 1ª fase; dê mais horas se for específica da sua carreira." },
    { name: "História", share: 0.07, why: "Cai na 1ª fase; dê mais horas se for específica da sua carreira." },
    { name: "Geografia", share: 0.07, why: "Cai na 1ª fase; dê mais horas se for específica da sua carreira." },
    { name: "Inglês", share: 0.04, why: "Cai na 1ª fase, com questões de leitura." },
    { name: "Filosofia, Sociologia, Arte e Educação Física", share: 0.08, why: "Caem na 1ª fase, algumas em questões interdisciplinares." },
  ],
  tasks: {
    base: [
      "Leia as obras de leitura obrigatória, uma de cada vez, anotando personagens, temas e trechos marcantes.",
      "Revise o conteúdo das matérias da 1ª fase, começando pelas que você mais erra.",
      "Escreva 1 redação por semana e reescreva a partir dos erros apontados.",
    ],
    practice: [
      "Resolva provas anteriores da 1ª fase, de uma vez só, em até 5 horas.",
      "Treine questões discursivas das disciplinas específicas da sua carreira.",
      "Escreva 2 redações por semana.",
    ],
    final: [
      "Faça simulados completos no mesmo horário da prova.",
      "Revise só os erros dos simulados e as obras obrigatórias. Não comece matéria nova.",
      "Confira o local de prova e os horários na aba Calendário da prova.",
    ],
  },
  warnings: [
    "Na 1ª fase, quem acerta menos de 24 das 80 questões é eliminado.",
    "Na 2ª fase, nota zero na redação ou em qualquer um dos dias elimina.",
  ],
};

export const studyPlans: Record<string, StudyPlanContent> = { fuvest };

export function getStudyPlan(slug: string): StudyPlanContent | undefined {
  return Object.hasOwn(studyPlans, slug) ? studyPlans[slug] : undefined;
}
