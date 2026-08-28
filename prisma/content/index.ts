import type { ItemSeed, NoteSeed } from "./types";
import { itemsPreSocraticos } from "./items-presocraticos";
import { itemsAtenas } from "./items-atenas";
import { itemsHelenismoDiante } from "./items-helenismo-diante";

export * from "./types";
export { questions } from "./questions";
export { concepts } from "./concepts";
export { thinkers } from "./thinkers";
export { crossRefs } from "./crossrefs";

export const items: ItemSeed[] = [
  ...itemsPreSocraticos,
  ...itemsAtenas,
  ...itemsHelenismoDiante,
];

// Dados de demonstração do leitor (conta leitor@demo.com)
export const demoUser = {
  name: "Leitora Demo",
  email: "leitor@demo.com",
  password: "demo1234",
};

export const demoReadItems: number[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 28,
];

export const demoBookmarks: { itemNumber: number; type: "favorito" | "refletir" }[] = [
  { itemNumber: 5, type: "favorito" },
  { itemNumber: 14, type: "favorito" },
  { itemNumber: 28, type: "favorito" },
  { itemNumber: 45, type: "favorito" },
  { itemNumber: 30, type: "refletir" },
  { itemNumber: 55, type: "refletir" },
  { itemNumber: 61, type: "refletir" },
];

export const demoNotes: NoteSeed[] = [
  {
    title: "Heráclito × Parmênides: a primeira grande disputa",
    content:
      "Se tudo flui, como dizer que 'algo é'? Parmênides resolve cortando a mudança; Heráclito, cortando a permanência. Platão tentará a síntese: o mundo sensível muda, o mundo das ideias permanece (ver Item 28). Pergunta para o grupo: a física moderna é heraclitiana ou parmenídea?",
    tags: ["síntese", "pré-socráticos"],
    itemNumber: 5,
  },
  {
    title: "A caverna hoje",
    content:
      "Os feeds algorítmicos são a nossa caverna: sombras personalizadas que tomamos por mundo. O prisioneiro libertado é quem pergunta 'por que vejo o que vejo?'. Só que, hoje, quem volta é bloqueado, não apedrejado.",
    tags: ["atualidade", "platão"],
    itemNumber: 28,
  },
  {
    title: "Tetraphármaco no consultório",
    content:
      "O 'quádruplo remédio' de Epicuro lê-se quase como protocolo de terapia cognitiva: (1) ansiedade sobre os deuses → não há castigo; (2) medo da morte → 'quando somos, ela não é'; (3) bens fáceis de obter; (4) males suportáveis. Comparar com a apátheia de Sêneca no Modo Confronto.",
    tags: ["ética", "epicuro", "psicologia"],
    itemNumber: 45,
  },
  {
    title: "Por que a esfera?",
    content:
      "Parmênides compara o ser a 'uma esfera bem redonda': figura sem começo nem fim, homogênea em todo ponto. A imagem reaparece no Uno de Plotino (Item 50) e no mito dos andróginos esféricos (Item 30). A esfera é a forma da totalidade.",
    tags: ["metafísica", "imagens"],
    itemNumber: 14,
  },
  {
    title: "Corpo: prisão ou organismo?",
    content:
      "Platão: o corpo é prisão (Item 29). Aristóteles: a alma é a forma do corpo (Item 40) — não há fantasma na máquina, mas vida organizada. A fenomenologia contemporânea claramente puxa para o lado aristotélico. E a medicina paliativa?",
    tags: ["antropologia", "platão", "aristóteles"],
    itemNumber: 40,
  },
  {
    title: "Método de leitura: mini-Zettelkasten",
    content:
      "Regra pessoal: uma nota = uma ideia; sempre citar o número do item (ex.: Item 12) para poder linkar; revisitar as notas 'Para refletir' toda semana e transformar em nota definitiva ou descartar. Tag sugerida para dúvidas em aberto: #aberto.",
    tags: ["método", "zettelkasten"],
    itemNumber: null,
  },
];
