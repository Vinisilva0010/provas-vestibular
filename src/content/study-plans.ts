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

const enem: StudyPlanContent = {
  examSlug: "enem",
  basis:
    "O Enem dá uma nota para cada uma das quatro áreas e outra para a redação, que vale até 1000 pontos sozinha. Ciências da Natureza junta Física, Química e Biologia, por isso recebe um pouco mais de horas.",
  subjects: [
    { name: "Redação", share: 0.2, why: "Vale de 0 a 1000 pontos e é corrigida em cinco competências." },
    { name: "Matemática", share: 0.2, why: "A nota usa a TRI: acertar com regularidade as questões mais fáceis conta muito." },
    { name: "Ciências da Natureza (Física, Química e Biologia)", share: 0.22, why: "São três matérias numa área só, no 2º dia." },
    { name: "Ciências Humanas (História, Geografia, Filosofia e Sociologia)", share: 0.2, why: "Área do 1º dia, com muita interpretação de texto." },
    { name: "Linguagens (Português, literatura e artes)", share: 0.14, why: "Área do 1º dia; a leitura treinada aqui ajuda em todas as outras." },
    { name: "Língua estrangeira (inglês ou espanhol)", share: 0.04, why: "Faz parte de Linguagens, com questões de leitura." },
  ],
  tasks: {
    base: [
      "Revise o conteúdo das quatro áreas, começando pelas que você mais erra.",
      "Escreva 1 redação por semana no modelo dissertativo-argumentativo e corrija pelas cinco competências.",
      "Leia notícias e textos de opinião para ter repertório na redação.",
    ],
    practice: [
      "Resolva provas anteriores do Enem por área, controlando o tempo.",
      "Escreva 2 redações por semana.",
      "Anote os assuntos que você mais erra e volte neles.",
    ],
    final: [
      "Faça simulados no formato real: 1º dia com Linguagens, Humanas e redação; 2º dia com Natureza e Matemática.",
      "Comece os simulados às 13h30, no mesmo horário da prova.",
      "Revise só os erros. Não comece matéria nova.",
    ],
  },
  warnings: [
    "Na edição de 2026, os portões abriram às 12h e fecharam às 13h, no horário de Brasília.",
    "A redação recebe nota zero se fugir do tema, for entregue em branco ou não seguir o texto dissertativo-argumentativo.",
  ],
};

const ita: StudyPlanContent = {
  examSlug: "ita",
  basis:
    "Matemática, Física e Química têm 12 questões objetivas na 1ª fase e 10 discursivas cada na 2ª fase. Português, com redação, e Inglês também eliminam quem fica abaixo do mínimo, então não podem ficar de lado.",
  subjects: [
    { name: "Matemática", share: 0.24, why: "12 questões na 1ª fase e 10 discursivas na 2ª fase." },
    { name: "Física", share: 0.24, why: "12 questões na 1ª fase e 10 discursivas na 2ª fase." },
    { name: "Química", share: 0.22, why: "12 questões na 1ª fase e 10 discursivas na 2ª fase." },
    { name: "Português e redação", share: 0.18, why: "Na 2ª fase, 15 questões e uma redação de 25 a 35 linhas; redação abaixo de 4,0 elimina." },
    { name: "Inglês", share: 0.12, why: "12 questões na 1ª fase; acertar menos de 5 elimina, mesmo sem entrar na média." },
  ],
  tasks: {
    base: [
      "Estude a teoria de Matemática, Física e Química com profundidade, resolvendo exercícios de nível alto.",
      "Treine Inglês com leitura de textos técnicos e científicos.",
      "Escreva 1 redação por semana, entre 25 e 35 linhas.",
    ],
    practice: [
      "Resolva provas anteriores da 1ª fase em até 5 horas.",
      "Treine questões discursivas escrevendo a resolução completa, como na 2ª fase.",
      "Faça 1 prova discursiva de 4 horas por semana, uma matéria de cada vez.",
    ],
    final: [
      "Simule a 2ª fase: quatro dias seguidos, uma matéria por dia, 4 horas cada.",
      "Revise só os erros. Não comece matéria nova.",
      "Confira as datas da 2ª fase e da inspeção de saúde na aba Calendário.",
    ],
  },
  warnings: [
    "Na 1ª fase, acertar menos de 5 das 12 questões de qualquer matéria elimina.",
    "Nota abaixo de 4,0 em qualquer matéria ou na redação elimina.",
  ],
};

const ufpr: StudyPlanContent = {
  examSlug: "ufpr",
  basis:
    "A prova objetiva tem 80 questões divididas por matéria, e as duas questões discursivas valem 40 pontos. As horas seguem o número de questões de cada matéria, com tempo reservado para treinar a escrita.",
  subjects: [
    { name: "Português", share: 0.12, why: "10 questões objetivas." },
    { name: "Literatura Brasileira", share: 0.06, why: "5 questões objetivas." },
    { name: "Questões discursivas", share: 0.15, why: "Duas questões, de até 15 e até 5 linhas, valendo 40 pontos; zero elimina." },
    { name: "Matemática", share: 0.1, why: "8 questões objetivas; recebe um pouco mais de tempo porque exige treino de cálculo." },
    { name: "Biologia", share: 0.08, why: "8 questões objetivas." },
    { name: "Física", share: 0.08, why: "8 questões objetivas." },
    { name: "Química", share: 0.08, why: "8 questões objetivas." },
    { name: "História", share: 0.08, why: "8 questões objetivas." },
    { name: "Geografia", share: 0.08, why: "8 questões objetivas." },
    { name: "Língua estrangeira", share: 0.07, why: "7 questões objetivas." },
    { name: "Filosofia", share: 0.05, why: "5 questões objetivas." },
    { name: "Sociologia", share: 0.05, why: "5 questões objetivas." },
  ],
  tasks: {
    base: [
      "Revise o conteúdo das 11 matérias da prova objetiva, começando pelas que você mais erra.",
      "Veja no edital os pesos das questões do seu curso e dê mais horas às matérias com peso maior.",
      "Escreva 1 resposta discursiva curta por semana, respeitando o limite de linhas.",
    ],
    practice: [
      "Resolva provas anteriores da UFPR.",
      "Treine as duas questões discursivas juntas, com até 15 e até 5 linhas.",
      "Anote os assuntos que você mais erra e volte neles.",
    ],
    final: [
      "Faça simulados de 5h30, com a prova objetiva e a discursiva juntas, começando às 14h.",
      "Revise só os erros. Não comece matéria nova.",
      "Confira o local e o horário dos portões na aba Calendário.",
    ],
  },
  warnings: [
    "Tirar zero na prova objetiva ou na discursiva elimina.",
    "A discursiva só é corrigida para os mais bem colocados de cada curso, até três vezes o número de vagas.",
  ],
};

export const studyPlans: Record<string, StudyPlanContent> = { enem, fuvest, ita, ufpr };

export function getStudyPlan(slug: string): StudyPlanContent | undefined {
  return Object.hasOwn(studyPlans, slug) ? studyPlans[slug] : undefined;
}
