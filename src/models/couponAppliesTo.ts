// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CouponChargeKind, CouponChargeKindSerializer } from "./couponChargeKind.js";
/**
 * What a coupon may be redeemed with, and the charges it discounts. Neither plans nor add-ons:
 * anything. Scoped to add-ons only, it discounts their lines alone. A coupon giving an offer is
 * scoped to plans only.
 */
export interface CouponAppliesTo {
  /** By code (id or code on input). */
  addOns?: string[] | undefined;
  /**
   * The kinds of charge alone its discount takes off ("fixed fees only"); neither these nor
   * `products`: every charge. Not with `products`.
   */
  chargeKinds?: CouponChargeKind[] | undefined;
  /** By code (id or code on input). */
  plans?: string[] | undefined;
  /**
   * The products whose charges alone its discount takes off, by code (id or code on input).
   * Not with `charge_kinds`.
   */
  products?: string[] | undefined;
}

/** Converts `CouponAppliesTo` values from (`parse`) and to (`serialize`) their JSON form. */
export const CouponAppliesToSerializer = {
  parse(json: any, path = "$"): CouponAppliesTo {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_ons", "charge_kinds", "plans", "products"]),
      addOns:
        json["add_ons"] != null
          ? decodeList(
              json["add_ons"],
              path,
              "add_ons",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      chargeKinds:
        json["charge_kinds"] != null
          ? decodeList(
              json["charge_kinds"],
              path,
              "charge_kinds",
              (item: any, p: string, i: number) =>
                CouponChargeKindSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      plans:
        json["plans"] != null
          ? decodeList(json["plans"], path, "plans", (item: any, p: string, i: number) =>
              decodeString(item, p, i)
            )
          : undefined,
      products:
        json["products"] != null
          ? decodeList(
              json["products"],
              path,
              "products",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
    };
  },

  serialize(value: CouponAppliesTo): any {
    return {
      ...extraProperties(value, ["addOns", "chargeKinds", "plans", "products"]),
      add_ons: value.addOns,
      charge_kinds:
        value.chargeKinds != null
          ? value.chargeKinds.map((item: any) =>
              CouponChargeKindSerializer.serialize(item)
            )
          : undefined,
      plans: value.plans,
      products: value.products,
    };
  },
};
