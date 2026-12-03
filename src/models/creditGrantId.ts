// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `cgr_` and base62. */
export type CreditGrantId = string;

/** Converts `CreditGrantId` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditGrantIdSerializer = {
  parse(json: any, path = "$"): CreditGrantId {
    return decodeString(json, path);
  },

  serialize(value: CreditGrantId): any {
    return value;
  },
};
