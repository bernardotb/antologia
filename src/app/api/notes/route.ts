import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function serialize(note: {
  id: string;
  title: string;
  content: string;
  tags: string;
  itemId: number | null;
  createdAt: Date;
  updatedAt: Date;
  item?: { number: number; canonicalTitle: string; authorSection: string } | null;
}) {
  return {
    id: note.id,
    title: note.title,
    content: note.content,
    tags: note.tags ? note.tags.split(",").filter(Boolean) : [],
    itemId: note.itemId,
    itemNumber: note.item?.number ?? null,
    itemTitle: note.item?.canonicalTitle ?? null,
    thinkerName: note.item?.authorSection ?? null,
    createdAt: note.createdAt.toISOString(),
    updatedAt: note.updatedAt.toISOString(),
  };
}

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const itemParam = searchParams.get("item");

  let itemId: number | undefined;
  if (itemParam) {
    const number = parseInt(itemParam, 10);
    if (!Number.isNaN(number)) {
      const item = await prisma.item.findUnique({ where: { number }, select: { id: true } });
      itemId = item?.id;
    }
  }

  const notes = await prisma.note.findMany({
    where: { userId: session.user.id, ...(itemId ? { itemId } : {}) },
    orderBy: { updatedAt: "desc" },
    include: { item: { select: { number: true, canonicalTitle: true, authorSection: true } } },
  });

  return NextResponse.json({ notes: notes.map(serialize) });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }
  try {
    const body = await req.json().catch(() => null);
    const title = typeof body?.title === "string" ? body.title.trim() : "";
    const content = typeof body?.content === "string" ? body.content : "";
    const tags = Array.isArray(body?.tags)
      ? body.tags.filter((t: unknown) => typeof t === "string").slice(0, 8)
      : [];

    if (!title) {
      return NextResponse.json({ error: "A nota precisa de um título." }, { status: 400 });
    }

    let itemId: number | null = null;
    if (typeof body?.itemNumber === "number") {
      const item = await prisma.item.findUnique({
        where: { number: body.itemNumber },
        select: { id: true },
      });
      itemId = item?.id ?? null;
    }

    const note = await prisma.note.create({
      data: {
        userId: session.user.id,
        itemId,
        title,
        content,
        tags: tags.join(","),
      },
      include: { item: { select: { number: true, canonicalTitle: true, authorSection: true } } },
    });

    return NextResponse.json({ note: serialize(note) }, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Não foi possível criar a nota." }, { status: 500 });
  }
}
