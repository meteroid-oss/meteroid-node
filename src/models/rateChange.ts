// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodeString } from "../decode.js";
/** A key's rate in a currency as a batch changed it, from the batch's day. */
export interface RateChange {
  /** Absent on a credit unit card. */
  currency?: string | undefined;
  /** The rate the day before; none when the key had none. */
  from?: string | undefined;
  /** A pattern per dimension, in the card's order. */
  key: string[];
  /** Absent: the key is removed from the day. */
  to?: string | undefined;
}

/** Converts `RateChange` values from (`parse`) and to (`serialize`) their JSON form. */
export const RateChangeSerializer = {
  parse(json: any, path = "$"): RateChange {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["currency", "from", "key", "to"]),
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : undefined,
      from: json["from"] != null ? decodeString(json["from"], path, "from") : undefined,
      key: decodeList(json["key"], path, "key", (item: any, p: string, i: number) =>
        decodeString(item, p, i)
      ),
      to: json["to"] != null ? decodeString(json["to"], path, "to") : undefined,
    };
  },

  serialize(value: RateChange): any {
    return {
      ...extraProperties(value, ["currency", "from", "key", "to"]),
      currency: value.currency,
      from: value.from,
      key: value.key,
      to: value.to,
    };
  },
};
