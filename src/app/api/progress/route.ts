import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// Alternar (toggle) o estado de "lido" de um item.
export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }
  try {
    const body = await req.json().catch(() => null);
    const itemNumber = body?.itemNumber;
    if (typeof itemNumber !== "number") {
      return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
    }
    const item = await prisma.item.findUnique({
      where: { number: itemNumber },
      select: { id: true },
    });
    if (!item) {
      return NextResponse.json({ error: "Item não encontrado." }, { status: 404 });
    }

    const existing = await prisma.readItem.findUnique({
      where: { userId_itemId: { userId: session.user.id, itemId: item.id } },
    });

    if (existing) {
      await prisma.readItem.delete({ where: { id: existing.id } });
      return NextResponse.json({ read: false });
    }
    await prisma.readItem.create({
      data: { userId: session.user.id, itemId: item.id },
    });
    return NextResponse.json({ read: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Não foi possível atualizar o progresso." },
      { status: 500 },
    );
  }
}
