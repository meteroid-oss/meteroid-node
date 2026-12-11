// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CreditScope, CreditScopeSerializer } from "./creditScope.js";
/**
 * Credit added to the customer's balance when the subscription it is redeemed on starts; never
 * an invoice discount. Redeemed once per customer, its code matched whatever the case.
 */
export interface CreditDiscount {
  /** Positive, in the major unit of `currency`. */
  amountDecimal: string;
  /** The amount in other currencies, by ISO 4217 code: a subscription in a currency with no amount is not given it. */
  amountsDecimal?: { [key: string]: string } | undefined;
  /** The currency of the subscriptions that may redeem it. */
  currency: string;
  /** Days the credit stays spendable, 1 to 3660; none: it never expires. */
  expiresInDays?: number | null | undefined;
  /** `customer` when left out. */
  scope?: CreditScope | undefined;
  /** `credit`: names this variant of `CouponDiscount`. */
  type: "credit";
}

/** Converts `CreditDiscount` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditDiscountSerializer = {
  parse(json: any, path = "$"): CreditDiscount {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount_decimal",
        "amounts_decimal",
        "currency",
        "expires_in_days",
        "scope",
        "type",
      ]),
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
      expiresInDays:
        json["expires_in_days"] != null
          ? decodeInteger(json["expires_in_days"], path, "expires_in_days")
          : json["expires_in_days"],
      scope:
        json["scope"] != null
          ? CreditScopeSerializer.parse(json["scope"], decodePath(path, "scope"))
          : undefined,
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "credit")
          : "credit",
    };
  },

  serialize(value: CreditDiscount): any {
    return {
      ...extraProperties(value, [
        "amountDecimal",
        "amountsDecimal",
        "currency",
        "expiresInDays",
        "scope",
        "type",
      ]),
      amount_decimal: value.amountDecimal,
      amounts_decimal: value.amountsDecimal,
      currency: value.currency,
      expires_in_days: value.expiresInDays,
      scope:
        value.scope != null ? CreditScopeSerializer.serialize(value.scope) : undefined,
      type: value.type ?? "credit",
    };
  },
};
