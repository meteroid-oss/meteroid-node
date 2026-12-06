// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodeString } from "../decode.js";
/** The customer's custom property `key` holds one of `values`. */
export interface CouponPropertyMatch {
  /** The key of a customer custom property. */
  key: string;
  /** The values it may hold, one at least. */
  values: string[];
}

/** Converts `CouponPropertyMatch` values from (`parse`) and to (`serialize`) their JSON form. */
export const CouponPropertyMatchSerializer = {
  parse(json: any, path = "$"): CouponPropertyMatch {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["key", "values"]),
      key: decodeString(json["key"], path, "key"),
      values: decodeList(
        json["values"],
        path,
        "values",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
    };
  },

  serialize(value: CouponPropertyMatch): any {
    return {
      ...extraProperties(value, ["key", "values"]),
      key: value.key,
      values: value.values,
    };
  },
};
