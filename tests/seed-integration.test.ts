import assert from "node:assert/strict";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
 try {
  assert.equal(await prisma.item.count(), 200);
  for (const [number, title] of [[1, "O princípio é a água (Tales)"], [63, "A vontade humana é serva de Deus ou de Satanás"], [64, "Elogio da douta ignorância"], [100, "O Homem = animal + racional"], [150, "A primazia do povo alemão"], [200, "Quando a ciência produz não senso"]] as const) {
    const item = await prisma.item.findUnique({ where: { number } });
    assert.equal(item?.canonicalTitle, title);
  }
  assert.equal((await prisma.item.findUnique({ where: { number: 64 } }))?.editorialThesis, null);
  assert.equal((await prisma.item.findUnique({ where: { number: 200 } }))?.editorialProblem, null);
  console.log("Teste de seed e integração: PASS");
 } finally {
    await prisma.$disconnect();
 }
}

main();
