// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CouponChargeKind, CouponChargeKindSerializer } from "./couponChargeKind.js";
/** A merge patch of the scope: a list sent replaces it. */
export interface CouponAppliesToPatch {
  /** The add-ons, by id or code; replaces the list. */
  addOns?: string[] | null | undefined;
  /**
   * Sent alone or with `products`, the charges it discounts are what was sent; past
   * redemptions keep theirs.
   */
  chargeKinds?: CouponChargeKind[] | null | undefined;
  /** The plans, by id or code; replaces the list. */
  plans?: string[] | null | undefined;
  /** The products, by id or code; see `charge_kinds`. */
  products?: string[] | null | undefined;
}

/** Converts `CouponAppliesToPatch` values from (`parse`) and to (`serialize`) their JSON form. */
export const CouponAppliesToPatchSerializer = {
  parse(json: any, path = "$"): CouponAppliesToPatch {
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
          : json["add_ons"],
      chargeKinds:
        json["charge_kinds"] != null
          ? decodeList(
              json["charge_kinds"],
              path,
              "charge_kinds",
              (item: any, p: string, i: number) =>
                CouponChargeKindSerializer.parse(item, decodePath(p, i))
            )
          : json["charge_kinds"],
      plans:
        json["plans"] != null
          ? decodeList(json["plans"], path, "plans", (item: any, p: string, i: number) =>
              decodeString(item, p, i)
            )
          : json["plans"],
      products:
        json["products"] != null
          ? decodeList(
              json["products"],
              path,
              "products",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : json["products"],
    };
  },

  serialize(value: CouponAppliesToPatch): any {
    return {
      ...extraProperties(value, ["addOns", "chargeKinds", "plans", "products"]),
      add_ons: value.addOns,
      charge_kinds:
        value.chargeKinds != null
          ? value.chargeKinds.map((item: any) =>
              CouponChargeKindSerializer.serialize(item)
            )
          : value.chargeKinds,
      plans: value.plans,
      products: value.products,
    };
  },
};
