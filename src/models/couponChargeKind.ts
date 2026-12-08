// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What a charge bills for, as the plan editor names it: a fixed fee (every period or once),
 * seats, usage (its levels and included amounts too), or a credit pack.
 */
export const CouponChargeKind = {
  Fixed: "fixed",
  Seats: "seats",
  Usage: "usage",
  Credit: "credit",
} as const;
export type CouponChargeKind =
  | (typeof CouponChargeKind)[keyof typeof CouponChargeKind]
  | (string & {});

/** Converts `CouponChargeKind` values from (`parse`) and to (`serialize`) their JSON form. */
export const CouponChargeKindSerializer = {
  parse(json: any, path = "$"): CouponChargeKind {
    return decodeString(json, path);
  },

  serialize(value: CouponChargeKind): any {
    return value;
  },
};
