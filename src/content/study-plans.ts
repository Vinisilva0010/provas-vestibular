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

const unicamp: StudyPlanContent = {
  examSlug: "unicamp",
  basis:
    "Na nota final, a 1ª fase vale 15%, a redação 20% e as provas da 2ª fase 65%, com pesos que mudam conforme o curso. Por isso a redação e as matérias da 2ª fase recebem mais horas. Dentro de Natureza ou Humanas, dê mais tempo às provas específicas da sua área.",
  subjects: [
    { name: "Redação", share: 0.18, why: "Vale 20% da nota final; você escolhe 1 entre 2 propostas." },
    { name: "Português e literaturas", share: 0.17, why: "12 questões na 1ª fase e 6 dissertativas no 1º dia da 2ª fase." },
    { name: "Matemática", share: 0.15, why: "12 questões na 1ª fase e de 4 a 6 dissertativas na 2ª fase, conforme a área." },
    { name: "Ciências da Natureza (Biologia, Química e Física)", share: 0.22, why: "21 questões na 1ª fase; são as provas específicas de Biológicas e Exatas na 2ª fase." },
    { name: "Ciências Humanas (História, Geografia, Filosofia e Sociologia)", share: 0.2, why: "20 questões na 1ª fase; são as provas específicas de Humanas e Artes na 2ª fase." },
    { name: "Inglês", share: 0.08, why: "7 questões na 1ª fase e 2 questões interdisciplinares em inglês na 2ª fase." },
  ],
  tasks: {
    base: [
      "Revise o conteúdo da 1ª fase, dando mais tempo a Natureza e Humanas, que somam 41 das 72 questões.",
      "Escreva 1 redação por semana, treinando o gênero pedido em cada proposta.",
      "Veja na Resolução os pesos e as disciplinas prioritárias do seu curso.",
    ],
    practice: [
      "Resolva provas anteriores da 1ª fase em até 5 horas.",
      "Treine questões dissertativas de 2 itens, escrevendo a resposta completa.",
      "Escreva 2 redações por semana.",
    ],
    final: [
      "Simule os dois dias da 2ª fase, com até 5 horas cada.",
      "Revise só os erros. Não comece matéria nova.",
      "Confira as datas e o local na aba Calendário.",
    ],
  },
  warnings: [
    "Para ir à 2ª fase, é preciso nota padronizada de pelo menos 550 pontos na 1ª fase.",
    "Nota zero em qualquer prova da 2ª fase elimina.",
    "Cada curso tem até 2 disciplinas prioritárias com nota mínima; confira as do seu na Resolução.",
  ],
};

const uerj: StudyPlanContent = {
  examSlug: "uerj",
  basis:
    "A nota final soma os pontos do Exame de Qualificação (até 20, pelo conceito) com os do Exame Discursivo, que tem redação e duas provas específicas do curso, de 20 pontos cada. Por isso a redação e as duas específicas recebem quase metade das horas.",
  subjects: [
    { name: "Redação", share: 0.2, why: "Vale 20 pontos no Exame Discursivo e é comum a todos os cursos." },
    { name: "As duas disciplinas específicas do seu curso", share: 0.25, why: "São duas provas de 20 pontos cada no Exame Discursivo." },
    { name: "Linguagens (Português, literatura e língua estrangeira)", share: 0.15, why: "Cai no Exame de Qualificação, junto com as leituras indicadas." },
    { name: "Ciências da Natureza", share: 0.14, why: "Cai no Exame de Qualificação." },
    { name: "Matemática", share: 0.13, why: "Cai no Exame de Qualificação." },
    { name: "Ciências Humanas", share: 0.13, why: "Cai no Exame de Qualificação." },
  ],
  tasks: {
    base: [
      "Leia as obras indicadas: Luanda, Lisboa, Paraíso e O bem-amado.",
      "Revise as quatro áreas do Exame de Qualificação.",
      "Descubra quais são as duas disciplinas específicas do seu curso e comece por elas.",
    ],
    practice: [
      "Resolva provas anteriores do Exame de Qualificação em até 4 horas, começando às 9h.",
      "Treine questões discursivas das duas disciplinas específicas do seu curso.",
      "Escreva 2 redações por semana.",
    ],
    final: [
      "Simule o Exame Discursivo completo: redação e as duas provas específicas no mesmo dia.",
      "Revise só os erros. Não comece matéria nova.",
      "Confira as datas e o local na aba Calendário.",
    ],
  },
  warnings: [
    "No Exame de Qualificação, acertar 40% ou menos (conceito E) reprova e impede de fazer o Discursivo.",
    "Quem faz os dois Exames de Qualificação fica com a maior pontuação.",
    "No Exame de Qualificação, quem chega depois do início da prova, às 9h, não entra.",
  ],
};

