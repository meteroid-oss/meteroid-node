// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CreditNoteRef, CreditNoteRefSerializer } from "./creditNoteRef.js";
import { type PaymentState, PaymentStateSerializer } from "./paymentState.js";
import {
  type PaymentTransactionId,
  PaymentTransactionIdSerializer,
} from "./paymentTransactionId.js";
import { type PaymentType, PaymentTypeSerializer } from "./paymentType.js";
import { type ReversalKind, ReversalKindSerializer } from "./reversalKind.js";
/** A payment of the invoice, or a refund from one. */
export interface InvoicePayment {
  /** In minor units. */
  amount: number;
  /** Of `amount_reversed`, what disputes took, in minor units: the invoice stays paid. */
  amountDisputed: number;
  /**
   * Given back voluntarily, in minor units: the invoice stays paid, the refund's credit note
   * reduces it.
   */
  amountRefunded: number;
  /** Clawed back (chargeback, recall, lost dispute), in minor units. */
  amountReversed: number;
  /** The credit note a refund was drawn against. */
  creditNote?: CreditNoteRef | undefined;
  /** ISO 4217, the invoice's. */
  currency: string;
  /** Why it failed. */
  error?: string | undefined;
  /** The payment's id: `POST /invoices/{id}/payments/{payment_id}/reverse` names it. */
  id: PaymentTransactionId;
  /**
   * When the provider processed it, or when a payment recorded by hand was received; absent
   * while it is not processed.
   */
  processedAt?: Date | undefined;
  /** The provider's id of it, or the reference a payment recorded by hand was given. */
  reference?: string | undefined;
  /** A refund's payment: the payment it gives money back from. */
  refundsPayment?: PaymentTransactionId | undefined;
  /** Why it was clawed back; absent on a payment never reversed. */
  reversalKind?: ReversalKind | undefined;
  /** The reason given when it was reversed. */
  reversalReason?: string | undefined;
  /** Where it is. */
  status: PaymentState;
  /** A payment, or a refund from one. */
  type: PaymentType;
}

/** Converts `InvoicePayment` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoicePaymentSerializer = {
  parse(json: any, path = "$"): InvoicePayment {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount",
        "amount_disputed",
        "amount_refunded",
        "amount_reversed",
        "credit_note",
        "currency",
        "error",
        "id",
        "processed_at",
        "reference",
        "refunds_payment",
        "reversal_kind",
        "reversal_reason",
        "status",
        "type",
      ]),
      amount: decodeInteger(json["amount"], path, "amount"),
      amountDisputed: decodeInteger(json["amount_disputed"], path, "amount_disputed"),
      amountRefunded: decodeInteger(json["amount_refunded"], path, "amount_refunded"),
      amountReversed: decodeInteger(json["amount_reversed"], path, "amount_reversed"),
      creditNote:
        json["credit_note"] != null
          ? CreditNoteRefSerializer.parse(
              json["credit_note"],
              decodePath(path, "credit_note")
            )
          : undefined,
      currency: decodeString(json["currency"], path, "currency"),
      error:
        json["error"] != null ? decodeString(json["error"], path, "error") : undefined,
      id: PaymentTransactionIdSerializer.parse(json["id"], decodePath(path, "id")),
      processedAt:
        json["processed_at"] != null
          ? decodeDateTime(json["processed_at"], path, "processed_at")
          : undefined,
      reference:
        json["reference"] != null
          ? decodeString(json["reference"], path, "reference")
          : undefined,
      refundsPayment:
        json["refunds_payment"] != null
          ? PaymentTransactionIdSerializer.parse(
              json["refunds_payment"],
              decodePath(path, "refunds_payment")
            )
          : undefined,
      reversalKind:
        json["reversal_kind"] != null
          ? ReversalKindSerializer.parse(
              json["reversal_kind"],
              decodePath(path, "reversal_kind")
            )
          : undefined,
      reversalReason:
        json["reversal_reason"] != null
          ? decodeString(json["reversal_reason"], path, "reversal_reason")
          : undefined,
      status: PaymentStateSerializer.parse(json["status"], decodePath(path, "status")),
      type: PaymentTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: InvoicePayment): any {
    return {
      ...extraProperties(value, [
        "amount",
        "amountDisputed",
        "amountRefunded",
        "amountReversed",
        "creditNote",
        "currency",
        "error",
        "id",
        "processedAt",
        "reference",
        "refundsPayment",
        "reversalKind",
        "reversalReason",
        "status",
        "type",
      ]),
      amount: value.amount,
      amount_disputed: value.amountDisputed,
      amount_refunded: value.amountRefunded,
      amount_reversed: value.amountReversed,
      credit_note:
        value.creditNote != null
          ? CreditNoteRefSerializer.serialize(value.creditNote)
          : undefined,
      currency: value.currency,
      error: value.error,
      id: PaymentTransactionIdSerializer.serialize(value.id),
      processed_at: value.processedAt,
      reference: value.reference,
      refunds_payment:
        value.refundsPayment != null
          ? PaymentTransactionIdSerializer.serialize(value.refundsPayment)
          : undefined,
      reversal_kind:
        value.reversalKind != null
          ? ReversalKindSerializer.serialize(value.reversalKind)
          : undefined,
      reversal_reason: value.reversalReason,
      status: PaymentStateSerializer.serialize(value.status),
      type: PaymentTypeSerializer.serialize(value.type),
    };
  },
};
