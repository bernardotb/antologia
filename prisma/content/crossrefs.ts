import type { CrossRefSeed } from "./types";

// kind: "relacionado" | "contraponto" | "pré-requisito"
export const crossRefs: CrossRefSeed[] = [
  // Escola de Mileto
  { from: 1, to: 2, kind: "relacionado", note: "Mesmo problema da arché: o princípio de tudo" },
  { from: 2, to: 3, kind: "relacionado", note: "Terceira resposta milesiana à origem" },
  { from: 1, to: 3, kind: "relacionado", note: "Alternativas milesianas ao princípio" },
  // Heráclito
  { from: 4, to: 5, kind: "relacionado", note: "O lógos ordena o próprio fluxo" },
  { from: 5, to: 6, kind: "relacionado", note: "O fogo é a medida da mudança" },
  { from: 4, to: 7, kind: "relacionado", note: "A guerra como lógos dos contrários" },
  // A grande disputa do devir
  { from: 5, to: 11, kind: "contraponto", note: "Tudo muda vs. o ser imutável" },
  { from: 5, to: 14, kind: "contraponto", note: "Fluxo universal vs. esfera imóvel do ser" },
  // Pitágoras
  { from: 8, to: 9, kind: "relacionado", note: "Número e transmigração na mesma escola" },
  { from: 9, to: 27, kind: "relacionado", note: "A metempsicose prepara a anamnese platônica" },
  // Eleatas
  { from: 10, to: 11, kind: "pré-requisito", note: "Os caminhos da investigação preparam a tese" },
  { from: 11, to: 12, kind: "relacionado", note: "Do ser ao pensamento" },
  { from: 11, to: 13, kind: "relacionado", note: "Os atributos decorrem da tese fundamental" },
  { from: 13, to: 14, kind: "relacionado", note: "A esfera coroa os caracteres do ser" },
  { from: 15, to: 14, kind: "relacionado", note: "Zenão defende Parmênides com os paradoxos" },
  // Atomistas
  { from: 16, to: 15, kind: "contraponto", note: "O vazio explica o movimento negado por Zenão" },
  { from: 16, to: 1, kind: "relacionado", note: "Resposta atomista ao problema da arché" },
  { from: 16, to: 19, kind: "relacionado", note: "Átomos e redemoinho cósmico" },
  { from: 17, to: 19, kind: "relacionado", note: "A necessidade rege o vórtice" },
  { from: 18, to: 20, kind: "relacionado", note: "Nómos: a convenção também em Protágoras" },
  // Sofistas
  { from: 20, to: 21, kind: "relacionado", note: "Do relativismo ao niilismo retórico" },
  { from: 21, to: 22, kind: "relacionado", note: "Se a verdade escapa, resta a palavra" },
  { from: 20, to: 10, kind: "contraponto", note: "Verdade única de Parmênides vs. medida humana" },
  // Sócrates
  { from: 23, to: 24, kind: "relacionado", note: "Do não-saber ao cuidado de si" },
  { from: 24, to: 25, kind: "relacionado", note: "O exame de si se faz perguntando" },
  { from: 23, to: 26, kind: "relacionado", note: "A sabedoria diante da morte" },
  { from: 25, to: 27, kind: "relacionado", note: "A maiêutica funda a anamnese platônica" },
  // Platão
  { from: 27, to: 28, kind: "relacionado", note: "Recordar é ver além das sombras" },
  { from: 28, to: 33, kind: "relacionado", note: "O sol da caverna é a Ideia do Bem" },
  { from: 29, to: 34, kind: "relacionado", note: "Corpo-prisão e biga da alma" },
  { from: 29, to: 40, kind: "contraponto", note: "Corpo-túmulo vs. corpo animado pela alma" },
  { from: 30, to: 31, kind: "relacionado", note: "Da metade perdida à escada do desejo" },
  { from: 31, to: 32, kind: "relacionado", note: "A escalada do amor como mania divina" },
  { from: 31, to: 55, kind: "relacionado", note: "Eros platônico e coração inquieto" },
  { from: 33, to: 50, kind: "relacionado", note: "Do Bem platônico ao Uno plotiniano" },
  // Aristóteles
  { from: 35, to: 36, kind: "relacionado", note: "Da admiração à ciência primeira" },
  { from: 36, to: 37, kind: "relacionado", note: "Explicar o ser é dar as causas" },
  { from: 37, to: 38, kind: "relacionado", note: "A cadeia de causas pede um primeiro motor" },
  { from: 38, to: 58, kind: "relacionado", note: "O motor imóvel retorna nas vias tomistas" },
  { from: 39, to: 41, kind: "relacionado", note: "A mediania sustenta a felicidade" },
  { from: 41, to: 45, kind: "contraponto", note: "Felicidade em ato vs. prazer como ausência de dor" },
  { from: 42, to: 49, kind: "relacionado", note: "Da pólis grega à cosmópolis estoica" },
  // Helenísticos
  { from: 43, to: 42, kind: "contraponto", note: "Do animal político ao cidadão do mundo sem cidade" },
  { from: 44, to: 23, kind: "contraponto", note: "Saber que não sei vs. suspender todo juízo" },
  { from: 44, to: 10, kind: "relacionado", note: "A dóxa parmenídea e a suspensão cética" },
  { from: 45, to: 46, kind: "relacionado", note: "Pleasure e morte no mesmo remédio" },
  { from: 45, to: 47, kind: "contraponto", note: "O prazer epicurista vs. a impassibilidade estoica" },
  { from: 46, to: 26, kind: "relacionado", note: "Duas terapias do medo de morrer" },
  { from: 47, to: 48, kind: "relacionado", note: "A impassibilidade em exercício diário" },
  { from: 48, to: 20, kind: "relacionado", note: "Destino e fortuna no estoicismo tardio" },
  { from: 49, to: 43, kind: "relacionado", note: "Do cão ao imperador: a mesma cosmópolis" },
  // Neoplatonismo e medieval
  { from: 50, to: 51, kind: "relacionado", note: "Do Uno à sua irradiação" },
  { from: 51, to: 52, kind: "relacionado", note: "Quem desce por emanação pode subir por êxtase" },
  { from: 52, to: 55, kind: "relacionado", note: "Êxtase e inquietação: dois caminhos do desejo" },
  { from: 53, to: 57, kind: "relacionado", note: "Crer para compreender leva à prova ontológica" },
  { from: 54, to: 5, kind: "relacionado", note: "O tempo entre o fluxo e a distensão da alma" },
  { from: 56, to: 57, kind: "contraponto", note: "Via negativa vs. prova ontológica afirmativa" },
  { from: 57, to: 58, kind: "contraponto", note: "Prova a priori vs. vias a posteriori" },
  { from: 53, to: 59, kind: "relacionado", note: "Agostinho desagua na harmonia tomista" },
  // Renascimento e Reforma
  { from: 60, to: 22, kind: "relacionado", note: "A retórica a serviço da sátira humanista" },
  { from: 59, to: 61, kind: "relacionado", note: "A síntesis tomista que Erasmo defende" },
  { from: 61, to: 62, kind: "contraponto", note: "Livre-arbítrio vs. arbítrio cativo" },
  { from: 63, to: 59, kind: "contraponto", note: "Sola fide vs. harmonia entre fé e razão" },
];
