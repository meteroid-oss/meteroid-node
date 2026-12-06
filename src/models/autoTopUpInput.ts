// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AutoTopUpMethod, AutoTopUpMethodSerializer } from "./autoTopUpMethod.js";
/**
 * The terms of an automatic top-up, replaced whole. `fixed` takes `amount`, `to_target` a
 * `target` above `threshold`.
 */
export interface AutoTopUpInput {
  /** With `fixed`: the credit each top-up buys, in minor units of the wallet. */
  amount?: number | null | undefined;
  /**
   * Credit unit wallets: authorize today's price per credit, lifting a stop a price increase
   * caused.
   */
  atCurrentPrice?: boolean | undefined;
  /**
   * Attests the customer agreed to automatic charges on these terms. Required to turn
   * automatic top-up on, or to change what it charges, without the customer confirming in the
   * portal.
   */
  customerConsentAttested?: boolean | undefined;
  /** Most charged in a rolling day, tax included. */
  dailyCap?: number | null | undefined;
  /** Largest single charge. */
  maximum?: number | null | undefined;
  /** How much each top-up buys. */
  method: AutoTopUpMethod;
  /** Smallest single charge. */
  minimum?: number | null | undefined;
  /** Most charged in a calendar month (UTC), tax included. */
  monthlyCap?: number | null | undefined;
  /** A payment method id; the customer's default at each top-up when left out. */
  paymentMethod?: string | null | undefined;
  /** With `to_target`: the balance each top-up buys back up to, above `threshold`. */
  target?: number | null | undefined;
  /** The balance a top-up is bought at, in minor units of the wallet. */
  threshold: number;
}

/** Converts `AutoTopUpInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const AutoTopUpInputSerializer = {
  parse(json: any, path = "$"): AutoTopUpInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount",
        "at_current_price",
        "customer_consent_attested",
        "daily_cap",
        "maximum",
        "method",
        "minimum",
        "monthly_cap",
        "payment_method",
        "target",
        "threshold",
      ]),
      amount:
        json["amount"] != null
          ? decodeInteger(json["amount"], path, "amount")
          : json["amount"],
      atCurrentPrice:
        json["at_current_price"] != null
          ? decodeBoolean(json["at_current_price"], path, "at_current_price")
          : undefined,
      customerConsentAttested:
        json["customer_consent_attested"] != null
          ? decodeBoolean(
              json["customer_consent_attested"],
              path,
              "customer_consent_attested"
            )
          : undefined,
      dailyCap:
        json["daily_cap"] != null
          ? decodeInteger(json["daily_cap"], path, "daily_cap")
          : json["daily_cap"],
      maximum:
        json["maximum"] != null
          ? decodeInteger(json["maximum"], path, "maximum")
          : json["maximum"],
      method: AutoTopUpMethodSerializer.parse(json["method"], decodePath(path, "method")),
      minimum:
        json["minimum"] != null
          ? decodeInteger(json["minimum"], path, "minimum")
          : json["minimum"],
      monthlyCap:
        json["monthly_cap"] != null
          ? decodeInteger(json["monthly_cap"], path, "monthly_cap")
          : json["monthly_cap"],
      paymentMethod:
        json["payment_method"] != null
          ? decodeString(json["payment_method"], path, "payment_method")
          : json["payment_method"],
      target:
        json["target"] != null
          ? decodeInteger(json["target"], path, "target")
          : json["target"],
      threshold: decodeInteger(json["threshold"], path, "threshold"),
    };
  },

  serialize(value: AutoTopUpInput): any {
    return {
      ...extraProperties(value, [
        "amount",
        "atCurrentPrice",
        "customerConsentAttested",
        "dailyCap",
        "maximum",
        "method",
        "minimum",
        "monthlyCap",
        "paymentMethod",
        "target",
        "threshold",
      ]),
      amount: value.amount,
      at_current_price: value.atCurrentPrice,
      customer_consent_attested: value.customerConsentAttested,
      daily_cap: value.dailyCap,
      maximum: value.maximum,
      method: AutoTopUpMethodSerializer.serialize(value.method),
      minimum: value.minimum,
      monthly_cap: value.monthlyCap,
      payment_method: value.paymentMethod,
      target: value.target,
      threshold: value.threshold,
    };
  },
};
