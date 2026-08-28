import type { ItemSeed } from "./types";

// Itens 20–42 · Atenas Clássica: sofistas, Sócrates, Platão e Aristóteles.
export const itemsAtenas: ItemSeed[] = [
  {
    number: 20,
    thinker: "protagoras",
    title: "O homem é a medida de todas as coisas",
    problem:
      "Os filósofos buscavam a verdade única sobre a realidade. Mas, diante de percepções diferentes e de cidades com leis opostas, quem detém a medida do verdadeiro e do justo?",
    thesis:
      "O homem é a medida de todas as coisas: das que são, enquanto são; das que não são, enquanto não são. A verdade é relativa a cada percipiente e a cada cidade — não há critério absoluto, apenas argumentos mais fortes ou mais fracos.",
    excerpt:
      "O homem é a medida de todas as coisas: das que são, enquanto são; das que não são, enquanto não são.",
    excerptSource: "Platão, Teeteto, 152 a (citando Protágoras)",
    concepts: ["homo-mensura", "doxa", "nomos"],
    questions: [5, 29],
  },
  {
    number: 21,
    thinker: "gorgias",
    title: "Sobre o não-ser: o tríptico do niilismo",
    problem:
      "Protágoras relativizou a verdade. Górgias radicaliza: podemos sequer comunicar o que é? A palavra alcança as coisas que nomeia?",
    thesis:
      "Nada existe; se algo existisse, não poderia ser conhecido; e, se pudesse ser conhecido, não poderia ser comunicado. Entre a palavra e as coisas há um abismo: dizemos o lógos, nunca o ser.",
    excerpt:
      "Nada existe. Se algo existisse, seria incognoscível. Se fosse cognoscível, seria incomunicável a outrem.",
    excerptSource:
      "Sexto Empírico, Contra os professores, VII, 65 (sobre o perdido Sobre o não-ser, de Górgias)",
    concepts: ["logos", "doxa"],
    questions: [5, 6, 9],
  },
  {
    number: 22,
    thinker: "gorgias",
    title: "O elogio da palavra",
    problem:
      "Se a verdade é inacessível, que força resta à retórica? Como meros sons persuadem multidões, absolvem réus e decidem guerras?",
    thesis:
      "A palavra é um poderoso soberano: com corpo mínimo e invisível, realiza obras divinas — dissipa o medo, remove a dor, desperta compaixão. Quem domina a persuasão governa as cidades melhor do que quem usa a força.",
    excerpt:
      "A palavra é um grande soberano, que com um corpo pequeniníssimo e sumamente invisível realiza feitos absolutamente divinos: pode dissipar o medo, afastar a dor, infundir alegria e despertar piedade.",
    excerptSource: "Górgias, Elogio de Helena, 8–10",
    concepts: ["logos", "retorica"],
    questions: [24],
  },
  {
    number: 23,
    thinker: "socrates",
    title: "Só sei que nada sei",
    problem:
      "Sábios, poetas e sofistas afirmam saber o que é justo, belo e bom. O que é, de fato, a sabedoria humana diante do não-saber?",
    thesis:
      "A sabedoria começa por reconhecer que não se sabe: Sócrates é sábio apenas porque sabe que não sabe. A ironia socrática desarma as falsas certezas e abre o caminho da investigação comum.",
    excerpt:
      "Na verdade, temo não ser sábio em nada, grande ou pequeno — exceto nisto: no que não sei, não penso que sei.",
    excerptSource: "Platão, Apologia de Sócrates, 21 d",
    concepts: ["ironia-socratica", "aletheia"],
    questions: [6],
  },
  {
    number: 24,
    thinker: "socrates",
    title: "Conhece-te a ti mesmo",
    problem:
      "O oráculo de Delfos manda conhecer-se a si mesmo. O que é o homem — e por que o autoconhecimento é a primeira tarefa filosófica?",
    thesis:
      "Cuidar da alma importa mais que acumular riquezas e fama: sem exame, a vida perde o sentido. A filosofia é o exame de si e dos outros, todos os dias, até o fim.",
    excerpt: "A vida sem exame não vale a pena ser vivida para o homem.",
    excerptSource: "Platão, Apologia de Sócrates, 38 a",
    concepts: ["psyche", "ironia-socratica"],
    questions: [29, 12],
  },
  {
    number: 25,
    thinker: "socrates",
    title: "A maiêutica: dar à luz ideias",
    problem:
      "Sócrates nega ser mestre de quem quer que seja. Como, então, faz nascer o saber nos outros? Ensinar é transmitir conteúdo — ou ajudar a parir?",
    thesis:
      "Como a mãe, que era parteira, Sócrates pratica a maiêutica: não transmite doutrina, mas assiste o parto das ideias que o interlocutor já carrega. As perguntas certas fazem a alma dar à luz a verdade que concebeu.",
    excerpt:
      "Aos que convivem com mim se aplica o parto: uns geram muito, outros pouco; a mim compete fazer nascer — e, quando preciso, provocar o parto.",
    excerptSource: "Platão, Teeteto, 150 c–d",
    concepts: ["maieutica", "ironia-socratica"],
    questions: [6, 23],
  },
  {
    number: 26,
    thinker: "socrates",
    title: "A morte: um sono ou uma travessia",
    problem:
      "Condenado injustamente, Sócrates enfrenta a cicuta. Morrer é um mal? O que a razão pode dizer sobre o fim da vida?",
    thesis:
      "A morte não deve ser temida: ou é um sono sem sonhos — que ganho enorme! —, ou uma travessia para junto dos grandes mortos, com quem conversar seria felicidade inigualável. Nada de mau pode acontecer a um bom homem.",
    excerpt:
      "Ou a morte é um sono em que não há sonho algum — que ganho maravilhoso! — ou é uma mudança de residência daqui para junto dos mortos... Conversar com eles e examiná-los seria uma felicidade sem igual.",
    excerptSource: "Platão, Apologia de Sócrates, 40 c–41 c",
    concepts: ["psyche"],
    questions: [22],
  },
  {
    number: 27,
    thinker: "platao",
    title: "Conhecer é recordar: a anamnese",
    problem:
      "Como buscar o que não conhecemos — e como reconhecê-lo ao encontrá-lo? E por que uma escrava sem estudo, bem interrogada, 'descobre' verdades geométricas?",
    thesis:
      "A alma contemplou as ideias antes de encarnar: aprender é recordar (anamnese). O saber não entra pelos sentidos; é despertado pela pergunta que faz a alma rememorar o que já viu.",
    excerpt: "Buscar e aprender não são senão recordar.",
    excerptSource: "Platão, Mênon, 81 d",
    concepts: ["anamnese", "ideia", "psyche"],
    questions: [6, 12],
  },
  {
    number: 28,
    thinker: "platao",
    title: "A alegoria da caverna",
    problem:
      "O que chamamos de realidade — imagens, sons, opiniões repetidas — não será apenas um teatro de sombras? O que acontece a quem se liberta e quem volta à caverna?",
    thesis:
      "Somos prisioneiros acorrentados que tomam sombras por coisas; a filosofia é a dolorosa volta da alma para a luz da Ideia do Bem. Quem regressa vê mal e é ridicularizado — mas tem o dever de libertar os que ficaram.",
    excerpt:
      "No fundo de uma caverna, desde crianças, homens têm o pescoço e as pernas acorrentados... atrás deles arde um fogo, e entre o fogo e os prisioneiros corre um caminho elevado. Eles são semelhantes a nós: tomariam as sombras dos objetos por coisas verdadeiramente existentes.",
    excerptSource: "Platão, República, VII, 514 a–517 a (adaptação)",
    concepts: ["ideia", "doxa", "aletheia"],
    questions: [5, 7],
  },
  {
    number: 29,
    thinker: "platao",
    title: "O corpo, prisão da alma",
    problem:
      "O corpo sente, sofre, distrai e seduz a alma a cada instante. Ele é amigo ou carcereiro do pensamento? O filósofo deve ampará-lo ou dele se afastar?",
    thesis:
      "O corpo é prisão e túmulo da alma (sôma-sêma): ele nos enche de desejos, medos e imagens de todo tipo, impedindo o pensar puro. A filosofia é ensaio da morte — libertar a alma do corpóreo para contemplar o inteligível.",
    excerpt:
      "Enquanto tivermos o corpo, e a alma estiver misturada a esse mal, jamais possuiremos plenamente o que desejamos: a verdade.",
    excerptSource: "Platão, Fedon, 66 a",
    concepts: ["soma-sema", "psyche"],
    questions: [13, 12],
  },
  {
    number: 30,
    thinker: "platao",
    title: "O mito dos andróginos",
    problem:
      "Por que o amor é desejo de completude — essa força que faz um ser buscar desesperadamente a sua 'metade'?",
    thesis:
      "No início havia três sexos — masculino, feminino e andrógino. Os andróginos, esféricos e potentes, ousaram escalar o céu e foram cortados por Zeus. Desde então, cada metade procura a outra: Eros é o nome dessa saudade da unidade perdida.",
    excerpt:
      "Cada um de nós é, portanto, a metade de um ser humano dividido em duas, como os peixes planos: e cada metade procura sempre a outra metade a que pertencia. E é esta procura a que se chama amor.",
    excerptSource: "Platão, Banquete, 189 d–193 d",
    concepts: ["eros"],
    questions: [14],
  },
  {
    number: 31,
    thinker: "platao",
    title: "A escada de Eros",
    problem:
      "O amor começa na beleza de um corpo — mas fica preso aí? Como ascender do desejo sensual ao amor do Belo em si?",
    thesis:
      "Iniciada por Diotima, a escada de Eros sobe: de um corpo belo a todos os corpos belos; das almas belas às leis e às ciências, até contemplar o Belo em si — eterno, puro, imutável. Só no fim da escalada a vida é digna de ser vivida.",
    excerpt:
      "Quem se iniciou corretamente nos amores, contemplando os belos em devida ordem, verá de repente algo de admirável por natureza: o Belo em si — aquele pelo qual todos os esforços foram feitos.",
    excerptSource: "Platão, Banquete, 210 a–211 e",
    concepts: ["eros", "ideia"],
    questions: [14, 15],
  },
  {
    number: 32,
    thinker: "platao",
    title: "A loucura divina",
    problem:
      "A razão sóbria e comedida basta para o amor e para a poesia? Ou existe uma forma superior de 'mania', dada pelos deuses?",
    thesis:
      "Existe a loucura divina: a mania erótica é a melhor das dádivas. A alma alada, ao ver a beleza, recorda o que contemplou antes de nascer e recupera suas asas. Quem a evita por prudência mesquinha perde a maior das vidas.",
    excerpt:
      "Se a loucura fosse simplesmente um mal, teriam razão; mas a maior das felicidades nos chega por uma loucura concedida por divina dispensação.",
    excerptSource: "Platão, Fedro, 244 a e 249 d–256 e",
    concepts: ["mania", "eros", "psyche"],
    questions: [14, 25],
  },
  {
    number: 33,
    thinker: "platao",
    title: "A Ideia do Bem, sol do conhecimento",
    problem:
      "As coisas visíveis veem-se à luz do sol; as verdades, à luz de quê? Qual é o fundamento último do conhecer e do próprio ser?",
    thesis:
      "A Ideia do Bem está além do ser em dignidade e poder: como o sol torna visíveis as coisas e as sustenta, o Bem torna cognoscíveis as ideias e lhes dá ser e existência. Quem o alcança é o único capaz de governar com sabedoria.",
    excerpt:
      "O que proporciona a verdade aos objetos do conhecimento e a faculdade de conhecer ao que conhece é a Ideia do Bem. E ela é a causa da ciência e da verdade — e, portanto, de beleza e esplendor ainda maiores.",
    excerptSource: "Platão, República, VI, 508 e–509 a",
    concepts: ["ideia", "aletheia"],
    questions: [5, 2],
  },
  {
    number: 34,
    thinker: "platao",
    title: "A alma é uma biga alada",
    problem:
      "O homem sente-se dilacerado entre impulsos que o arrastam e uma razão que o conduz. Como descrever essa estrutura da alma — e o seu destino?",
    thesis:
      "A alma é como uma biga com dois cavalos — um nobre e disciplinado, outro torto e rebelde — conduzida pelo auriga da razão. Se a razão domina a parelha, a alma alça voo e contempla as ideias; se é arrastada pelo cavalo vil, cai e encarna num corpo.",
    excerpt:
      "Da natureza da alma, diríamos o seguinte: à semelhança de uma força composta de auriga e de uma dupla parelha de cavalos... nos cavalos, um é bom e nobre, de boa linhagem; o outro é do contrário, de linhagem oposta.",
    excerptSource: "Platão, Fedro, 246 a–b",
    concepts: ["psyche", "logos"],
    questions: [12, 21],
  },
  {
    number: 35,
    thinker: "aristoteles",
    title: "A filosofia nasce da admiração",
    problem:
      "Por que os homens filosofam? O que leva alguém a perguntar pelas causas primeiras das coisas, mesmo sem proveito prático?",
    thesis:
      "Os homens começaram — hoje como no princípio — a filosofar movidos pela admiração (thaumázein): diante do que é estranho e não se explica, buscam saber. A filosofia nasce do espanto e amadurece na compreensão das causas.",
    excerpt:
      "Os homens começaram, hoje como no princípio, a filosofar movidos pela admiração: primeiro diante das estranhezas mais ao alcance da mão; depois, progredindo pouco a pouco, diante das maiores.",
    excerptSource: "Aristóteles, Metafísica, I, 2, 982 b",
    concepts: ["thaumazein"],
    questions: [6, 29],
  },
  {
    number: 36,
    thinker: "aristoteles",
    title: "A ciência do ser enquanto ser",
    problem:
      "Cada ciência estuda um gênero de seres — os números, os corpos, os viventes. Existe uma ciência do ser em geral? Qual seria o seu objeto e o seu estatuto?",
    thesis:
      "Existe a ciência primeira (metafísica): estuda o ser enquanto ser e seus atributos essenciais — unidade e pluralidade, potência e ato. Não é teologia nem física particular, mas o fundamento comum de todos os saberes.",
    excerpt:
      "Há uma ciência que estuda o ser enquanto ser e as propriedades que lhe pertencem por si mesma. Ela não se identifica com nenhuma das ciências particulares.",
    excerptSource: "Aristóteles, Metafísica, IV, 1, 1003 a",
    concepts: ["ser", "physis"],
    questions: [4, 2],
  },
  {
    number: 37,
    thinker: "aristoteles",
    title: "As quatro causas",
    problem:
      "Dizer que 'tudo tem uma causa' é vago demais. Em quantos sentidos dizemos 'causa' quando explicamos por que algo é o que é?",
    thesis:
      "Há quatro causas: material (de que é feito), formal (o que é), eficiente (quem move) e final (para quê). Conhecer é responder às quatro perguntas — e a causa final é a principal, pois a natureza nada faz em vão.",
    excerpt:
      "Causa, em um sentido, é aquilo de onde a coisa procede... Causa é dita em quatro sentidos: a matéria, a forma e a substância, o princípio do movimento, e ainda aquilo para quê — o fim, que é o bem.",
    excerptSource: "Aristóteles, Física, II, 3, 194 b–195 a",
    concepts: ["telos", "physis"],
    questions: [2, 6],
  },
  {
    number: 38,
    thinker: "aristoteles",
    title: "O primeiro motor imóvel",
    problem:
      "Todo movimento parece exigir um motor anterior — e este, outro. Onde e como termina a cadeia dos movimentos do cosmos?",
    thesis:
      "Há um primeiro motor imóvel: atualidade pura sem matéria, que move sem ser movido — como objeto de amor e de desejo. Sua vida é o pensamento que se pensa: a mais excelente de todas as vidas.",
    excerpt:
      "Ele move como objeto de amor; e o que move dessa maneira não pode, de modo algum, ser movido... Sua vida é a mais excelente que temos por breve tempo: ele a tem sempre. E seu pensamento é pensamento de pensamento.",
    excerptSource: "Aristóteles, Metafísica, XII, 7, 1072 b–1073 a",
    concepts: ["primeiro-motor", "telos"],
    questions: [26, 11],
  },
  {
    number: 39,
    thinker: "aristoteles",
    title: "A virtude é mediania",
    problem:
      "Como agir bem? A virtude é um extremo heroico, um termo médio medíocre — ou algo com medida própria e racional?",
    thesis:
      "A virtude é um hábito de escolha que conserva a mediania (mesón) relativa a nós, entre o excesso e a falta: coragem entre covardia e temeridade, generosidade entre avareza e prodigalidade. Por isso o bem é racional, difícil e sustentável.",
    excerpt:
      "A virtude é uma disposição habitual voltada à escolha, consistente numa mediania relativa a nós, determinada pela razão e como a determinaria o homem prudente.",
    excerptSource: "Aristóteles, Ética a Nicômaco, II, 6, 1106 b–1107 a",
    concepts: ["meson", "arete", "eudaimonia"],
    questions: [16, 19],
  },
  {
    number: 40,
    thinker: "aristoteles",
    title: "A alma é a forma do corpo",
    problem:
      "Platão separou alma e corpo como prisioneira e prisão. Mas o que faz um corpo vivo ser vivo? A alma é uma coisa — ou um princípio organizador?",
    thesis:
      "A alma é a forma (eîdos) de um corpo natural que tem a vida em potência: não é um corpo nem habita um corpo como piloto num navio — ela é o que faz o corpo vivo ser o que é. Forma e matéria só existem juntas, no ser vivo.",
    excerpt:
      "A alma é a forma (eîdos) de um corpo natural que possui em potência a vida. — Não se deve perguntar se a alma e o corpo são um, como não se pergunta se a cera e a sua forma são uma.",
    excerptSource: "Aristóteles, Da Alma, II, 1, 412 a–b",
    concepts: ["psyche", "ideia"],
    questions: [12, 13],
  },
  {
    number: 41,
    thinker: "aristoteles",
    title: "A felicidade é atividade conforme à virtude",
    problem:
      "Todos querem ser felizes — mas a felicidade é prazer, riqueza, honras? Qual é o fim último que escolhemos sempre por si mesmo, nunca por outra coisa?",
    thesis:
      "A felicidade (eudaimonía) é uma atividade da alma conforme à virtude, numa vida completa. Não é sentimento nem dom: é o exercício excelente das capacidades humanas, amparado pela amizade e coroado pela contemplação.",
    excerpt:
      "A felicidade é uma atividade da alma conforme à virtude; e, se as virtudes são várias, conforme à melhor e mais perfeita. A isso é preciso acrescentar: numa vida completa.",
    excerptSource: "Aristóteles, Ética a Nicômaco, I, 13, 1102 a",
    concepts: ["eudaimonia", "arete"],
    questions: [18, 16],
  },
  {
    number: 42,
    thinker: "aristoteles",
    title: "O homem é um animal político",
    problem:
      "A cidade é uma convenção útil, inventada contra a violência — ou é a própria natureza do homem? Quem pode viver fora da pólis?",
    thesis:
      "O homem é por natureza um animal político (zôon politikón): a linguagem, que exprime o justo e o injusto, destina-o à vida em comum. Quem vive fora da cidade por natureza — e não por acaso — é ou fera ou deus: nunca simplesmente homem.",
    excerpt:
      "O homem é, por natureza, um animal político. E quem por natureza, e não por mero acaso, vive sem cidade é ou superior ao homem ou inferior a ele — como censura Homero.",
    excerptSource: "Aristóteles, Política, I, 2, 1253 a",
    concepts: ["physis", "nomos"],
    questions: [29, 17],
  },
];
