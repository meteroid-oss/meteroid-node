// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type AddOnEndInput, AddOnEndInputSerializer } from "./addOnEndInput.js";
import {
  type OfferGrantWindowInput,
  OfferGrantWindowInputSerializer,
} from "./offerGrantWindowInput.js";
/** An add-on given free for the window, as written. */
export interface OfferAddOnGrantInput {
  /** The add-on, by code or id. */
  addOn: string;
  /** `remove` when left out; `keep` stays at its catalog price (`price` is not taken here). */
  atEnd?: AddOnEndInput | undefined;
  /** 1 when left out. */
  quantity?: number | undefined;
  /** `add_on`: names this variant of `OfferGrantInput`. */
  type: "add_on";
  window: OfferGrantWindowInput;
}

/** Converts `OfferAddOnGrantInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferAddOnGrantInputSerializer = {
  parse(json: any, path = "$"): OfferAddOnGrantInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_on", "at_end", "quantity", "type", "window"]),
      addOn: decodeString(json["add_on"], path, "add_on"),
      atEnd:
        json["at_end"] != null
          ? AddOnEndInputSerializer.parse(json["at_end"], decodePath(path, "at_end"))
          : undefined,
      quantity:
        json["quantity"] != null
          ? decodeInteger(json["quantity"], path, "quantity")
          : undefined,
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "add_on")
          : "add_on",
      window: OfferGrantWindowInputSerializer.parse(
        json["window"],
        decodePath(path, "window")
      ),
    };
  },

  serialize(value: OfferAddOnGrantInput): any {
    return {
      ...extraProperties(value, ["addOn", "atEnd", "quantity", "type", "window"]),
      add_on: value.addOn,
      at_end:
        value.atEnd != null ? AddOnEndInputSerializer.serialize(value.atEnd) : undefined,
      quantity: value.quantity,
      type: value.type ?? "add_on",
      window: OfferGrantWindowInputSerializer.serialize(value.window),
    };
  },
};
