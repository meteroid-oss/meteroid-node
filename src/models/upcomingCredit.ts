// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CreditUnitRef, CreditUnitRefSerializer } from "./creditUnitRef.js";
import { type GrantKind, GrantKindSerializer } from "./grantKind.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/** One kind of credit the invoice is expected to draw. */
export interface UpcomingCredit {
  /** In minor units of `currency`, or of `credit_unit`. */
  amount: number;
  /** Taken off the charges before tax (promotional credit); otherwise paid on the taxed total. */
  beforeTax: boolean;
  /** The credit unit `amount` is in; absent for a currency. */
  creditUnit?: CreditUnitRef | undefined;
  /** Decimal places of `credit_unit`: amounts are integers of 10^-precision credit. */
  creditUnitPrecision?: number | undefined;
  /** The currency of `amount` (ISO 4217); absent for credit in a credit unit. */
  currency?: string | undefined;
  /** The kind of credit. */
  kind: GrantKind;
  /** "Included with Scale", "Purchased credit", "Free credit" or "Account balance". */
  label: string;
  /** The subscription the credit belongs to; absent when it pays any of the customer's. */
  subscription?: SubscriptionRef | undefined;
}

/** Converts `UpcomingCredit` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpcomingCreditSerializer = {
  parse(json: any, path = "$"): UpcomingCredit {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount",
        "before_tax",
        "credit_unit",
        "credit_unit_precision",
        "currency",
        "kind",
        "label",
        "subscription",
      ]),
      amount: decodeInteger(json["amount"], path, "amount"),
      beforeTax: decodeBoolean(json["before_tax"], path, "before_tax"),
      creditUnit:
        json["credit_unit"] != null
          ? CreditUnitRefSerializer.parse(
              json["credit_unit"],
              decodePath(path, "credit_unit")
            )
          : undefined,
      creditUnitPrecision:
        json["credit_unit_precision"] != null
          ? decodeInteger(json["credit_unit_precision"], path, "credit_unit_precision")
          : undefined,
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : undefined,
      kind: GrantKindSerializer.parse(json["kind"], decodePath(path, "kind")),
      label: decodeString(json["label"], path, "label"),
      subscription:
        json["subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["subscription"],
              decodePath(path, "subscription")
            )
          : undefined,
    };
  },

  serialize(value: UpcomingCredit): any {
    return {
      ...extraProperties(value, [
        "amount",
        "beforeTax",
        "creditUnit",
        "creditUnitPrecision",
        "currency",
        "kind",
        "label",
        "subscription",
      ]),
      amount: value.amount,
      before_tax: value.beforeTax,
      credit_unit:
        value.creditUnit != null
          ? CreditUnitRefSerializer.serialize(value.creditUnit)
          : undefined,
      credit_unit_precision: value.creditUnitPrecision,
      currency: value.currency,
      kind: GrantKindSerializer.serialize(value.kind),
      label: value.label,
      subscription:
        value.subscription != null
          ? SubscriptionRefSerializer.serialize(value.subscription)
          : undefined,
    };
  },
};
