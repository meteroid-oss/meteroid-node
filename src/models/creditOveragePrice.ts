// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodeString } from "../decode.js";
/**
 * The overage price per credit in one currency: the usage charges' own, else the credit
 * unit's value there.
 */
export interface CreditOveragePrice {
  currency: string;
  /**
   * Absent when none applies (credits past zero are then billed at nothing), or when it
   * varies.
   */
  price?: string | null | undefined;
  /** The usage charges priced in the unit bill different prices. */
  varies: boolean;
}

/** Converts `CreditOveragePrice` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditOveragePriceSerializer = {
  parse(json: any, path = "$"): CreditOveragePrice {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["currency", "price", "varies"]),
      currency: decodeString(json["currency"], path, "currency"),
      price:
        json["price"] != null
          ? decodeString(json["price"], path, "price")
          : json["price"],
      varies: decodeBoolean(json["varies"], path, "varies"),
    };
  },

  serialize(value: CreditOveragePrice): any {
    return {
      ...extraProperties(value, ["currency", "price", "varies"]),
      currency: value.currency,
      price: value.price,
      varies: value.varies,
    };
  },
};
