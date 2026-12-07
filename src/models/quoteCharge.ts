// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type AddOnRef, AddOnRefSerializer } from "./addOnRef.js";
import { type Charge, ChargeSerializer } from "./charge.js";
import {
  type QuoteChargeOrigin,
  QuoteChargeOriginSerializer,
} from "./quoteChargeOrigin.js";
/** A charge the quote sells, as a plan's charge reads: its one price is the one quoted. */
export interface QuoteCharge extends Charge {
  addOn?: AddOnRef | undefined;
  /** The discount taken off its list price on the document, in percent. */
  discountPercent?: string | undefined;
  origin: QuoteChargeOrigin;
}

/** Converts `QuoteCharge` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteChargeSerializer = {
  parse(json: any, path = "$"): QuoteCharge {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_on",
        "discount_percent",
        "origin",
        "included",
        "name",
        "preset",
        "prices",
        "product",
        "quantity",
        "timing",
      ]),
      ...pickProperties(ChargeSerializer.parse(json, path), [
        "included",
        "name",
        "preset",
        "prices",
        "product",
        "quantity",
        "timing",
      ]),
      addOn:
        json["add_on"] != null
          ? AddOnRefSerializer.parse(json["add_on"], decodePath(path, "add_on"))
          : undefined,
      discountPercent:
        json["discount_percent"] != null
          ? decodeString(json["discount_percent"], path, "discount_percent")
          : undefined,
      origin: QuoteChargeOriginSerializer.parse(
        json["origin"],
        decodePath(path, "origin")
      ),
    };
  },

  serialize(value: QuoteCharge): any {
    return {
      ...extraProperties(value, [
        "addOn",
        "discountPercent",
        "origin",
        "included",
        "name",
        "preset",
        "prices",
        "product",
        "quantity",
        "timing",
      ]),
      ...pickProperties(ChargeSerializer.serialize(value), [
        "included",
        "name",
        "preset",
        "prices",
        "product",
        "quantity",
        "timing",
      ]),
      add_on: value.addOn != null ? AddOnRefSerializer.serialize(value.addOn) : undefined,
      discount_percent: value.discountPercent,
      origin: QuoteChargeOriginSerializer.serialize(value.origin),
    };
  },
};
