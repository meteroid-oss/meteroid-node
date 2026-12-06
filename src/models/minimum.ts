// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeList, decodeObject, decodeString } from "../decode.js";
/** A floor on what a subscription is billed each period. */
export interface Minimum {
  /** In minor units of `currency`. */
  amount: number;
  /** The version's currency; refused when another is sent. */
  currency?: string | undefined;
  /** The products whose charges count, by code; none: every charge. */
  products?: string[] | undefined;
}

/** Converts `Minimum` values from (`parse`) and to (`serialize`) their JSON form. */
export const MinimumSerializer = {
  parse(json: any, path = "$"): Minimum {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount", "currency", "products"]),
      amount: decodeInteger(json["amount"], path, "amount"),
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : undefined,
      products:
        json["products"] != null
          ? decodeList(
              json["products"],
              path,
              "products",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
    };
  },

  serialize(value: Minimum): any {
    return {
      ...extraProperties(value, ["amount", "currency", "products"]),
      amount: value.amount,
      currency: value.currency,
      products: value.products,
    };
  },
};
