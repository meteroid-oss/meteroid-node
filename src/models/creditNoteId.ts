// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `crn_` and base62. */
export type CreditNoteId = string;

/** Converts `CreditNoteId` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditNoteIdSerializer = {
  parse(json: any, path = "$"): CreditNoteId {
    return decodeString(json, path);
  },

  serialize(value: CreditNoteId): any {
    return value;
  },
};
