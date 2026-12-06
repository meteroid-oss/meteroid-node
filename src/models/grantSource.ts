// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where the credit came from. `purchase` covers top-ups and paid credit packs; `adjustment` is
 * returned by a negative or voided invoice; `migrated` is the balance from before credit
 * grants; `overpayment` is money collected above an invoice's amount.
 */
export const GrantSource = {
  Manual: "manual",
  Purchase: "purchase",
  Plan: "plan",
  CreditNote: "credit_note",
  Adjustment: "adjustment",
  Migrated: "migrated",
  Rollover: "rollover",
  Coupon: "coupon",
  Overpayment: "overpayment",
} as const;
export type GrantSource = (typeof GrantSource)[keyof typeof GrantSource] | (string & {});

/** Converts `GrantSource` values from (`parse`) and to (`serialize`) their JSON form. */
export const GrantSourceSerializer = {
  parse(json: any, path = "$"): GrantSource {
    return decodeString(json, path);
  },

  serialize(value: GrantSource): any {
    return value;
  },
};
