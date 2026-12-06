// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type AddOnRef, AddOnRefSerializer } from "./addOnRef.js";
import { type DiscountValue, DiscountValueSerializer } from "./discountValue.js";
import { type OfferGrantId, OfferGrantIdSerializer } from "./offerGrantId.js";
import { type OfferGrantWindow, OfferGrantWindowSerializer } from "./offerGrantWindow.js";
/** A discount on each invoice in its window, on the whole invoice or only on some add-ons' lines. */
export interface OfferDiscountGrant {
  /** Only these add-ons' lines; the whole invoice when empty. */
  addOns: AddOnRef[];
  discount: DiscountValue;
  id: OfferGrantId;
  /** `discount`: names this variant of `OfferGrant`. */
  type: "discount";
  window: OfferGrantWindow;
}

/** Converts `OfferDiscountGrant` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferDiscountGrantSerializer = {
  parse(json: any, path = "$"): OfferDiscountGrant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_ons", "discount", "id", "type", "window"]),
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
      id: OfferGrantIdSerializer.parse(json["id"], decodePath(path, "id")),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "discount")
          : "discount",
      window: OfferGrantWindowSerializer.parse(
        json["window"],
        decodePath(path, "window")
      ),
    };
  },

  serialize(value: OfferDiscountGrant): any {
    return {
      ...extraProperties(value, ["addOns", "discount", "id", "type", "window"]),
      add_ons: value.addOns.map((item: any) => AddOnRefSerializer.serialize(item)),
      discount: DiscountValueSerializer.serialize(value.discount),
      id: OfferGrantIdSerializer.serialize(value.id),
      type: value.type ?? "discount",
      window: OfferGrantWindowSerializer.serialize(value.window),
    };
  },
};
