// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CouponDiscount, CouponDiscountSerializer } from "./couponDiscount.js";
import { type PlanId, PlanIdSerializer } from "./planId.js";

export interface UpdateCouponRequest {
  /** Makes it last forever instead of a number of months. Not with `duration_months`. */
  clearDurationMonths?: boolean | undefined;
  description?: string | null | undefined;
  discount?: CouponDiscount | null | undefined;
  /**
   * 1 to 120: applies to billing periods starting within this many months of the first paid
   * period (see `Coupon.duration_months`). Not on a coupon counting invoices or a credit.
   * Existing redemptions keep the months they were made with.
   */
  durationMonths?: number | null | undefined;
  planIds?: PlanId[] | null | undefined;
}

/** Converts `UpdateCouponRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateCouponRequestSerializer = {
  parse(json: any, path = "$"): UpdateCouponRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "clear_duration_months",
        "description",
        "discount",
        "duration_months",
        "plan_ids",
      ]),
      clearDurationMonths:
        json["clear_duration_months"] != null
          ? decodeBoolean(json["clear_duration_months"], path, "clear_duration_months")
          : undefined,
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      discount:
        json["discount"] != null
          ? CouponDiscountSerializer.parse(json["discount"], decodePath(path, "discount"))
          : json["discount"],
      durationMonths:
        json["duration_months"] != null
          ? decodeInteger(json["duration_months"], path, "duration_months")
          : json["duration_months"],
      planIds:
        json["plan_ids"] != null
          ? decodeList(
              json["plan_ids"],
              path,
              "plan_ids",
              (item: any, p: string, i: number) =>
                PlanIdSerializer.parse(item, decodePath(p, i))
            )
          : json["plan_ids"],
    };
  },

  serialize(value: UpdateCouponRequest): any {
    return {
      ...extraProperties(value, [
        "clearDurationMonths",
        "description",
        "discount",
        "durationMonths",
        "planIds",
      ]),
      clear_duration_months: value.clearDurationMonths,
      description: value.description,
      discount:
        value.discount != null
          ? CouponDiscountSerializer.serialize(value.discount)
          : value.discount,
      duration_months: value.durationMonths,
      plan_ids:
        value.planIds != null
          ? value.planIds.map((item: any) => PlanIdSerializer.serialize(item))
          : value.planIds,
    };
  },
};
