export type PeriodName =
  | "Pré-Socráticos"
  | "Atenas Clássica"
  | "Helenístico"
  | "Medieval"
  | "Renascimento e Reforma";

export interface ThinkerSeed {
  key: string;
  name: string;
  dates: string;
  period: PeriodName;
  bio: string;
}

export interface ItemSeed {
  number: number;
  thinker: string;
  title: string;
  problem: string;
  thesis: string;
  excerpt: string;
  excerptSource: string;
  concepts: string[];
  questions: number[];
}

export interface QuestionSeed {
  id: number;
  text: string;
  area: string;
}

export interface ConceptSeed {
  key: string;
  term: string;
  definition: string;
}

export interface CrossRefSeed {
  from: number;
  to: number;
  kind: "relacionado" | "contraponto" | "pré-requisito";
  note: string;
}

export interface NoteSeed {
  title: string;
  content: string;
  tags: string[];
  itemNumber: number | null;
}
