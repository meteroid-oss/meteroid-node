// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `quo_` and base62. */
export type QuoteId = string;

/** Converts `QuoteId` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteIdSerializer = {
  parse(json: any, path = "$"): QuoteId {
    return decodeString(json, path);
  },

  serialize(value: QuoteId): any {
    return value;
  },
};
