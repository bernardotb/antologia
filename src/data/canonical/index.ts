import { canonicalItems, type CanonicalItem } from "../../../canonical-items-1-200";

export { canonicalItems, type CanonicalItem };
export { assertCanonicalItems, validateCanonicalItems, type CanonicalValidation } from "./validate";

export const CANONICAL_ITEM_COUNT = 200;
export const CANONICAL_SOURCE = {
  work: "Antologia Ilustrada de Filosofia",
  author: "Ubaldo Nicola",
  googleDriveId: "17u557WvrbUiZkACT5dNm2HcfVeRzBzsT",
} as const;
