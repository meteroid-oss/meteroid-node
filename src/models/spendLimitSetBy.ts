// this file is @generated
import { decodeString } from "../decode.js";
/** Who set the limit: you, or the customer (from the portal, or you on their behalf). */
export const SpendLimitSetBy = {
  Tenant: "tenant",
  Customer: "customer",
} as const;
export type SpendLimitSetBy =
  | (typeof SpendLimitSetBy)[keyof typeof SpendLimitSetBy]
  | (string & {});

/** Converts `SpendLimitSetBy` values from (`parse`) and to (`serialize`) their JSON form. */
export const SpendLimitSetBySerializer = {
  parse(json: any, path = "$"): SpendLimitSetBy {
    return decodeString(json, path);
  },

  serialize(value: SpendLimitSetBy): any {
    return value;
  },
};