const unesp: StudyPlanContent = {
  examSlug: "unesp",
  basis:
    "A 1ª e a 2ª fase valem o mesmo na nota final, e as duas cobram as quatro áreas. Na 2ª fase, a redação vale 28 dos 100 pontos. Natureza e Humanas reúnem mais matérias, por isso recebem mais horas.",
  subjects: [
    { name: "Redação", share: 0.14, why: "Vale 28 dos 100 pontos da 2ª fase; nota zero desclassifica." },
    { name: "Português e literatura", share: 0.14, why: "Cai nas duas fases." },
    { name: "Matemática", share: 0.14, why: "Cai nas duas fases." },
    { name: "Ciências da Natureza (Biologia, Química e Física)", share: 0.22, why: "Três matérias, cobradas nas duas fases." },
    { name: "Ciências Humanas (História, Geografia, Filosofia e Sociologia)", share: 0.22, why: "Quatro matérias, cobradas nas duas fases." },
    { name: "Inglês", share: 0.06, why: "Faz parte de Linguagens, nas duas fases." },
    { name: "Arte e Educação Física", share: 0.08, why: "Fazem parte de Linguagens, nas duas fases." },
  ],
  tasks: {
    base: [
      "Revise as quatro áreas, começando pelas que você mais erra.",
      "Escreva 1 redação dissertativa por semana, cuidando da coerência e da coesão.",
      "Se for fazer o Enem, indique na inscrição: a nota do Enem pode melhorar a sua 1ª fase.",
    ],
    practice: [
      "Resolva provas anteriores da 1ª fase da Unesp, com 90 questões.",
      "Treine questões discursivas das quatro áreas, escrevendo respostas completas.",
      "Escreva 2 redações por semana.",
    ],
    final: [
      "Simule os dois dias da 2ª fase.",
      "Revise só os erros. Não comece matéria nova.",
      "Confira as datas e o local na aba Calendário.",
    ],
  },
  warnings: [
    "Nota abaixo de 20 pontos na 1ª fase desclassifica.",
    "Nota zero na redação ou na prova de conhecimentos específicos da 2ª fase desclassifica.",
    "Faltar a qualquer prova desclassifica.",
  ],
};


