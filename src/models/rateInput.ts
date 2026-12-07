// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodeString } from "../decode.js";
/** A key's rate to set from the batch's day. */
export interface RateInput {
  /** Required on a money card, left out on a credit unit card. */
  currency?: string | null | undefined;
  /** A pattern per dimension, in the card's order: a value, a prefix ending in `*`, or `*`. */
  key: string[];
  /** A free-text name of the key. */
  label?: string | null | undefined;
  /**
   * Per `unit_size` units, a decimal string: in the currency's major unit on a money card, in
   * credit units on a credit unit card.
   */
  rate: string;
}

/** Converts `RateInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const RateInputSerializer = {
  parse(json: any, path = "$"): RateInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["currency", "key", "label", "rate"]),
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : json["currency"],
      key: decodeList(json["key"], path, "key", (item: any, p: string, i: number) =>
        decodeString(item, p, i)
      ),
      label:
        json["label"] != null
          ? decodeString(json["label"], path, "label")
          : json["label"],
      rate: decodeString(json["rate"], path, "rate"),
    };
  },

  serialize(value: RateInput): any {
    return {
      ...extraProperties(value, ["currency", "key", "label", "rate"]),
      currency: value.currency,
      key: value.key,
      label: value.label,
      rate: value.rate,
    };
  },
};
