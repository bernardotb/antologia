import { assertCanonicalItems } from "../src/data/canonical/validate";

const result = assertCanonicalItems();
console.log(`Corpus canônico válido: ${result.count} itens (1–200).`);
