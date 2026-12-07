// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodeString } from "../decode.js";
/**
 * A key to remove from the batch's day: its usage is then rated by the other keys it matches,
 * or is unmatched. Its rates scheduled after that day are withdrawn.
 */
export interface RateRemoval {
  /** The currency it is removed in, on a money card; left out on a credit unit card. */
  currency?: string | null | undefined;
  /** The key as its rates were set. */
  key: string[];
}

/** Converts `RateRemoval` values from (`parse`) and to (`serialize`) their JSON form. */
export const RateRemovalSerializer = {
  parse(json: any, path = "$"): RateRemoval {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["currency", "key"]),
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : json["currency"],
      key: decodeList(json["key"], path, "key", (item: any, p: string, i: number) =>
        decodeString(item, p, i)
      ),
    };
  },

  serialize(value: RateRemoval): any {
    return {
      ...extraProperties(value, ["currency", "key"]),
      currency: value.currency,
      key: value.key,
    };
  },
};
