// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** What a credit grant costs the customer, net of tax. */
export interface CostInput {
  /** In minor units of `currency`; zero or more. */
  amount: number;
  /** The currency it was paid in (ISO 4217). */
  currency: string;
}

/** Converts `CostInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const CostInputSerializer = {
  parse(json: any, path = "$"): CostInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount", "currency"]),
      amount: decodeInteger(json["amount"], path, "amount"),
      currency: decodeString(json["currency"], path, "currency"),
    };
  },

  serialize(value: CostInput): any {
    return {
      ...extraProperties(value, ["amount", "currency"]),
      amount: value.amount,
      currency: value.currency,
    };
  },
};
