import { CANONICAL_ITEM_COUNT, canonicalItems, type CanonicalItem } from "./index";

export type CanonicalValidation = {
  count: number;
  duplicates: number[];
  missingNumbers: number[];
  invalidTitles: number[];
  invalidPages: number[];
};

export function validateCanonicalItems(items: CanonicalItem[] = canonicalItems): CanonicalValidation {
  const numbers = items.map((item) => item.number);
  const seen = new Set<number>();
  const duplicates = numbers.filter((number) => (seen.has(number) ? true : !seen.add(number)));
  const missingNumbers = Array.from({ length: CANONICAL_ITEM_COUNT }, (_, index) => index + 1)
    .filter((number) => !seen.has(number));
  const invalidTitles = items
    .filter((item) => !item.canonicalTitle.trim() || !item.authorSection.trim())
    .map((item) => item.number);
  const invalidPages = items
    .filter((item) => !Number.isInteger(item.bookPage) || item.bookPage <= 0 || !Number.isInteger(item.pdfPage) || item.pdfPage <= 0)
    .map((item) => item.number);

  return { count: items.length, duplicates, missingNumbers, invalidTitles, invalidPages };
}

export function assertCanonicalItems(items: CanonicalItem[] = canonicalItems) {
  const result = validateCanonicalItems(items);
  if (
    result.count !== CANONICAL_ITEM_COUNT ||
    result.duplicates.length ||
    result.missingNumbers.length ||
    result.invalidTitles.length ||
    result.invalidPages.length
  ) {
    throw new Error(`Corpus canônico inválido: ${JSON.stringify(result)}`);
  }
  return result;
}
