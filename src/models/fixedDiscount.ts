// this file is @generated
import { extraProperties } from "../json.js";
import { decodeMap, decodeObject, decodeString } from "../decode.js";
/** An amount off each invoice it discounts, in the subscription's currency. */
export interface FixedDiscount {
  /** Positive, in the major unit of `currency`. */
  amountDecimal: string;
  /** The amount in other currencies, by ISO 4217 code: a subscription in a currency with no amount is not given it. */
  amountsDecimal?: { [key: string]: string } | undefined;
  /** ISO 4217. */
  currency: string;
  /** `fixed`: names this variant of `CouponDiscount`. */
  type: "fixed";
}

/** Converts `FixedDiscount` values from (`parse`) and to (`serialize`) their JSON form. */
export const FixedDiscountSerializer = {
  parse(json: any, path = "$"): FixedDiscount {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount_decimal", "amounts_decimal", "currency", "type"]),
      amountDecimal: decodeString(json["amount_decimal"], path, "amount_decimal"),
      amountsDecimal:
        json["amounts_decimal"] != null
          ? decodeMap(
              json["amounts_decimal"],
              path,
              "amounts_decimal",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : undefined,
      currency: decodeString(json["currency"], path, "currency"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "fixed")
          : "fixed",
    };
  },

  serialize(value: FixedDiscount): any {
    return {
      ...extraProperties(value, ["amountDecimal", "amountsDecimal", "currency", "type"]),
      amount_decimal: value.amountDecimal,
      amounts_decimal: value.amountsDecimal,
      currency: value.currency,
      type: value.type ?? "fixed",
    };
  },
};
