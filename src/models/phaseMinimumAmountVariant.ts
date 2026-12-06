// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeList, decodeObject, decodeString } from "../decode.js";
/**
 * This amount per period, in minor units, on `products` (by id or code; every charge when
 * empty).
 */
export interface PhaseMinimumAmountVariant {
  amount: number;
  products?: string[] | undefined;
  type: "amount";
}

/** Converts `PhaseMinimumAmountVariant` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhaseMinimumAmountVariantSerializer = {
  parse(json: any, path = "$"): PhaseMinimumAmountVariant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount", "products", "type"]),
      amount: decodeInteger(json["amount"], path, "amount"),
      products:
        json["products"] != null
          ? decodeList(
              json["products"],
              path,
              "products",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "amount")
          : "amount",
    };
  },

  serialize(value: PhaseMinimumAmountVariant): any {
    return {
      ...extraProperties(value, ["amount", "products", "type"]),
      amount: value.amount,
      products: value.products,
      type: value.type ?? "amount",
    };
  },
};
