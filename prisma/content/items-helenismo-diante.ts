import type { ItemSeed } from "./types";

// Itens 43–63 · Helenismo (cínicos, céticos, epicuristas, estoicos),
// Neoplatonismo & Escolástica, Renascimento e Reforma.
export const itemsHelenismoDiante: ItemSeed[] = [
  {
    number: 43,
    thinker: "diogenes",
    title: "Como um cão: a virtude do despojamento",
    problem:
      "Se a virtude basta para a felicidade, para que servem riquezas, fama e boas maneiras? O que significa, na prática, viver conforme a natureza?",
    thesis:
      "Diógenes, o Cão (kynikós), mora num barril, come na praça e zomba das convenções: a autarquia é o bem supremo. Liberdade é não depender de nada — nem sequer do desejo de ser respeitado.",
    excerpt:
      "Acendendo uma lanterna em plena luz do dia, dizia: 'Estou procurando um homem.' — Perguntado de onde era, respondeu: 'Sou cidadão do mundo'.",
    excerptSource: "Diógenes Laércio, Vidas e doutrinas, VI, 41 e VI, 63",
    concepts: ["autarquia", "physis"],
    questions: [16, 21],
  },
  {
    number: 44,
    thinker: "pirro",
    title: "Suspender o juízo: epoché e ataraxia",
    problem:
      "Para cada argumento há outro igualmente forte no sentido oposto. Sem critério da verdade, como viver sem ser arrastado de opinião em opinião?",
    thesis:
      "Diante das oposições de igual força, suspendemos o juízo (epoché) sobre como as coisas são em si. Então, sem crenças a perturbar, sobrevém a imperturbabilidade (ataraxia) — que segue a suspensão como a sombra segue o corpo.",
    excerpt:
      "Sobre cada coisa, nada determinamos quanto a como ela é por natureza: suspensos permanecemos. — E à suspensão do juízo segue-se, como a sombra ao corpo, a imperturbabilidade.",
    excerptSource: "Sexto Empírico, Esboços pirrônicos, I, 25–29 (paráfrase)",
    concepts: ["epoche", "ataraxia", "doxa"],
    questions: [5, 18],
  },
  {
    number: 45,
    thinker: "epicuro",
    title: "O prazer é princípio e fim da vida feliz",
    problem:
      "Todos buscam o prazer e fogem da dor — mas todo prazer é escolhível? Como distinguir os desejos naturais dos vazios, e o prazer verdadeiro do que só parece?",
    thesis:
      "O prazer é o início e o fim da vida feliz — mas não qualquer prazer: o limite do prazer é a ausência de dor no corpo (aponía) e de perturbação na alma (ataraxia). Os prazeres extravagantes geram dependência; os naturais e necessários bastam.",
    excerpt:
      "Reconhecemos o prazer como o primeiro bem e connatural a nós; é dele que partimos para escolher e rejeitar toda coisa. Nem todo prazer, porém, deve ser escolhido.",
    excerptSource: "Epicuro, Carta a Meneceu, 129",
    concepts: ["ataraxia", "tetrapharmakon", "eudaimonia"],
    questions: [19, 18],
  },
  {
    number: 46,
    thinker: "epicuro",
    title: "A morte nada é para nós",
    problem:
      "O maior medo dos homens — e o que mais amarga a vida — é a morte. Ela é, de fato, um mal a temer? Onde estamos quando ela chega?",
    thesis:
      "A morte nada é para nós: quando nós somos, a morte não é; e quando a morte é, nós já não somos. O bem e o mal só existem na sensação — logo, temer a morte é tolice que envenena o presente.",
    excerpt:
      "O que é o mais terrível de todos os males, a morte, nada é para nós: pois quando nós somos, a morte não é; e quando a morte é, nós não somos mais.",
    excerptSource: "Epicuro, Carta a Meneceu, 125",
    concepts: ["tetrapharmakon", "ataraxia"],
    questions: [22, 19],
  },
  {
    number: 47,
    thinker: "seneca",
    title: "A impassibilidade do sábio",
    problem:
      "Ira, medo, esperança e avidez parecem inevitáveis. O sábio deve moderar as paixões — ou extingui-las? Como se tornar invulnerável à fortuna?",
    thesis:
      "O ideal estoico é a apátheia: não insensibilidade, mas alma que se mantém no mesmo nível, julga antes de agir e não se deixa arrastar. O sábio nada perde ao perder bens externos: sua felicidade repousa só na virtude.",
    excerpt:
      "A impassibilidade dos estoicos é esta: um espírito que não se agita nem se abate — um estado de alma sempre igual a si mesma. O sumo bem é a igualdade da alma em todos os acontecimentos.",
    excerptSource: "Sêneca, Cartas a Lucílio, 66, 6 (adaptação)",
    concepts: ["apatheia", "ataraxia", "askesis"],
    questions: [19, 18, 16],
  },
  {
    number: 48,
    thinker: "marco-aurelio",
    title: "O obstáculo torna-se o caminho",
    problem:
      "Impedimentos, dores e homens difíceis cercam o imperador-filósofo todos os dias. Como agir quando tudo parece atrapalhar?",
    thesis:
      "O que impede a ação avança a ação; o que está no caminho torna-se o caminho. A mente transforma cada obstáculo em matéria de virtude — pois o mal está no juízo, nunca no acontecimento.",
    excerpt:
      "O impedimento à ação avança a ação. O que está no caminho torna-se o caminho.",
    excerptSource: "Marco Aurélio, Meditações, V, 20",
    concepts: ["askesis", "apatheia"],
    questions: [20, 18],
  },
  {
    number: 49,
    thinker: "marco-aurelio",
    title: "Cidadão do cosmos",
    problem:
      "Sou de Roma, do meu posto, da minha família — ou de algo maior? Qual é, afinal, a pátria do homem racional?",
    thesis:
      "O homem racional é cidadão do cosmos: como parte do todo, deve querer o que a natureza universal quer. Amar os semelhantes e aceitar a ordem é o dever de quem pertence à cidade suprema.",
    excerpt:
      "Minha natureza é racional e política: minha cidade, enquanto sou Antonino, é Roma; enquanto sou homem, o mundo.",
    excerptSource: "Marco Aurélio, Meditações, VI, 44",
    concepts: ["kosmos", "askesis"],
    questions: [29, 17],
  },
  {
    number: 50,
    thinker: "plotino",
    title: "O Uno está além do ser",
    problem:
      "Se tudo o que é múltiplo remonta a uma causa, qual é a primeira de todas — e como pode ela ser dita, se toda definição a limita?",
    thesis:
      "Acima do ser e do pensamento está o Uno: simples, indivisível, inefável. Dele procede tudo o que é; mas dele nada se afirma senão por negações — ele é mais que ser, mais que pensamento.",
    excerpt:
      "O Uno é todas as coisas e nenhuma delas: é o princípio de todas, não a soma delas.",
    excerptSource: "Plotino, Enéadas, V, 2, 1",
    concepts: ["uno", "ser"],
    questions: [2, 26],
  },
  {
    number: 51,
    thinker: "plotino",
    title: "Tudo procede do Uno por emanatio",
    problem:
      "Se o Uno é perfeito e imutável, como dele sai a multiplicidade do mundo? Emanar não o dividiria e diminuiria?",
    thesis:
      "Do Uno emana (emanatio) o Intelecto, do Intelecto a Alma, e da Alma a natureza — como do sol procede a luz sem que o sol perca nada. Cada nível produz o inferior contemplando o superior: a multiplicidade é graduação decadente da unidade.",
    excerpt:
      "Todas as coisas, ao atingirem a sua perfeição, geram; e o que é perfeito gera sempre. — As realidades primeiras produzem as segundas por comunicação de sua própria plenitude.",
    excerptSource: "Plotino, Enéadas, V, 1, 6 e V, 4, 1",
    concepts: ["emanatio", "uno", "kosmos"],
    questions: [2, 11],
  },
  {
    number: 52,
    thinker: "plotino",
    title: "O êxtase: a volta da alma ao Uno",
    problem:
      "Se a alma caiu no corpo e se dispersou na multiplicidade, pode retornar à sua origem? Que experiência é esse retorno?",
    thesis:
      "A alma retorna ao Uno pela purificação e pelo amor: no êxtase, deixa de ser 'ela mesma' e toca, sem palavra nem pensamento, a fonte de tudo. Raro e breve, o êxtase é o fim da vida filosófica.",
    excerpt:
      "Muitas vezes eu despertei para mim mesmo, saindo do corpo: fora de tudo o demais, dentro de mim; e vi uma beleza extraordinária. Então tive certeza de que pertencia, de fato, ao mundo superior.",
    excerptSource: "Plotino, Enéadas, IV, 8, 1",
    concepts: ["uno", "psyche"],
    questions: [12, 26],
  },
  {
    number: 53,
    thinker: "agostinho",
    title: "Crer para compreender",
    problem:
      "A razão deve preceder a fé, ou a fé abre caminho à razão? Como filosofar depois do encontro entre a inteligência grega e o Deus bíblico?",
    thesis:
      "Compreende para crer; crê para compreender: fé e razão não são rivais — a fé orienta o caminho, a razão o ilumina. Crer é pensar com assentimento; entender é a recompensa da fé.",
    excerpt: "Entende para que possas crer; crê para que possas entender.",
    excerptSource: "Agostinho, Sermão 43, 7",
    concepts: ["credo-ut-intelligam", "logos"],
    questions: [27, 6],
  },
  {
    number: 54,
    thinker: "agostinho",
    title: "O que é, pois, o tempo?",
    problem:
      "O tempo parece óbvio e universal — mas o que é ele, se o passado já não é, o futuro ainda não é e o presente foge ao ser medido?",
    thesis:
      "O tempo não é movimento dos corpos, mas distensão da alma (distentio animi): o presente das coisas passadas é a memória; o das presentes, a atenção; o das futuras, a expectativa. O mundo não foi feito no tempo — com o tempo.",
    excerpt:
      "Que é, pois, o tempo? Se ninguém me pergunta, eu sei; se o quero explicar a quem me pergunta, já não sei.",
    excerptSource: "Agostinho, Confissões, XI, 14",
    concepts: ["distentio-animi", "psyche"],
    questions: [30],
  },
  {
    number: 55,
    thinker: "agostinho",
    title: "Coração inquieto: o peso do amor",
    problem:
      "Por que nenhum bem terreno sacia o desejo humano? O que, no fundo, nos move — e para onde?",
    thesis:
      "Fizeste-nos para ti, e nosso coração está inquieto enquanto não repousa em ti. O amor é o peso da alma (pondus meum): como a gravidade arrasta o corpo, o amor arrasta a alma para onde tende — amar bem é a própria ordem da vida.",
    excerpt:
      "Tu o incitas para que se deleite em louvar-te, porque nos fizeste para ti — e o nosso coração está inquieto enquanto não repousa em ti.",
    excerptSource: "Agostinho, Confissões, I, 1",
    concepts: ["eros", "psyche"],
    questions: [14, 18],
  },
  {
    number: 56,
    thinker: "pseudo-dionisio",
    title: "Falar de Deus pelo não",
    problem:
      "Toda afirmação sobre Deus o limita — mas o silêncio absoluto também não o revela. Como a linguagem finita pode dizer o infinito?",
    thesis:
      "Pela via afirmativa, dizemos que Deus é bom, ser, luz; pela via negativa, removemos tudo o que o limita — ele está além de todo ser. A teologia apofática sobe removendo atributos, até o silêncio diante da treva luminosa.",
    excerpt:
      "A causa de todos os seres está além de todo ser: não é corpo, nem figura, nem alma, nem espírito; não é número, nem ordem, nem grandeza, nem pequenez... Ela não é nenhum dos seres — e é todos eles.",
    excerptSource: "Pseudo-Dionísio, Teologia mística, 4–5 (adaptação)",
    concepts: ["teologia-apofatica", "uno"],
    questions: [26],
  },
  {
    number: 57,
    thinker: "anselmo",
    title: "Aquilo maior do que o qual nada pode ser pensado",
    problem:
      "O insensato da Escritura diz no coração: 'não há Deus'. Pode a razão demonstrar sua existência sem recorrer à Bíblia — a partir do puro conceito?",
    thesis:
      "Deus é aquilo maior do que o qual nada pode ser pensado. Mesmo o insensato entende essa noção; e o que é assim pensado não pode existir apenas no entendimento — logo, existe também na realidade. É o argumento ontológico.",
    excerpt:
      "Senhor, nós cremos que sois aquilo maior do que o qual nada pode ser pensado. — Existe, pois, sem dúvida, algo maior do que o qual nada pode ser pensado, também na realidade — e não apenas no entendimento.",
    excerptSource: "Anselmo, Proslogion, II",
    concepts: ["credo-ut-intelligam", "ser"],
    questions: [26, 8],
  },
  {
    number: 58,
    thinker: "tomas",
    title: "As cinco vias",
    problem:
      "A existência de Deus é evidente por si mesma — ou pode ser demonstrada a partir do mundo? Que caminhos a razão natural pode percorrer até ele?",
    thesis:
      "Cinco vias demonstram a existência de Deus a partir das criaturas: do movimento (motor imóvel), da causalidade eficiente (causa primeira), da contingência (ser necessário), dos graus de perfeição e da ordem finalista do mundo (inteligência ordenadora).",
    excerpt:
      "A existência de Deus não é evidente para nós por si mesma; pode, contudo, ser demonstrada a partir dos efeitos que nos são conhecidos. — A quinta via é tomada do governo do mundo.",
    excerptSource: "Tomás de Aquino, Suma Teológica, I, q. 2, a. 3",
    concepts: ["primeiro-motor", "telos"],
    questions: [26, 8],
  },
  {
    number: 59,
    thinker: "tomas",
    title: "A graça não destrói a natureza",
    problem:
      "Se toda verdade vem de Deus, para que serve a filosofia pagã de Aristóteles? Fé e razão disputam o mesmo território?",
    thesis:
      "A graça não suprime a natureza, mas a aperfeiçoa: as verdades da razão e as da fé não podem contradizer-se, pois procedem da mesma fonte divina. A filosofia prepara; a teologia coroa.",
    excerpt:
      "Como a graça não destrói a natureza, mas a aperfeiçoa, também a luz natural da razão deve estar a serviço da luz da fé.",
    excerptSource: "Tomás de Aquino, Suma Teológica, I, q. 1, a. 8, ad 2",
    concepts: ["credo-ut-intelligam", "logos"],
    questions: [27],
  },
  {
    number: 60,
    thinker: "erasmo",
    title: "O elogio da loucura",
    problem:
      "A sabedoria dos doutores — teólogos, filósofos, juristas — talvez seja apenas vaidade engomada. Quem ousaria dizê-lo em voz alta?",
    thesis:
      "A Loucura discursa em pessoa: são os tolos — amantes, crianças, heróis e velhos — que adoçam a vida; os 'sábios' são pedantes frios. Satirizando escolásticos e prelados, Erasmo defende uma religião simples, interior e humana.",
    excerpt:
      "Sou eu, a Loucura, que dou aos mortais quase tudo o que há de doce na vida. — Quantos benefícios devem a esta loucura os que se dizem sábios!",
    excerptSource: "Erasmo de Roterdã, Elogio da Loucura (1509), prólogo e cap. 1 (adaptação)",
    concepts: ["ironia-socratica", "retorica"],
    questions: [29, 24],
  },
  {
    number: 61,
    thinker: "erasmo",
    title: "O livre-arbítrio",
    problem:
      "Se tudo depende da graça divina, o que resta à liberdade humana? A vontade pode algo na própria salvação?",
    thesis:
      "O livre-arbítrio existe: a vontade humana coopera com a graça, como o lavrador prepara o campo que só Deus pode fazer frutificar. Negar toda liberdade tornaria vãs a exortação, a lei, a pena e a recompensa.",
    excerpt:
      "Por livre-arbítrio entendo uma força da vontade humana, pela qual o homem pode inclinar-se ao que conduz à salvação eterna — ou afastar-se disso.",
    excerptSource: "Erasmo de Roterdã, Do livre-arbítrio (1524)",
    concepts: ["livre-arbitrio", "credo-ut-intelligam"],
    questions: [21, 27],
  },
  {
    number: 62,
    thinker: "lutero",
    title: "O arbítrio cativo",
    problem:
      "Erasmo defende o livre-arbítrio. Mas, se a vontade está escravizada pelo pecado desde Adão, pode ela cooperar com a graça em qualquer medida?",
    thesis:
      "Do livre-arbítrio nada resta depois do pecado: a vontade é cativa. Entre Deus e Satanás, o coração humano é como uma montaria: o querer pertence apenas ao cavaleiro que o domina. Salva-nos somente a graça, soberana e incondicional.",
    excerpt:
      "A vontade humana é como uma montaria: se Deus a monta, ela quer e vai onde Deus quer; se Satanás a monta, ela quer e vai onde Satanás quer. E não está em seu poder escolher qual cavaleiro a montará.",
    excerptSource: "Martinho Lutero, Do arbítrio cativo (1525); paráfrase",
    concepts: ["livre-arbitrio", "sola-fide"],
    questions: [21, 28],
  },
  {
    number: 63,
    thinker: "lutero",
    title: "Somente pela fé",
    problem:
      "A salvação compra-se com obras, peregrinações e indulgências — ou é um dom gratuito que nenhuma compra alcança?",
    thesis:
      "Justifica-se o homem somente pela fé (sola fide), pela graça somente (sola gratia): as obras são fruto — não causa — da salvação. E só a Escritura (sola scriptura) vincula a consciência, não os decretos dos homens.",
    excerpt:
      "Sustentamos que o homem é justificado pela fé, sem as obras da lei. — A fé é obra de Deus em nós, que nos transforma e nos faz nascer de novo de Deus.",
    excerptSource: "Rom 3, 28; Lutero, Prefácio à Epístola aos Romanos (1522)",
    concepts: ["sola-fide", "credo-ut-intelligam"],
    questions: [27, 26],
  },
];
