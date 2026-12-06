// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeList, decodeObject, decodePath } from "../decode.js";
import { type CouponRef, CouponRefSerializer } from "./couponRef.js";
import { type PlanRef, PlanRefSerializer } from "./planRef.js";
/**
 * What gives the offer: the plans naming it as their start offer, the coupons whose code gives
 * it; and how many subscriptions were given it.
 */
export interface OfferUsedBy {
  coupons: CouponRef[];
  plans: PlanRef[];
  /** Subscriptions given it, those that never started aside. */
  subscriptions: number;
}

/** Converts `OfferUsedBy` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferUsedBySerializer = {
  parse(json: any, path = "$"): OfferUsedBy {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["coupons", "plans", "subscriptions"]),
      coupons: decodeList(
        json["coupons"],
        path,
        "coupons",
        (item: any, p: string, i: number) =>
          CouponRefSerializer.parse(item, decodePath(p, i))
      ),
      plans: decodeList(json["plans"], path, "plans", (item: any, p: string, i: number) =>
        PlanRefSerializer.parse(item, decodePath(p, i))
      ),
      subscriptions: decodeInteger(json["subscriptions"], path, "subscriptions"),
    };
  },

  serialize(value: OfferUsedBy): any {
    return {
      ...extraProperties(value, ["coupons", "plans", "subscriptions"]),
      coupons: value.coupons.map((item: any) => CouponRefSerializer.serialize(item)),
      plans: value.plans.map((item: any) => PlanRefSerializer.serialize(item)),
      subscriptions: value.subscriptions,
    };
  },
};
