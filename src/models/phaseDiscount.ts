// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AddOnRef, AddOnRefSerializer } from "./addOnRef.js";
import { type DiscountValue, DiscountValueSerializer } from "./discountValue.js";

export interface PhaseDiscount {
  /** Only these add-ons' lines; the whole invoice when empty. */
  addOns: AddOnRef[];
  discount: DiscountValue;
  /** Absent: the whole phase. */
  months?: number | undefined;
  /** `discount`: names this variant of `PhasePromotion`. */
  type: "discount";
}

/** Converts `PhaseDiscount` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhaseDiscountSerializer = {
  parse(json: any, path = "$"): PhaseDiscount {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_ons", "discount", "months", "type"]),
      addOns: decodeList(
        json["add_ons"],
        path,
        "add_ons",
        (item: any, p: string, i: number) =>
          AddOnRefSerializer.parse(item, decodePath(p, i))
      ),
      discount: DiscountValueSerializer.parse(
        json["discount"],
        decodePath(path, "discount")
      ),
      months:
        json["months"] != null
          ? decodeInteger(json["months"], path, "months")
          : undefined,
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "discount")
          : "discount",
    };
  },

  serialize(value: PhaseDiscount): any {
    return {
      ...extraProperties(value, ["addOns", "discount", "months", "type"]),
      add_ons: value.addOns.map((item: any) => AddOnRefSerializer.serialize(item)),
      discount: DiscountValueSerializer.serialize(value.discount),
      months: value.months,
      type: value.type ?? "discount",
    };
  },
};
