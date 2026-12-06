// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeList, decodeObject, decodeString } from "../decode.js";
/** A floor on what the subscription is billed each period. */
export interface QuoteMinimumInput {
  /** In minor units of the quote's currency. */
  amount: number;
  /** Checked when sent: the quote's currency. */
  currency?: string | null | undefined;
  /** The products whose charges count, by code or id; none: every charge. */
  products?: string[] | null | undefined;
}

/** Converts `QuoteMinimumInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteMinimumInputSerializer = {
  parse(json: any, path = "$"): QuoteMinimumInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount", "currency", "products"]),
      amount: decodeInteger(json["amount"], path, "amount"),
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : json["currency"],
      products:
        json["products"] != null
          ? decodeList(
              json["products"],
              path,
              "products",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : json["products"],
    };
  },

  serialize(value: QuoteMinimumInput): any {
    return {
      ...extraProperties(value, ["amount", "currency", "products"]),
      amount: value.amount,
      currency: value.currency,
      products: value.products,
    };
  },
};
