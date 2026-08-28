import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PERIODS } from "@/lib/periods";
import { IconTimeline, IconGrid, IconColumns, IconArrowRight, IconQuote, IconBookOpen } from "@/components/icons";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [totalItems, totalThinkers, totalQuestions, featuredQuestions, featuredItems] =
    await Promise.all([
      prisma.item.count(),
      prisma.thinker.count(),
      prisma.question.count(),
      prisma.question.findMany({
        orderBy: { id: "asc" },
        take: 6,
        include: { _count: { select: { items: true } } },
      }),
      prisma.item.findMany({
        where: { number: { in: [5, 14, 28, 45] } },
        orderBy: { number: "asc" },
        include: { thinker: { select: { name: true } } },
      }),
    ]);

  return (
    <div className="space-y-14">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-stone-200/80 bg-gradient-to-br from-claret-50 via-paper to-paper px-6 py-14 dark:border-stone-800 dark:from-claret-950/40 dark:via-night dark:to-night sm:px-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 select-none font-serif text-[220px] font-bold leading-none text-claret-900/[0.05] dark:text-claret-100/[0.04]"
        >
          φ
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-claret-700 dark:text-claret-400">
          Ubaldo Nicola · Antologia Ilustrada de Filosofia
        </p>
        <h1 className="mt-4 max-w-2xl font-serif text-4xl font-bold leading-tight text-stone-900 dark:text-stone-50 sm:text-5xl">
          200 itens canônicos para estudar a história da filosofia.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-600 dark:text-stone-400">
          Estude a história da filosofia em dois modos de leitura: percorra a{" "}
          <strong className="font-semibold text-stone-800 dark:text-stone-200">
            linha do tempo
          </strong>{" "}
          item por item, ou explore a matriz das{" "}
          <strong className="font-semibold text-stone-800 dark:text-stone-200">
            30 questões fundamentais
          </strong>{" "}
          e confronte as respostas dos pensadores entre si.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/linha-do-tempo" className="btn-primary">
            <IconTimeline className="h-4 w-4" /> Explorar a linha do tempo
          </Link>
          <Link href="/questoes" className="btn-secondary">
            <IconGrid className="h-4 w-4" /> Ver as 30 questões
          </Link>
          <Link href="/confronto" className="btn-secondary">
            <IconColumns className="h-4 w-4" /> Modo confronto
          </Link>
        </div>
        <dl className="mt-10 grid max-w-lg grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "itens numerados", value: totalItems },
            { label: "pensadores", value: totalThinkers },
            { label: "períodos", value: PERIODS.length },
            { label: "questões-guia", value: totalQuestions },
          ].map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-serif text-3xl font-bold text-claret-800 dark:text-claret-300">
                {s.value}
              </dd>
              <dd className="text-[11px] uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Dois modos de leitura */}
      <section>
        <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-50">
          Dois modos de ler
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Link
            href="/linha-do-tempo"
            className="card group p-6 transition hover:-translate-y-0.5 hover:border-claret-300 hover:shadow-lift dark:hover:border-claret-500/60"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-claret-700/10 text-claret-700 dark:bg-claret-500/15 dark:text-claret-300">
              <IconTimeline className="h-5 w-5" />
            </span>
            <h3 className="mt-3 font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
              Modo Linear · Linha do tempo
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              Navegue pelos itens 1 a 200 em ordem numérica, distinguindo os
              metadados canônicos das sínteses editoriais ainda não auditadas.
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-claret-700 group-hover:underline dark:text-claret-300">
              Começar do Item 1 <IconArrowRight className="h-4 w-4" />
            </span>
          </Link>
          <Link
            href="/questoes"
            className="card group p-6 transition hover:-translate-y-0.5 hover:border-claret-300 hover:shadow-lift dark:hover:border-claret-500/60"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-claret-700/10 text-claret-700 dark:bg-claret-500/15 dark:text-claret-300">
              <IconGrid className="h-5 w-5" />
            </span>
            <h3 className="mt-3 font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
              Modo Exploratório · 30 questões
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              Parta das perguntas: “Qual é a origem de tudo?”, “O que é o
              amor?”, “Existe a verdade?”. Cada questão reúne apenas os itens
              que a abordam — pronto para o confronto direto.
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-claret-700 group-hover:underline dark:text-claret-300">
              Abrir a matriz <IconArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* Questões em destaque */}
      <section>
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-50">
            Questões em destaque
          </h2>
          <Link href="/questoes" className="link-accent text-sm">
            ver todas as 30
          </Link>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featuredQuestions.map((q) => (
            <Link
              key={q.id}
              href={`/questoes/${q.id}`}
              className="card group flex items-start gap-3 p-4 transition hover:border-claret-300 dark:hover:border-claret-500/60"
            >
              <span className="font-serif text-2xl font-bold text-claret-300 dark:text-claret-500">
                {String(q.id).padStart(2, "0")}
              </span>
              <span>
                <span className="block font-serif text-base font-semibold leading-snug text-stone-800 group-hover:text-claret-800 dark:text-stone-200 dark:group-hover:text-claret-300">
                  {q.text}
                </span>
                <span className="mt-1 block text-[11px] uppercase tracking-wider text-stone-400">
                  {q._count.items} {q._count.items === 1 ? "item" : "itens"} · {q.area}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Itens em destaque */}
      <section>
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-50">
            Itens para começar
          </h2>
          <Link href="/linha-do-tempo" className="link-accent text-sm">
            ver linha do tempo
          </Link>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {featuredItems.map((item) => (
            <Link
              key={item.number}
              href={`/itens/${item.number}`}
              className="card group flex gap-4 p-5 transition hover:-translate-y-0.5 hover:border-claret-300 hover:shadow-lift dark:hover:border-claret-500/60"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-claret-300 bg-claret-50 font-serif text-sm font-bold text-claret-700 dark:border-claret-600/60 dark:bg-claret-950/40 dark:text-claret-300">
                {item.number}
              </span>
              <span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
                  {item.authorSection}
                </span>
                <span className="mt-0.5 block font-serif text-lg font-semibold leading-snug text-stone-900 group-hover:underline group-hover:underline-offset-4 dark:text-stone-100">
                  {item.canonicalTitle}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Citações + CTA */}
      <section className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
        <figure className="card flex flex-col gap-3 p-6">
          <IconQuote className="h-6 w-6 text-claret-400" />
          <blockquote className="font-serif text-lg italic leading-relaxed text-stone-700 dark:text-stone-300">
            “Este mundo, o mesmo para todos, nenhum dos deuses nem dos homens o
            fez; mas era, é e será fogo sempre vivo.”
          </blockquote>
          <figcaption className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-400">
            Heráclito · Item 6
          </figcaption>
        </figure>
        <div className="card flex flex-col gap-3 p-6 md:w-72">
          <IconBookOpen className="h-6 w-6 text-claret-600 dark:text-claret-400" />
          <h3 className="font-serif text-lg font-semibold text-stone-900 dark:text-stone-100">
            Crie seu caderno de estudo
          </h3>
          <p className="text-sm leading-relaxed text-stone-500 dark:text-stone-400">
            Marque itens como lidos, favorite trechos e escreva notas no estilo
            Zettelkasten — tudo sincronizado com a sua conta.
          </p>
          <div className="mt-1 flex flex-col gap-2">
            <Link href="/cadastrar" className="btn-primary">
              Criar conta grátis
            </Link>
            <Link href="/entrar" className="btn-secondary">
              Já tenho conta
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-200 pt-6 text-xs leading-relaxed text-stone-400 dark:border-stone-800 dark:text-stone-500">
        Aplicativo de estudo de demonstração, com dados inspirados na estrutura
        da <em className="font-serif">Antologia Ilustrada de Filosofia</em> de
        Ubaldo Nicola. Trechos citados em tradução livre de fontes antigas em
        domínio público. Conta demo:{" "}
        <code className="rounded bg-stone-100 px-1.5 py-0.5 dark:bg-stone-800">
          leitor@demo.com / demo1234
        </code>
      </footer>
    </div>
  );
}
