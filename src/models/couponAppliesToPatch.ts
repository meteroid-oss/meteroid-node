// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodeString } from "../decode.js";
/** A merge patch of the scope: a list sent replaces it. */
export interface CouponAppliesToPatch {
  /** The add-ons, by id or code; replaces the list. */
  addOns?: string[] | null | undefined;
  /** The plans, by id or code; replaces the list. */
  plans?: string[] | null | undefined;
}

/** Converts `CouponAppliesToPatch` values from (`parse`) and to (`serialize`) their JSON form. */
export const CouponAppliesToPatchSerializer = {
  parse(json: any, path = "$"): CouponAppliesToPatch {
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
          : json["add_ons"],
      plans:
        json["plans"] != null
          ? decodeList(json["plans"], path, "plans", (item: any, p: string, i: number) =>
              decodeString(item, p, i)
            )
          : json["plans"],
    };
  },

  serialize(value: CouponAppliesToPatch): any {
    return {
      ...extraProperties(value, ["addOns", "plans"]),
      add_ons: value.addOns,
      plans: value.plans,
    };
  },
};
