// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CreditNoteRef, CreditNoteRefSerializer } from "./creditNoteRef.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type InvoiceRef, InvoiceRefSerializer } from "./invoiceRef.js";
import {
  type PaymentTransactionId,
  PaymentTransactionIdSerializer,
} from "./paymentTransactionId.js";
import { type Wallet, WalletSerializer } from "./wallet.js";
/** Credit left unrecovered was taken back since. Amounts in minor units of the wallet. */
export interface WalletCreditRecoveredEventData {
  cause: string;
  creditNote?: CreditNoteRef | undefined;
  creditRecovered: number;
  creditUnrecoveredTotal: number;
  customer: CustomerRef;
  invoice?: InvoiceRef | undefined;
  payment?: PaymentTransactionId | undefined;
  /** The wallet, as `GET /customers/{id}/wallets/{wallet}` reads it. */
  wallet: Wallet;
}

/** Converts `WalletCreditRecoveredEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const WalletCreditRecoveredEventDataSerializer = {
  parse(json: any, path = "$"): WalletCreditRecoveredEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "cause",
        "credit_note",
        "credit_recovered",
        "credit_unrecovered_total",
        "customer",
        "invoice",
        "payment",
        "wallet",
      ]),
      cause: decodeString(json["cause"], path, "cause"),
      creditNote:
        json["credit_note"] != null
          ? CreditNoteRefSerializer.parse(
              json["credit_note"],
              decodePath(path, "credit_note")
            )
          : undefined,
      creditRecovered: decodeInteger(json["credit_recovered"], path, "credit_recovered"),
      creditUnrecoveredTotal: decodeInteger(
        json["credit_unrecovered_total"],
        path,
        "credit_unrecovered_total"
      ),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      invoice:
        json["invoice"] != null
          ? InvoiceRefSerializer.parse(json["invoice"], decodePath(path, "invoice"))
          : undefined,
      payment:
        json["payment"] != null
          ? PaymentTransactionIdSerializer.parse(
              json["payment"],
              decodePath(path, "payment")
            )
          : undefined,
      wallet: WalletSerializer.parse(json["wallet"], decodePath(path, "wallet")),
    };
  },

  serialize(value: WalletCreditRecoveredEventData): any {
    return {
      ...extraProperties(value, [
        "cause",
        "creditNote",
        "creditRecovered",
        "creditUnrecoveredTotal",
        "customer",
        "invoice",
        "payment",
        "wallet",
      ]),
      cause: value.cause,
      credit_note:
        value.creditNote != null
          ? CreditNoteRefSerializer.serialize(value.creditNote)
          : undefined,
      credit_recovered: value.creditRecovered,
      credit_unrecovered_total: value.creditUnrecoveredTotal,
      customer: CustomerRefSerializer.serialize(value.customer),
      invoice:
        value.invoice != null ? InvoiceRefSerializer.serialize(value.invoice) : undefined,
      payment:
        value.payment != null
          ? PaymentTransactionIdSerializer.serialize(value.payment)
          : undefined,
      wallet: WalletSerializer.serialize(value.wallet),
    };
  },
};
