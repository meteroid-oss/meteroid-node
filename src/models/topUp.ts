// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CreditUnitRef, CreditUnitRefSerializer } from "./creditUnitRef.js";
import { type InvoiceRef, InvoiceRefSerializer } from "./invoiceRef.js";
import {
  type PaymentTransactionId,
  PaymentTransactionIdSerializer,
} from "./paymentTransactionId.js";
import { type TopUpStatus, TopUpStatusSerializer } from "./topUpStatus.js";
/** Where a top-up stands; `wallet.funded` reports its credit granted. */
export interface TopUp {
  /** Credit bought, in minor units of `currency`, or of `credit_unit` when set. */
  amount: number;
  /** Charged, tax included, in minor units of `currency`; absent until a charge is made. */
  chargedAmount?: number | undefined;
  /** Where the customer pays, while it waits for them. */
  checkoutUrl?: string | undefined;
  /** The credit unit bought; absent for currency credit. */
  creditUnit?: CreditUnitRef | undefined;
  /** The money it is paid in. */
  currency: string;
  /** The invoice documenting the purchase. */
  invoice?: InvoiceRef | undefined;
  /** The payment charged; absent until a charge is made. */
  paymentTransaction?: PaymentTransactionId | undefined;
  /** Where it stands. */
  status: TopUpStatus;
}

/** Converts `TopUp` values from (`parse`) and to (`serialize`) their JSON form. */
export const TopUpSerializer = {
  parse(json: any, path = "$"): TopUp {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount",
        "charged_amount",
        "checkout_url",
        "credit_unit",
        "currency",
        "invoice",
        "payment_transaction",
        "status",
      ]),
      amount: decodeInteger(json["amount"], path, "amount"),
      chargedAmount:
        json["charged_amount"] != null
          ? decodeInteger(json["charged_amount"], path, "charged_amount")
          : undefined,
      checkoutUrl:
        json["checkout_url"] != null
          ? decodeString(json["checkout_url"], path, "checkout_url")
          : undefined,
      creditUnit:
        json["credit_unit"] != null
          ? CreditUnitRefSerializer.parse(
              json["credit_unit"],
              decodePath(path, "credit_unit")
            )
          : undefined,
      currency: decodeString(json["currency"], path, "currency"),
      invoice:
        json["invoice"] != null
          ? InvoiceRefSerializer.parse(json["invoice"], decodePath(path, "invoice"))
          : undefined,
      paymentTransaction:
        json["payment_transaction"] != null
          ? PaymentTransactionIdSerializer.parse(
              json["payment_transaction"],
              decodePath(path, "payment_transaction")
            )
          : undefined,
      status: TopUpStatusSerializer.parse(json["status"], decodePath(path, "status")),
    };
  },

  serialize(value: TopUp): any {
    return {
      ...extraProperties(value, [
        "amount",
        "chargedAmount",
        "checkoutUrl",
        "creditUnit",
        "currency",
        "invoice",
        "paymentTransaction",
        "status",
      ]),
      amount: value.amount,
      charged_amount: value.chargedAmount,
      checkout_url: value.checkoutUrl,
      credit_unit:
        value.creditUnit != null
          ? CreditUnitRefSerializer.serialize(value.creditUnit)
          : undefined,
      currency: value.currency,
      invoice:
        value.invoice != null ? InvoiceRefSerializer.serialize(value.invoice) : undefined,
      payment_transaction:
        value.paymentTransaction != null
          ? PaymentTransactionIdSerializer.serialize(value.paymentTransaction)
          : undefined,
      status: TopUpStatusSerializer.serialize(value.status),
    };
  },
};
