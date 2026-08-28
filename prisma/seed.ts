import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  concepts,
  crossRefs,
  demoBookmarks,
  demoNotes,
  demoReadItems,
  demoUser,
  items,
  questions,
  thinkers,
} from "./content";
import { assertCanonicalItems, canonicalItems } from "../src/data/canonical";

const prisma = new PrismaClient();

async function main() {
  assertCanonicalItems();
  console.log("→ Semeando pensadores…");
  for (const t of thinkers) {
    await prisma.thinker.upsert({
      where: { key: t.key },
      update: { name: t.name, dates: t.dates, period: t.period, bio: t.bio },
      create: t,
    });
  }

  console.log("→ Semeando questões fundamentais…");
  for (const q of questions) {
    await prisma.question.upsert({
      where: { id: q.id },
      update: { text: q.text, area: q.area },
      create: q,
    });
  }

  console.log("→ Semeando conceitos do glossário…");
  for (const c of concepts) {
    await prisma.concept.upsert({
      where: { key: c.key },
      update: { term: c.term, definition: c.definition },
      create: c,
    });
  }

  console.log("→ Semeando metadados canônicos dos 200 itens…");
  const thinkerCache = new Map<string, number>();
  for (const t of thinkers) {
    const row = await prisma.thinker.findUniqueOrThrow({ where: { key: t.key } });
    thinkerCache.set(t.key, row.id);
  }
  const legacyByNumber = new Map(items.map((item) => [item.number, item]));
  for (const canonical of canonicalItems) {
    const legacy = legacyByNumber.get(canonical.number);
    await prisma.item.upsert({
      where: { number: canonical.number },
      update: {
        canonicalTitle: canonical.canonicalTitle,
        authorSection: canonical.authorSection,
        bookPage: canonical.bookPage,
        pdfPage: canonical.pdfPage,
        ...(legacy
          ? {
              displayTitle: legacy.title,
              editorialProblem: legacy.problem,
              editorialThesis: legacy.thesis,
              editorialExcerpt: legacy.excerpt,
              editorialExcerptSource: legacy.excerptSource,
              editorialStatus: "legacy-unverified",
              thinkerId: thinkerCache.get(legacy.thinker)!,
            }
          : {
              displayTitle: null,
              editorialProblem: null,
              editorialThesis: null,
              editorialExcerpt: null,
              editorialExcerptSource: null,
              editorialStatus: "not-audited",
              thinkerId: null,
            }),
      },
      create: {
        number: canonical.number,
        canonicalTitle: canonical.canonicalTitle,
        authorSection: canonical.authorSection,
        bookPage: canonical.bookPage,
        pdfPage: canonical.pdfPage,
        ...(legacy
          ? {
              displayTitle: legacy.title,
              editorialProblem: legacy.problem,
              editorialThesis: legacy.thesis,
              editorialExcerpt: legacy.excerpt,
              editorialExcerptSource: legacy.excerptSource,
              editorialStatus: "legacy-unverified",
              thinkerId: thinkerCache.get(legacy.thinker)!,
            }
          : { editorialStatus: "not-audited" }),
      },
    });
  }

  const allItems = await prisma.item.findMany({ select: { id: true, number: true } });
  const itemByNumber = new Map(allItems.map((i) => [i.number, i.id]));

  console.log("→ Semeando relações item × questão…");
  await prisma.itemQuestion.deleteMany();
  for (const it of items) {
    const itemId = itemByNumber.get(it.number)!;
    for (const questionId of it.questions) {
      await prisma.itemQuestion.create({ data: { itemId, questionId } });
    }
  }

  console.log("→ Semeando conceitos por item…");
  await prisma.itemConcept.deleteMany();
  for (const it of items) {
    const itemId = itemByNumber.get(it.number)!;
    for (const conceptKey of it.concepts) {
      await prisma.itemConcept.create({ data: { itemId, conceptId: conceptKey } });
    }
  }

  console.log("→ Semeando referências cruzadas…");
  await prisma.crossRef.deleteMany();
  for (const ref of crossRefs) {
    await prisma.crossRef.create({
      data: {
        fromItemId: itemByNumber.get(ref.from)!,
        toItemId: itemByNumber.get(ref.to)!,
        kind: ref.kind,
        note: ref.note,
      },
    });
  }

  console.log("→ Criando conta de demonstração…");
  const passwordHash = await bcrypt.hash(demoUser.password, 10);
  const user = await prisma.user.upsert({
    where: { email: demoUser.email },
    update: {},
    create: {
      name: demoUser.name,
      email: demoUser.email,
      passwordHash,
    },
  });

  const hasNotes = await prisma.note.count({ where: { userId: user.id } }) > 0;
  if (!hasNotes) {
    console.log("→ Semeando notas, favoritos e progresso da conta demo…");
    for (const note of demoNotes) {
      await prisma.note.create({
        data: {
          userId: user.id,
          itemId: note.itemNumber ? itemByNumber.get(note.itemNumber) ?? null : null,
          title: note.title,
          content: note.content,
          tags: note.tags.join(","),
        },
      });
    }
    for (const b of demoBookmarks) {
      await prisma.bookmark.create({
        data: { userId: user.id, itemId: itemByNumber.get(b.itemNumber)!, type: b.type },
      }).catch(() => undefined);
    }
    for (const n of demoReadItems) {
      await prisma.readItem.create({
        data: { userId: user.id, itemId: itemByNumber.get(n)! },
      }).catch(() => undefined);
    }
  }

  const counts = {
    pensadores: await prisma.thinker.count(),
    itens: await prisma.item.count(),
    questoes: await prisma.question.count(),
    conceitos: await prisma.concept.count(),
    referencias: await prisma.crossRef.count(),
  };
  console.log("✓ Seed concluído:", counts);
  console.log("  Conta demo: leitor@demo.com / demo1234");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
