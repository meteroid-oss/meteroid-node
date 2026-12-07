// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Why a code is refused: `not_found` no live coupon has it; `ambiguous` several match it, none
 * exactly; `not_redeemable` not now (see `reason`); `already_redeemed` the customer already
 * redeemed it, or had its offer; `already_applied` its offer is already the subscription's;
 * `not_eligible` the customer is outside its eligibility; `not_applicable` not for this
 * purchase (see `reason`).
 */
export const CouponRefusalCode = {
  NotFound: "not_found",
  Ambiguous: "ambiguous",
  NotRedeemable: "not_redeemable",
  AlreadyRedeemed: "already_redeemed",
  AlreadyApplied: "already_applied",
  NotEligible: "not_eligible",
  NotApplicable: "not_applicable",
} as const;
export type CouponRefusalCode =
  | (typeof CouponRefusalCode)[keyof typeof CouponRefusalCode]
  | (string & {});

/** Converts `CouponRefusalCode` values from (`parse`) and to (`serialize`) their JSON form. */
export const CouponRefusalCodeSerializer = {
  parse(json: any, path = "$"): CouponRefusalCode {
    return decodeString(json, path);
  },

  serialize(value: CouponRefusalCode): any {
    return value;
  },
};
