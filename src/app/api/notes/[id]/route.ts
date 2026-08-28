import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type Params = { params: { id: string } };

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

export async function PATCH(req: Request, { params }: Params) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }
  const existing = await prisma.note.findUnique({ where: { id: params.id } });
  if (!existing || existing.userId !== session.user.id) {
    return NextResponse.json({ error: "Nota não encontrada." }, { status: 404 });
  }

  try {
    const body = await req.json().catch(() => null);
    const data: {
      title?: string;
      content?: string;
      tags?: string;
      itemId?: number | null;
    } = {};

    if (typeof body?.title === "string" && body.title.trim()) data.title = body.title.trim();
    if (typeof body?.content === "string") data.content = body.content;
    if (Array.isArray(body?.tags)) {
      data.tags = body.tags.filter((t: unknown) => typeof t === "string").slice(0, 8).join(",");
    }
    if ("itemNumber" in (body ?? {})) {
      if (body.itemNumber === null) {
        data.itemId = null;
      } else if (typeof body.itemNumber === "number") {
        const item = await prisma.item.findUnique({
          where: { number: body.itemNumber },
          select: { id: true },
        });
        data.itemId = item?.id ?? null;
      }
    }

    const note = await prisma.note.update({
      where: { id: params.id },
      data,
      include: { item: { select: { number: true, canonicalTitle: true, authorSection: true } } },
    });
    return NextResponse.json({ note: serialize(note) });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Não foi possível salvar a nota." }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: Params) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }
  const existing = await prisma.note.findUnique({ where: { id: params.id } });
  if (!existing || existing.userId !== session.user.id) {
    return NextResponse.json({ error: "Nota não encontrada." }, { status: 404 });
  }
  await prisma.note.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
