// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type ChargePrice, ChargePriceSerializer } from "./chargePrice.js";
import { type Preset, PresetSerializer } from "./preset.js";
import { type Quantity, QuantitySerializer } from "./quantity.js";
import { type Timing, TimingSerializer } from "./timing.js";
/**
 * A charge for a product the phase makes, in the plan's product family and outside the
 * catalog, when the phase is set: a charge's composition and its one price in the
 * subscription's currency.
 */
export interface PhaseNewProduct {
  /** Usage free each period before a per-unit price applies (metered quantities only). */
  included?: string | undefined;
  /** The product's name, 1 to 255 characters; the charge's too. */
  name: string;
  preset?: Preset | undefined;
  /** One, in the subscription's currency, `*`. */
  prices?: ChargePrice[] | undefined;
  quantity?: Quantity | undefined;
  timing?: Timing | undefined;
}

/** Converts `PhaseNewProduct` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhaseNewProductSerializer = {
  parse(json: any, path = "$"): PhaseNewProduct {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "included",
        "name",
        "preset",
        "prices",
        "quantity",
        "timing",
      ]),
      included:
        json["included"] != null
          ? decodeString(json["included"], path, "included")
          : undefined,
      name: decodeString(json["name"], path, "name"),
      preset:
        json["preset"] != null
          ? PresetSerializer.parse(json["preset"], decodePath(path, "preset"))
          : undefined,
      prices:
        json["prices"] != null
          ? decodeList(
              json["prices"],
              path,
              "prices",
              (item: any, p: string, i: number) =>
                ChargePriceSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      quantity:
        json["quantity"] != null
          ? QuantitySerializer.parse(json["quantity"], decodePath(path, "quantity"))
          : undefined,
      timing:
        json["timing"] != null
          ? TimingSerializer.parse(json["timing"], decodePath(path, "timing"))
          : undefined,
    };
  },

  serialize(value: PhaseNewProduct): any {
    return {
      ...extraProperties(value, [
        "included",
        "name",
        "preset",
        "prices",
        "quantity",
        "timing",
      ]),
      included: value.included,
      name: value.name,
      preset: value.preset != null ? PresetSerializer.serialize(value.preset) : undefined,
      prices:
        value.prices != null
          ? value.prices.map((item: any) => ChargePriceSerializer.serialize(item))
          : undefined,
      quantity:
        value.quantity != null ? QuantitySerializer.serialize(value.quantity) : undefined,
      timing: value.timing != null ? TimingSerializer.serialize(value.timing) : undefined,
    };
  },
};
