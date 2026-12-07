// this file is @generated
import { extraProperties, isJsonObject } from "../json.js";
import {
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type DiscountValue, DiscountValueSerializer } from "./discountValue.js";
import { type CatalogRefInput, CatalogRefInputSerializer } from "./catalogRefInput.js";

export interface PhaseDiscountInput {
  /** Only these add-ons' lines, by code or id (or as read); the whole invoice when left out. */
  addOns?: (string | CatalogRefInput)[] | undefined;
  discount: DiscountValue;
  /** 1 to 120, shorter than the phase; the whole phase when left out. */
  months?: number | null | undefined;
  /** `discount`: names this variant of `PhasePromotionInput`. */
  type: "discount";
}

/** Converts `PhaseDiscountInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhaseDiscountInputSerializer = {
  parse(json: any, path = "$"): PhaseDiscountInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_ons", "discount", "months", "type"]),
      addOns:
        json["add_ons"] != null
          ? decodeList(
              json["add_ons"],
              path,
              "add_ons",
              (item: any, p: string, i: number) =>
                isJsonObject(item)
                  ? CatalogRefInputSerializer.parse(item, decodePath(p, i))
                  : item
            )
          : undefined,
      discount: DiscountValueSerializer.parse(
        json["discount"],
        decodePath(path, "discount")
      ),
      months:
        json["months"] != null
          ? decodeInteger(json["months"], path, "months")
          : json["months"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "discount")
          : "discount",
    };
  },

  serialize(value: PhaseDiscountInput): any {
    return {
      ...extraProperties(value, ["addOns", "discount", "months", "type"]),
      add_ons:
        value.addOns != null
          ? value.addOns.map((item: any) =>
              isJsonObject(item) ? CatalogRefInputSerializer.serialize(item) : item
            )
          : undefined,
      discount: DiscountValueSerializer.serialize(value.discount),
      months: value.months,
      type: value.type ?? "discount",
    };
  },
};
