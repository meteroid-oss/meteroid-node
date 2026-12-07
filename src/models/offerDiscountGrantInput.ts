// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type DiscountValue, DiscountValueSerializer } from "./discountValue.js";
import {
  type OfferGrantWindowInput,
  OfferGrantWindowInputSerializer,
} from "./offerGrantWindowInput.js";
/** A discount on each invoice in its window, as written. */
export interface OfferDiscountGrantInput {
  /** Only these add-ons' lines, by code or id; the whole invoice when left out. */
  addOns?: string[] | undefined;
  discount: DiscountValue;
  /** `discount`: names this variant of `OfferGrantInput`. */
  type: "discount";
  window: OfferGrantWindowInput;
}

/** Converts `OfferDiscountGrantInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferDiscountGrantInputSerializer = {
  parse(json: any, path = "$"): OfferDiscountGrantInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_ons", "discount", "type", "window"]),
      addOns:
        json["add_ons"] != null
          ? decodeList(
              json["add_ons"],
              path,
              "add_ons",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      discount: DiscountValueSerializer.parse(
        json["discount"],
        decodePath(path, "discount")
      ),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "discount")
          : "discount",
      window: OfferGrantWindowInputSerializer.parse(
        json["window"],
        decodePath(path, "window")
      ),
    };
  },

  serialize(value: OfferDiscountGrantInput): any {
    return {
      ...extraProperties(value, ["addOns", "discount", "type", "window"]),
      add_ons: value.addOns,
      discount: DiscountValueSerializer.serialize(value.discount),
      type: value.type ?? "discount",
      window: OfferGrantWindowInputSerializer.serialize(value.window),
    };
  },
};
