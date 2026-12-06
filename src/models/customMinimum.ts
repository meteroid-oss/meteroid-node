// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeList, decodeObject, decodeString } from "../decode.js";
/** A minimum of its own in place of the plan's (Enterprise). */
export interface CustomMinimum {
  /** Billed at least each period, in minor units of the subscription's currency. */
  amount: number;
  /** The products whose charges count, by code or id; every charge when left out. */
  products?: string[] | null | undefined;
  /** `custom`: names this variant of `SubscriptionMinimumInput`. */
  type: "custom";
}

/** Converts `CustomMinimum` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomMinimumSerializer = {
  parse(json: any, path = "$"): CustomMinimum {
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
          : json["products"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "custom")
          : "custom",
    };
  },

  serialize(value: CustomMinimum): any {
    return {
      ...extraProperties(value, ["amount", "products", "type"]),
      amount: value.amount,
      products: value.products,
      type: value.type ?? "custom",
    };
  },
};
