import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { BOOKMARK_TYPES, type BookmarkType } from "@/lib/utils";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }
  const bookmarks = await prisma.bookmark.findMany({
    where: { userId: session.user.id },
    orderBy: { item: { number: "asc" } },
    include: {
      item: {
        select: {
          number: true,
          canonicalTitle: true,
          editorialThesis: true,
          authorSection: true,
        },
      },
    },
  });
  return NextResponse.json({
    bookmarks: bookmarks.map((b) => ({ id: b.id, type: b.type, item: {
      number: b.item.number, title: b.item.canonicalTitle, thesis: b.item.editorialThesis ?? "",
      thinker: { name: b.item.authorSection, dates: "", period: "" },
    } })),
  });
}

// Alternar (toggle) um marcador: cria se não existir, remove se existir.
export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }
  try {
    const body = await req.json().catch(() => null);
    const itemNumber = body?.itemNumber;
    const type = body?.type;
    if (typeof itemNumber !== "number" || !BOOKMARK_TYPES.includes(type)) {
      return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
    }
    const item = await prisma.item.findUnique({
      where: { number: itemNumber },
      select: { id: true },
    });
    if (!item) {
      return NextResponse.json({ error: "Item não encontrado." }, { status: 404 });
    }

    const existing = await prisma.bookmark.findUnique({
      where: { userId_itemId_type: { userId: session.user.id, itemId: item.id, type } },
    });

    if (existing) {
      await prisma.bookmark.delete({ where: { id: existing.id } });
      return NextResponse.json({ active: false });
    }
    await prisma.bookmark.create({
      data: { userId: session.user.id, itemId: item.id, type: type as BookmarkType },
    });
    return NextResponse.json({ active: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Não foi possível atualizar o marcador." },
      { status: 500 },
    );
  }
}
