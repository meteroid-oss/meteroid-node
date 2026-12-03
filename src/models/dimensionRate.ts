// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodeString } from "../decode.js";

export interface DimensionRate {
  /** A pattern per dimension: a value, a prefix ending in `*`, or `*`. */
  key: string[];
  label?: string | null | undefined;
  /** Per `unit_size` units. */
  rate: string;
}

/** Converts `DimensionRate` values from (`parse`) and to (`serialize`) their JSON form. */
export const DimensionRateSerializer = {
  parse(json: any, path = "$"): DimensionRate {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["key", "label", "rate"]),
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

  serialize(value: DimensionRate): any {
    return {
      ...extraProperties(value, ["key", "label", "rate"]),
      key: value.key,
      label: value.label,
      rate: value.rate,
    };
  },
};