const ime: StudyPlanContent = {
  examSlug: "ime",
  basis:
    "A nota final vem só da 2ª fase: Matemática tem peso 3, Física e Química peso 2,5 cada, e Português e Inglês peso 1. A 1ª fase só elimina, mas exige um mínimo de acertos em cada matéria. Por isso Matemática recebe mais horas, seguida de Física e Química.",
  subjects: [
    { name: "Matemática", share: 0.32, why: "Peso 3 na nota final; na 1ª fase, 15 das 40 questões, com mínimo de 6 acertos." },
    { name: "Física", share: 0.26, why: "Peso 2,5 na nota final; na 1ª fase, 15 questões, com mínimo de 6 acertos." },
    { name: "Química", share: 0.24, why: "Peso 2,5 na nota final; na 1ª fase, 10 questões, com mínimo de 4 acertos." },
    { name: "Português e redação", share: 0.12, why: "Peso 1; redação abaixo de 4,0 elimina." },
    { name: "Inglês", share: 0.06, why: "Peso 1, com questões de múltipla escolha no último dia." },
  ],
  tasks: {
    base: [
      "Revise Matemática, Física e Química do ensino médio inteiro, começando pelo que você mais erra.",
      "Resolva questões discursivas escrevendo a resolução completa, como na 2ª fase.",
      "Escreva 1 redação a cada duas semanas para não ficar abaixo de 4,0.",
    ],
    practice: [
      "Resolva provas anteriores da 1ª fase do IME em até 5 horas.",
      "Faça uma prova discursiva anterior por dia, uma matéria de cada vez, como na 2ª fase.",
      "Leia textos em inglês sobre ciência e tecnologia.",
    ],
    final: [
      "Simule os quatro dias da 2ª fase em dias seguidos.",
      "Revise só os erros. Não comece matéria nova.",
      "Confira as datas e o local na aba Calendário.",
    ],
  },
  warnings: [
    "Na 1ª fase, média abaixo de 5,0, menos de 6 acertos em Matemática ou em Física, ou menos de 4 em Química eliminam.",
    "Na 2ª fase, nota abaixo de 4,0 em qualquer matéria elimina, e a redação precisa de pelo menos 4,0.",
    "Depois das provas vêm inspeção de saúde, exame físico e avaliação psicológica: confira no edital os limites de idade e de altura antes de se inscrever.",
  ],
};

const ufrgs: StudyPlanContent = {
  examSlug: "ufrgs",
  basis:
    "São nove provas de 15 questões, e o argumento de concorrência dá pesos diferentes a cada prova conforme o curso. Língua Portuguesa e Redação formam uma prova só, em que a redação vale metade. Por isso Português e redação recebem mais horas; depois, dê mais tempo às provas de peso maior no seu curso.",
  subjects: [
    { name: "Redação", share: 0.13, why: "Vale metade da prova de Língua Portuguesa e Redação; menos de 4,5 de 15 elimina." },
    { name: "Língua Portuguesa", share: 0.11, why: "15 questões, que valem a outra metade da prova com a redação." },
    { name: "Literatura (obras de leitura obrigatória)", share: 0.1, why: "15 questões sobre as obras definidas pela UFRGS." },
    { name: "Matemática", share: 0.12, why: "15 questões no 1º dia." },
    { name: "Física", share: 0.09, why: "15 questões no 1º dia." },
    { name: "Química", share: 0.09, why: "15 questões no 1º dia." },
    { name: "Biologia", share: 0.09, why: "15 questões no 1º dia." },
    { name: "História", share: 0.09, why: "15 questões no 1º dia." },
    { name: "Geografia", share: 0.09, why: "15 questões no 2º dia." },
    { name: "Língua estrangeira", share: 0.09, why: "15 questões no 2º dia, na língua escolhida na inscrição." },
  ],
  tasks: {
    base: [
      "Leia as obras de leitura obrigatória da UFRGS, uma de cada vez, anotando temas e personagens.",
      "Veja no edital os pesos das provas no seu curso e comece pelas de peso maior.",
      "Escreva 1 redação por semana.",
    ],
    practice: [
      "Resolva provas anteriores da UFRGS, um dia de prova por vez, em até 5h30.",
      "Escreva 2 redações por semana.",
      "Anote os assuntos que você mais erra e volte neles.",
    ],
    final: [
      "Simule os dois dias seguidos, começando às 14h30.",
      "Revise só os erros e as obras obrigatórias. Não comece matéria nova.",
      "Confira o local e o horário dos portões na aba Calendário.",
    ],
  },
  warnings: [
    "Não acertar nenhuma questão em alguma das nove provas elimina, e é preciso acertar pelo menos 41 das 135.",
    "Redação abaixo de 4,5 de 15 elimina.",
    "Os portões fecham às 14h15 nos dois dias.",
  ],
};

export const studyPlans: Record<string, StudyPlanContent> = {
  enem,
  fuvest,
  ita,
  ime,
  ufpr,
  ufrgs,
  unicamp,
  uerj,
  unesp,
};

export function getStudyPlan(slug: string): StudyPlanContent | undefined {
  return Object.hasOwn(studyPlans, slug) ? studyPlans[slug] : undefined;
}
