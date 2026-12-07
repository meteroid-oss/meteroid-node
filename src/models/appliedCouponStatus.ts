// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a code's redemption stands: `active` it discounts, or the grants of its offer run or
 * are to come; `ended` its discount is over or was ended, or every grant of its offer ended;
 * `withdrawn` its subscription never started.
 */
export const AppliedCouponStatus = {
  Active: "active",
  Ended: "ended",
  Withdrawn: "withdrawn",
} as const;
export type AppliedCouponStatus =
  | (typeof AppliedCouponStatus)[keyof typeof AppliedCouponStatus]
  | (string & {});

/** Converts `AppliedCouponStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const AppliedCouponStatusSerializer = {
  parse(json: any, path = "$"): AppliedCouponStatus {
    return decodeString(json, path);
  },

  serialize(value: AppliedCouponStatus): any {
    return value;
  },
};
