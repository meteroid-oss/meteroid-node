// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodeString } from "../decode.js";
/** A key's rate in a currency from a day on. */
export interface Rate {
  /** Absent on a credit unit card. */
  currency?: string | undefined;
  /** The day it is in force from. */
  effectiveFrom: string;
  /** A pattern per dimension: a value, a prefix ending in `*`, or `*`. */
  key: string[];
  /** A free-text name of the key. */
  label?: string | undefined;
  /** Absent on a scheduled removal of the key. */
  rate?: string | undefined;
}

/** Converts `Rate` values from (`parse`) and to (`serialize`) their JSON form. */
export const RateSerializer = {
  parse(json: any, path = "$"): Rate {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["currency", "effective_from", "key", "label", "rate"]),
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : undefined,
      effectiveFrom: decodeString(json["effective_from"], path, "effective_from"),
      key: decodeList(json["key"], path, "key", (item: any, p: string, i: number) =>
        decodeString(item, p, i)
      ),
      label:
        json["label"] != null ? decodeString(json["label"], path, "label") : undefined,
      rate: json["rate"] != null ? decodeString(json["rate"], path, "rate") : undefined,
    };
  },

  serialize(value: Rate): any {
    return {
      ...extraProperties(value, ["currency", "effectiveFrom", "key", "label", "rate"]),
      currency: value.currency,
      effective_from: value.effectiveFrom,
      key: value.key,
      label: value.label,
      rate: value.rate,
    };
  },
};
