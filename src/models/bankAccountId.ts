// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `ba_` and base62. */
export type BankAccountId = string;

/** Converts `BankAccountId` values from (`parse`) and to (`serialize`) their JSON form. */
export const BankAccountIdSerializer = {
  parse(json: any, path = "$"): BankAccountId {
    return decodeString(json, path);
  },

  serialize(value: BankAccountId): any {
    return value;
  },
};
