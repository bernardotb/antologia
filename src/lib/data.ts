import { prisma } from "@/lib/prisma";

export type ItemCardData = {
  id: number;
  number: number;
  title: string;
  thesis: string | null;
  authorSection: string;
  thinker: { name: string; dates: string; period: string } | null;
  questions: { id: number; text: string }[];
};

export async function getItemsByPeriod(periodName?: string): Promise<ItemCardData[]> {
  const rows = await prisma.item.findMany({
    where: periodName ? { thinker: { is: { period: periodName } } } : undefined,
    orderBy: { number: "asc" },
    include: {
      thinker: { select: { name: true, dates: true, period: true } },
      questions: { include: { question: { select: { id: true, text: true } } } },
    },
  });
  return rows.map((row) => ({
    id: row.id, number: row.number, title: row.canonicalTitle, thesis: row.editorialThesis,
    authorSection: row.authorSection, thinker: row.thinker,
    questions: row.questions.map((question) => question.question),
  }));
}

export async function getItemFull(number: number) {
  const item = await prisma.item.findUnique({
    where: { number },
    include: {
      thinker: true,
      questions: { include: { question: { select: { id: true, text: true } } } },
      concepts: { include: { concept: true } },
      crossRefsFrom: { include: { toItem: { select: { number: true, canonicalTitle: true, authorSection: true } } }, orderBy: { kind: "asc" } },
      crossRefsTo: { include: { fromItem: { select: { number: true, canonicalTitle: true, authorSection: true } } } },
    },
  });
  if (!item) return null;
  return {
    id: item.id, number: item.number, title: item.canonicalTitle, authorSection: item.authorSection,
    bookPage: item.bookPage, pdfPage: item.pdfPage, displayTitle: item.displayTitle,
    editorialProblem: item.editorialProblem, editorialThesis: item.editorialThesis,
    editorialExcerpt: item.editorialExcerpt, editorialExcerptSource: item.editorialExcerptSource,
    editorialStatus: item.editorialStatus, thinker: item.thinker,
    questions: item.questions.map((question) => question.question), concepts: item.concepts.map((concept) => concept.concept),
    crossRefs: item.crossRefsFrom.map((ref) => ({ kind: ref.kind, note: ref.note, item: ref.toItem })),
    backRefs: item.crossRefsTo.map((ref) => ({ kind: ref.kind, note: ref.note, item: ref.fromItem })),
  };
}

export async function getQuestionsWithCounts() {
  const rows = await prisma.question.findMany({ orderBy: { id: "asc" }, include: { _count: { select: { items: true } } } });
  return rows.map((question) => ({ id: question.id, text: question.text, area: question.area, count: question._count.items }));
}

export async function getQuestionWithItems(id: number) {
  const question = await prisma.question.findUnique({
    where: { id }, include: { items: { include: { item: { include: { thinker: { select: { name: true, dates: true, period: true } } } } } } },
  });
  if (!question) return null;
  const items: ItemCardData[] = question.items.map((entry) => entry.item).sort((a, b) => a.number - b.number).map((item) => ({
    id: item.id, number: item.number, title: item.canonicalTitle, thesis: item.editorialThesis,
    authorSection: item.authorSection, thinker: item.thinker, questions: [{ id: question.id, text: question.text }],
  }));
  return { id: question.id, text: question.text, area: question.area, items };
}

export async function getItemsLite() {
  const rows = await prisma.item.findMany({
    orderBy: { number: "asc" },
    select: { number: true, canonicalTitle: true, authorSection: true, editorialProblem: true, editorialThesis: true, questions: { select: { questionId: true } } },
  });
  return rows.map((row) => ({
    number: row.number, title: row.canonicalTitle, problem: row.editorialProblem, thesis: row.editorialThesis,
    thinker: row.authorSection, dates: "", questions: row.questions.map((question) => question.questionId),
  }));
}

export async function getReadNumbers(userId: string) {
  const reads = await prisma.readItem.findMany({ where: { userId }, select: { item: { select: { number: true } } } });
  return new Set(reads.map((read) => read.item.number));
}

export async function getInitialItemState(userId: string, itemNumber: number) {
  const item = await prisma.item.findUnique({ where: { number: itemNumber }, select: { id: true } });
  if (!item) return { favorito: false, refletir: false, lido: false };
  const [bookmarks, read] = await Promise.all([
    prisma.bookmark.findMany({ where: { userId, itemId: item.id }, select: { type: true } }),
    prisma.readItem.findFirst({ where: { userId, itemId: item.id }, select: { id: true } }),
  ]);
  return { favorito: bookmarks.some((bookmark) => bookmark.type === "favorito"), refletir: bookmarks.some((bookmark) => bookmark.type === "refletir"), lido: !!read };
}

export async function getNeighbor(number: number) {
  const item = await prisma.item.findFirst({ where: { number }, select: { number: true, canonicalTitle: true } });
  return item && { number: item.number, title: item.canonicalTitle };
}

export async function getTotalItems() { return prisma.item.count(); }
