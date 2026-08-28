import type { ItemSeed } from "./types";

// Itens 1–19 · Pré-Socráticos: milesianos, heraclitianos, pitagóricos,
// eleatas e atomistas.
export const itemsPreSocraticos: ItemSeed[] = [
  {
    number: 1,
    thinker: "tales",
    title: "A água é o princípio de todas as coisas",
    problem:
      "Antes da filosofia, a origem do mundo era explicada por mitos: deuses geravam o cosmos. Tales pergunta: qual é a substância primeira e permanente de que tudo se compõe — sem recorrer ao sobrenatural?",
    thesis:
      "A água é a arché de todas as coisas: dela tudo nasce, dela se nutre e a ela retorna. Ao propor um princípio natural, único e investigável, Tales inaugura a busca racional pela origem do real.",
    excerpt:
      "Tales, o iniciador desse tipo de filosofia, afirma que o princípio (arché) é a água — e por isso sustentou também que a terra repousa sobre a água. Ele teria suposto isso por ver que o alimento de todos os seres é úmido e que o próprio calor gera e vivifica a partir do úmido.",
    excerptSource: "Aristóteles, Metafísica, I, 3, 983 b 20 (relato sobre Tales)",
    concepts: ["arche", "physis"],
    questions: [1, 11],
  },
  {
    number: 2,
    thinker: "anaximandro",
    title: "O ápeiron: o ilimitado como origem",
    problem:
      "Se tudo nascesse de um elemento determinado — água, fogo, terra —, esse elemento tenderia a devorar os outros. Como explicar a pluralidade e a alternância das coisas sem injustiça de uma natureza sobre as demais?",
    thesis:
      "O princípio não pode ser nada limitado, mas o ápeiron, o ilimitado indefinido que tudo envolve e governa. As coisas se separam dele e, ao perecer, pagam umas às outras pena e retribuição por sua injustiça, conforme a ordem do tempo.",
    excerpt:
      "De onde as coisas têm seu nascimento, ali também devem perecer, segundo a necessidade; pois devem pagar umas às outras castigo e expiação pela injustiça, conforme a ordem do tempo.",
    excerptSource: "Diels-Kranz 12 B 1 (fonte: Simplício, Comentário à Física)",
    concepts: ["arche", "apeiron"],
    questions: [1, 17, 28],
  },
  {
    number: 3,
    thinker: "anaximenes",
    title: "O ar, sopro que sustenta o mundo",
    problem:
      "Se a água é o princípio, como explicar o fogo, o vento e a terra? Qual processo natural transforma um elemento em outro, sem apelo a forças invisíveis?",
    thesis:
      "O ar é a arché: rarefeito, torna-se fogo; condensado, torna-se vento, nuvem, água, terra e pedra. Como a alma, que é ar, mantém o corpo unido, o ar envolve e ordena o cosmos inteiro.",
    excerpt:
      "Assim como a nossa alma, que é ar, nos mantém juntos, do mesmo modo o sopro e o ar circundam o mundo inteiro.",
    excerptSource: "Diels-Kranz 13 B 2 (fonte: Aécio)",
    concepts: ["arche", "psyche"],
    questions: [1, 11],
  },
  {
    number: 4,
    thinker: "heraclito",
    title: "O lógos comum governa todas as coisas",
    problem:
      "O mundo parece caótico, e cada um julga segundo seus próprios sentidos. Existe uma lei invisível que ordena as oposições e os acontecimentos — e que o pensamento pode alcançar?",
    thesis:
      "Tudo acontece conforme o lógos, a razão comum que articula os contrários. Os homens dormem, cada qual fechado em seu mundo particular; despertar é compartilhar o lógos único de todas as coisas.",
    excerpt:
      "Não é a mim, mas ao lógos, tendo ouvido, é sábio concordar que tudo é um. — Embora o lógos seja comum, a maioria vive como se tivesse um entendimento próprio.",
    excerptSource: "Diels-Kranz 22 B 50 e B 2",
    concepts: ["logos", "physis"],
    questions: [8, 2],
  },
  {
    number: 5,
    thinker: "heraclito",
    title: "Pánta rhei: tudo flui",
    problem:
      "As coisas parecem estáveis — este rio, esta cidade, eu mesmo —, mas tudo muda continuamente. O que persiste, afinal: as coisas, ou apenas o processo?",
    thesis:
      "Tudo flui (pánta rhei): não nos banhamos duas vezes no mesmo rio, nem tocamos duas vezes a mesma matéria mortal. A permanência é ilusão dos sentidos; o real é a mudança com medida.",
    excerpt:
      "Nos mesmos rios entramos e não entramos, somos e não somos. — Banhamo-nos duas vezes no mesmo rio e não nos banhamos: pois outras e ainda outras águas afluem sobre nós.",
    excerptSource: "Diels-Kranz 22 B 49a e B 12",
    concepts: ["panta-rhei", "logos"],
    questions: [3, 30],
  },
  {
    number: 6,
    thinker: "heraclito",
    title: "Este cosmos, fogo sempre vivo",
    problem:
      "Se tudo muda, ainda há unidade do mundo? O que é o todo ordenado — o kósmos — e por que medida as mudanças se equilibram?",
    thesis:
      "O cosmos não foi feito por nenhum deus nem por nenhum homem: era, é e será fogo sempre vivo, acendendo-se e apagando-se com medida. O fogo é a troca universal: todas as coisas são permutas do fogo.",
    excerpt:
      "Este mundo, o mesmo para todos, nenhum dos deuses nem dos homens o fez; mas era, é e será fogo sempre vivo, acendendo-se em medidas e apagando-se em medidas.",
    excerptSource: "Diels-Kranz 22 B 30",
    concepts: ["panta-rhei", "kosmos"],
    questions: [2, 3],
  },
  {
    number: 7,
    thinker: "heraclito",
    title: "A guerra é pai de todas as coisas",
    problem:
      "Costumamos ver o conflito como desordem e mal. Mas sem a tensão dos opostos — dia e noite, vida e morte, guerra e paz —, haveria mundo?",
    thesis:
      "A guerra (pólemos) é pai de todas as coisas e rei de todas: a uns revela como deuses, a outros como homens. A harmonia não é ausência de tensão, mas equilíbrio de forças opostas, como a do arco e da lira.",
    excerpt:
      "Deve-se saber que a guerra é comum a tudo, e que a justiça é discórdia, e que todas as coisas nascem da discórdia e da necessidade. — O que se opõe conspira; a mais bela harmonia nasce de coisas distintas.",
    excerptSource: "Diels-Kranz 22 B 80 e B 8",
    concepts: ["logos", "kosmos"],
    questions: [2, 17],
  },
  {
    number: 8,
    thinker: "pitagoras",
    title: "O número é a essência de todas as coisas",
    problem:
      "A natureza parece diversa e mutável; a música, porém, revela que sons consonantes obedecem a razões numéricas exatas. A ordem profunda do real seria matemática?",
    thesis:
      "Todas as coisas são números: a harmonia musical, a esfera do cosmos e a alma mesma expressam relações numéricas. Conhecer é descobrir a estrutura matemática que ordena o aparente caos.",
    excerpt:
      "Na verdade, tudo o que se conhece possui número; sem isto, nada seria possível pensar nem conhecer.",
    excerptSource: "Filolau, fragmento 4 (escola pitagórica; Diels-Kranz 44 B 4)",
    concepts: ["harmonia", "monada", "kosmos"],
    questions: [10, 2],
  },
  {
    number: 9,
    thinker: "pitagoras",
    title: "A alma imortal migra entre corpos",
    problem:
      "Se a alma sobrevive à morte, o que ela é? Qual a relação entre corpo e alma — e que consequências morais tem crer na transmigração das almas?",
    thesis:
      "A alma é imortal e passa por diversos corpos (metempsicose). O corpo é como uma morada temporária, e a vida pede purificação: quem pratica a justiça prepara a alma para contemplações mais altas.",
    excerpt:
      "Os egípcios foram os primeiros a sustentar que a alma do homem é imortal e que, ao perecer o corpo, ela passa para outro ser vivo que então nasce; e que, depois de percorrer todos os seres, volta ao corpo nascituro — ciclo que se completaria em três mil anos.",
    excerptSource: "Heródoto, Histórias, II, 123 (relato da doutrina pitagórica)",
    concepts: ["metempsicose", "psyche", "anamnese"],
    questions: [12, 13, 29],
  },
  {
    number: 10,
    thinker: "parmenides",
    title: "O caminho da verdade e o caminho da opinião",
    problem:
      "Os sentidos mostram nascimento e morte, mudança e multiplicidade. Mas caminhos de investigação contraditórios se abrem ao pensamento: qual deles conduz à verdade?",
    thesis:
      "Há dois caminhos: o da verdade (alétheia), que pensa o ser, e o da opinião (dóxa), no qual se fiam os mortais que confiam nos sentidos. Só a investigação racional atinge o que é; a sensação, caminho de ilusão.",
    excerpt:
      "Vem, pois, eu te direi — e tu, ouvindo, guarda a palavra — quais são as únicas vias de investigação pensáveis: a primeira, que é, e que não é possível não ser; a outra, que não é, e que é preciso que não seja.",
    excerptSource: "Diels-Kranz 28 B 2",
    concepts: ["aletheia", "doxa", "ser"],
    questions: [5, 7],
  },
  {
    number: 11,
    thinker: "parmenides",
    title: "O ser é; o não-ser não é",
    problem:
      "Pensar e falar pressupõem algo que é. Podemos sequer conceber o nada? A mudança, que exige que o ser venha do não-ser, não será logicamente impossível?",
    thesis:
      "O ser é e o não-ser não é: este é o caminho seguro. Nascer e perecer supõem o nada, que não pode ser pensado nem dito; logo, mudança e pluralidade são nomes vazios que os mortais puseram nas coisas, crendo serem verdadeiros.",
    excerpt:
      "É preciso dizer e pensar que o ser é: pois o ser é, e o nada não é. — Jamais algo que não é poderá ser forçado a ser; afasta teu pensamento desse caminho de investigação.",
    excerptSource: "Diels-Kranz 28 B 6 e B 2",
    concepts: ["ser", "aletheia"],
    questions: [4, 5],
  },
  {
    number: 12,
    thinker: "parmenides",
    title: "Pensar e ser são o mesmo",
    problem:
      "Se só o ser é pensável, que relação há entre pensamento e realidade? Podemos pensar coisas inexistentes?",
    thesis:
      "O mesmo é pensar e ser: todo pensamento tem por objeto algo que é. Não há pensamento vazio — o que se pensa, é. Pensar e ser coincidem na necessidade de um e mesmo vínculo.",
    excerpt: "Pois o mesmo é pensar e ser.",
    excerptSource: "Diels-Kranz 28 B 3",
    concepts: ["ser", "logos"],
    questions: [4, 6],
  },
  {
    number: 13,
    thinker: "parmenides",
    title: "Os caracteres do ser: ingênito, imperecível, imóvel, uno",
    problem:
      "Se o ser é e não pode vir a ser, quais são seus atributos? Como é o ser em si, quando depurado de todas as aparências?",
    thesis:
      "O ser é ingênito e imperecível, inteiro, único e imóvel: não foi nem será, pois é agora todo junto, um e contínuo. Sem vazio que o cinda, é indivisível; sem diferença de tempo, é um eterno presente.",
    excerpt:
      "Um só caminho resta ainda: que é. Sobre ele há muitos sinais: que é ingênito e imperecível, inteiro, único, inabalável e sem fim. Nem jamais era, nem será, pois é agora, todo junto, um, contínuo.",
    excerptSource: "Diels-Kranz 28 B 8, 1–6",
    concepts: ["ser", "aletheia"],
    questions: [4, 3],
  },
  {
    number: 14,
    thinker: "parmenides",
    title: "O ser é uma esfera bem redonda",
    problem:
      "Se o ser é uno, contínuo e homogêneo, qual figura imaginar para ele? Como representar o limite do que é perfeito e acabado?",
    thesis:
      "O ser é como uma esfera bem redonda, igual ao centro por toda parte: sem começo nem fim, perfeitamente equilibrada em sua plenitude. A esfera é a imagem da totalidade homogênea, finita e absoluta do ser.",
    excerpt:
      "Mas, como há limite extremo, o ser é completo de todas as partes, semelhante à massa de uma esfera bem redonda, igual ao centro por todo lado: pois não é nem maior nem menor aqui ou ali.",
    excerptSource: "Diels-Kranz 28 B 8, 42–44",
    concepts: ["ser", "kosmos"],
    questions: [4, 2],
  },
  {
    number: 15,
    thinker: "zenao",
    title: "Aquiles e a tartaruga: o paradoxo do movimento",
    problem:
      "Parmênides negou o movimento; o senso comum o afirma a cada passo. É possível provar racionalmente que o movimento é impossível — e assim defender o mestre?",
    thesis:
      "Se espaço e tempo são infinitamente divisíveis, o movimento é logicamente impossível: o veloz Aquiles jamais alcança a tartaruga, pois deve percorrer infinitos espaços sucessivos em tempo finito. Os paradoxos mostram que pluralidade e movimento geram contradições.",
    excerpt:
      "O mais lento na corrida jamais será alcançado pelo mais rápido: pois antes é preciso que o perseguidor chegue ao ponto de onde partiu o perseguido, de modo que o mais lento sempre conserva alguma vantagem.",
    excerptSource: "Aristóteles, Física, VI, 9, 239 b (relato dos argumentos de Zenão)",
    concepts: ["ser", "doxa"],
    questions: [30, 7, 5],
  },
  {
    number: 16,
    thinker: "democrito",
    title: "Átomos e vazio",
    problem:
      "Parmênides negou o não-ser; os sentidos mostram pluralidade e movimento. Como salvar a realidade da mudança sem cair em contradição lógica?",
    thesis:
      "Existem apenas átomos e vazio: inúmeros corpúsculos indivisíveis, eternos, movendo-se no vazio. Nascimento e perecer são apenas agregação e separação de átomos — a mudança explicada sem criar nem destruir nada.",
    excerpt: "Na verdade, nada existe senão átomos e vazio.",
    excerptSource: "Diels-Kranz 68 B 125 (fonte: Galeno)",
    concepts: ["atomo", "kenon"],
    questions: [1, 2],
  },
  {
    number: 17,
    thinker: "democrito",
    title: "Tudo ocorre por necessidade",
    problem:
      "Se há apenas átomos em movimento, o que ordena os acontecimentos? Existe acaso, propósito ou destino no cosmos atomista?",
    thesis:
      "Tudo se faz por necessidade: choques e redemoinhos de átomos produzem mundos sem desígnio nem acaso. O que chamamos sorte é apenas o nome da nossa ignorância das causas.",
    excerpt:
      "Os homens forjaram um ídolo, a sorte, como cobertura da própria irracionalidade; mas a mais das coisas é a necessidade que preside.",
    excerptSource: "Diels-Kranz 68 B 119",
    concepts: ["atomo", "ananke"],
    questions: [20, 2],
  },
  {
    number: 18,
    thinker: "democrito",
    title: "A linguagem é convenção",
    problem:
      "As palavras designam as coisas por natureza — como se espelhassem sua essência — ou por convenção, por acordo humano? Como surgiram os nomes?",
    thesis:
      "Os nomes são por convenção (nómos), não por natureza (physis): povos diferentes nomeiam diversamente as mesmas coisas. A linguagem nasceu das necessidades e do acordo, não de uma essência natural das palavras.",
    excerpt:
      "As palavras não espelham a natureza das coisas: cada povo, pelo uso e pelo acordo, estabeleceu seus próprios nomes.",
    excerptSource: "Diels-Kranz 68 B 26 (relato de Proclo; adaptação)",
    concepts: ["nomos", "logos"],
    questions: [9],
  },
  {
    number: 19,
    thinker: "democrito",
    title: "O vórtice cósmico",
    problem:
      "Como de átomos errantes surge um mundo ordenado — terra, céu e astros? O cosmos teve começo, e quantos cosmos existem?",
    thesis:
      "No vazio infinito, átomos de todos os tamanhos chocam-se e formam um redemoinho (dínê): os maiores afluem ao centro, os menores às margens, e nasce uma esfera-mundo. Inúmeros mundos nascem e perecem assim, sem deuses e sem desígnio.",
    excerpt:
      "Os mundos são inúmeros e nascem e perecem no vórtice (dínê). Nada nasce do nada; tudo se forma por agregação de átomos já existentes.",
    excerptSource: "Diels-Kranz 68 B 5 e B 167 (paráfrase)",
    concepts: ["atomo", "kenon", "kosmos"],
    questions: [1, 11],
  },
];
