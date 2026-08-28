export const PERIODS = [
  {
    slug: "pre-socraticos",
    name: "Pré-Socráticos",
    years: "séc. VI–V a.C.",
    description:
      "Os primeiros físicos: da arché de Mileto ao ser de Eleia e aos átomos de Abdera.",
  },
  {
    slug: "atenas-classica",
    name: "Atenas Clássica",
    years: "séc. V–IV a.C.",
    description:
      "Sofistas, Sócrates, Platão e Aristóteles: o século de ouro do pensamento.",
  },
  {
    slug: "helenistico",
    name: "Helenístico",
    years: "séc. IV a.C.–II d.C.",
    description:
      "Cínicos, céticos, epicuristas e estoicos: a filosofia como arte de viver.",
  },
  {
    slug: "medieval",
    name: "Medieval",
    years: "séc. III–XIII",
    description:
      "Neoplatonismo, patrística e escolástica: fé e razão em busca de harmonia.",
  },
  {
    slug: "renascimento-reforma",
    name: "Renascimento e Reforma",
    years: "séc. XV–XVI",
    description:
      "Humanismo de Erasmo e ruptura de Lutero: a liberdade em disputa.",
  },
] as const;

export type PeriodSlug = (typeof PERIODS)[number]["slug"];

export function periodBySlug(slug?: string) {
  return PERIODS.find((p) => p.slug === slug);
}

export function periodByName(name: string) {
  return PERIODS.find((p) => p.name === name);
}
