// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type AddOnEnd, AddOnEndSerializer } from "./addOnEnd.js";
import { type AddOnRef, AddOnRefSerializer } from "./addOnRef.js";
import { type OfferGrantId, OfferGrantIdSerializer } from "./offerGrantId.js";
import { type OfferGrantWindow, OfferGrantWindowSerializer } from "./offerGrantWindow.js";
/** An add-on given free for the window. */
export interface OfferAddOnGrant {
  addOn: AddOnRef;
  atEnd: AddOnEnd;
  id: OfferGrantId;
  quantity: number;
  /** `add_on`: names this variant of `OfferGrant`. */
  type: "add_on";
  window: OfferGrantWindow;
}

/** Converts `OfferAddOnGrant` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferAddOnGrantSerializer = {
  parse(json: any, path = "$"): OfferAddOnGrant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_on", "at_end", "id", "quantity", "type", "window"]),
      addOn: AddOnRefSerializer.parse(json["add_on"], decodePath(path, "add_on")),
      atEnd: AddOnEndSerializer.parse(json["at_end"], decodePath(path, "at_end")),
      id: OfferGrantIdSerializer.parse(json["id"], decodePath(path, "id")),
      quantity: decodeInteger(json["quantity"], path, "quantity"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "add_on")
          : "add_on",
      window: OfferGrantWindowSerializer.parse(
        json["window"],
        decodePath(path, "window")
      ),
    };
  },

  serialize(value: OfferAddOnGrant): any {
    return {
      ...extraProperties(value, ["addOn", "atEnd", "id", "quantity", "type", "window"]),
      add_on: AddOnRefSerializer.serialize(value.addOn),
      at_end: AddOnEndSerializer.serialize(value.atEnd),
      id: OfferGrantIdSerializer.serialize(value.id),
      quantity: value.quantity,
      type: value.type ?? "add_on",
      window: OfferGrantWindowSerializer.serialize(value.window),
    };
  },
};
