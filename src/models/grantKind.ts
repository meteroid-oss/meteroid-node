// this file is @generated
import { decodeString } from "../decode.js";
/**
 * The group a grant is shown in: `included` (credit a plan includes, renewed with it),
 * `prepaid` (credit bought), `bonus` (credit given) or `account_balance` (the customer's money
 * that pays any invoice: credit notes, returned invoices, the balance from before grants).
 */
export const GrantKind = {
  Included: "included",
  Prepaid: "prepaid",
  Bonus: "bonus",
  AccountBalance: "account_balance",
} as const;
export type GrantKind = (typeof GrantKind)[keyof typeof GrantKind] | (string & {});

/** Converts `GrantKind` values from (`parse`) and to (`serialize`) their JSON form. */
export const GrantKindSerializer = {
  parse(json: any, path = "$"): GrantKind {
    return decodeString(json, path);
  },

  serialize(value: GrantKind): any {
    return value;
  },
};
