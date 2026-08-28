import assert from "node:assert/strict";
import { canonicalItems } from "../src/data/canonical";
import { assertCanonicalItems } from "../src/data/canonical/validate";

assert.deepEqual(assertCanonicalItems(), {
  count: 200,
  duplicates: [],
  missingNumbers: [],
  invalidTitles: [],
  invalidPages: [],
});

for (const [number, authorSection, canonicalTitle] of [
  [1, "Tales", "O princípio é a água (Tales)"],
  [63, "Lutero", "A vontade humana é serva de Deus ou de Satanás"],
  [64, "Nicolau de Cusa", "Elogio da douta ignorância"],
  [100, "Hobbes", "O Homem = animal + racional"],
  [150, "Fichte", "A primazia do povo alemão"],
  [200, "Husserl", "Quando a ciência produz não senso"],
] as const) {
  const item = canonicalItems.find((candidate) => candidate.number === number);
  assert.ok(item, `item ${number} ausente`);
  assert.equal(item.authorSection, authorSection);
  assert.equal(item.canonicalTitle, canonicalTitle);
}

console.log("Testes do corpus canônico: PASS");
