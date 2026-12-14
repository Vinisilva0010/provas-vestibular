export type ExamTone = "sun" | "coral" | "violet" | "paper";

export type FeaturedExam = {
  slug: string;
  name: string;
  /** One plain sentence saying what the exam is. */
  summary: string;
  tone: ExamTone;
};

/** The nine exams that get a dedicated study plan. Each links to /provas/<slug>. */
export const featuredExams: FeaturedExam[] = [
  { slug: "enem", name: "ENEM", summary: "Nota usada no SiSU, no ProUni e no FIES", tone: "sun" },
  { slug: "fuvest", name: "Fuvest", summary: "Vestibular da USP", tone: "coral" },
  { slug: "unicamp", name: "Unicamp", summary: "Vestibular da Unicamp", tone: "violet" },
  { slug: "unesp", name: "Unesp", summary: "Vestibular da Unesp", tone: "paper" },
  {
    slug: "uerj",
    name: "UERJ",
    summary: "Vestibular da Universidade do Estado do Rio de Janeiro",
    tone: "sun",
  },
  { slug: "ita", name: "ITA", summary: "Engenharia na escola da Aeronáutica", tone: "coral" },
  { slug: "ime", name: "IME", summary: "Engenharia na escola do Exército", tone: "violet" },
  { slug: "ufrgs", name: "UFRGS", summary: "Vestibular da federal do Rio Grande do Sul", tone: "paper" },
  { slug: "ufpr", name: "UFPR", summary: "Vestibular da federal do Paraná", tone: "sun" },
];

/** Every exam and program the site covers, used in the scrolling strip. */
export const coveredExamNames: string[] = [
  "ENEM",
  "Fuvest",
  "Unicamp",
  "Unesp",
  "UERJ",
  "ITA",
  "IME",
  "UFRGS",
  "UFPR",
  "SiSU",
  "ProUni",
  "FIES",
  "UFMG",
  "UFRJ",
  "UFSC",
  "UFPE",
  "UFBA",
  "UFG",
  "UFES",
  "UFSCar",
  "AFA",
  "Escola Naval",
  "EsPCEx",
  "Mackenzie",
  "PUC",
  "FGV",
  "Insper",
  "ESPM",
  "Fatec",
];
