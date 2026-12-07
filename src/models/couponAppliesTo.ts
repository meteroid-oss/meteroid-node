// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodeString } from "../decode.js";
/**
 * What a coupon may be redeemed with. Neither plans nor add-ons: anything. Scoped to add-ons
 * only, it discounts their lines alone. A coupon giving an offer is scoped to plans only.
 */
export interface CouponAppliesTo {
  /** By code (id or code on input). */
  addOns?: string[] | undefined;
  /** By code (id or code on input). */
  plans?: string[] | undefined;
}

/** Converts `CouponAppliesTo` values from (`parse`) and to (`serialize`) their JSON form. */
export const CouponAppliesToSerializer = {
  parse(json: any, path = "$"): CouponAppliesTo {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_ons", "plans"]),
      addOns:
        json["add_ons"] != null
          ? decodeList(
              json["add_ons"],
              path,
              "add_ons",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      plans:
        json["plans"] != null
          ? decodeList(json["plans"], path, "plans", (item: any, p: string, i: number) =>
              decodeString(item, p, i)
            )
          : undefined,
    };
  },

  serialize(value: CouponAppliesTo): any {
    return {
      ...extraProperties(value, ["addOns", "plans"]),
      add_ons: value.addOns,
      plans: value.plans,
    };
  },
};
