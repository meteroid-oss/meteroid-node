// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What a `not_redeemable` or `not_applicable` refusal is about: `not_yet_valid`, `expired`,
 * `archived` (the coupon or its offer), `disabled`, `limit_reached`; `plan`, `add_ons`,
 * `currency` (credit in another), `no_amount_in` (a fixed amount missing in the currency),
 * `trial` (an offer with a trial on a running subscription), `ends_before` (the subscription
 * ends before its discounts would start).
 */
export const CouponRefusalReason = {
  NotYetValid: "not_yet_valid",
  Expired: "expired",
  Archived: "archived",
  Disabled: "disabled",
  LimitReached: "limit_reached",
  Plan: "plan",
  AddOns: "add_ons",
  Currency: "currency",
  NoAmountIn: "no_amount_in",
  Trial: "trial",
  EndsBefore: "ends_before",
} as const;
export type CouponRefusalReason =
  | (typeof CouponRefusalReason)[keyof typeof CouponRefusalReason]
  | (string & {});

/** Converts `CouponRefusalReason` values from (`parse`) and to (`serialize`) their JSON form. */
export const CouponRefusalReasonSerializer = {
  parse(json: any, path = "$"): CouponRefusalReason {
    return decodeString(json, path);
  },

  serialize(value: CouponRefusalReason): any {
    return value;
  },
};
