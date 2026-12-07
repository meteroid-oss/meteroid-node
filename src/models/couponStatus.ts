// this file is @generated
import { decodeString } from "../decode.js";
/**
 * A coupon's state as a list filters it: `active`, redeemable (not disabled, expired, used up
 * or archived); `inactive`, disabled, expired or used up but not archived; `archived`.
 */
export const CouponStatus = {
  Active: "active",
  Inactive: "inactive",
  Archived: "archived",
} as const;
export type CouponStatus = (typeof CouponStatus)[keyof typeof CouponStatus];

/** Converts `CouponStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const CouponStatusSerializer = {
  parse(json: any, path = "$"): CouponStatus {
    return decodeString(json, path) as CouponStatus;
  },

  serialize(value: CouponStatus | (string & {})): any {
    return value;
  },
};
