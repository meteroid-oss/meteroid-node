// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type ChangeCheckout, ChangeCheckoutSerializer } from "./changeCheckout.js";
import { type ChangeStatus, ChangeStatusSerializer } from "./changeStatus.js";
import { type CreditNoteRef, CreditNoteRefSerializer } from "./creditNoteRef.js";
import { type InvoiceRef, InvoiceRefSerializer } from "./invoiceRef.js";
import { type ScheduledEventId, ScheduledEventIdSerializer } from "./scheduledEventId.js";
import { type Subscription, SubscriptionSerializer } from "./subscription.js";
/** A change made. */
export interface ChangeResult {
  /** The invoice whose payment applies a `pending_payment` change. */
  awaitingPayment?: InvoiceRef | undefined;
  /** The checkout selling a `checkout_required` change. */
  checkout?: ChangeCheckout | undefined;
  /** Credit notes the change issued. */
  creditNotes: CreditNoteRef[];
  /** The day it took or takes effect. */
  effectiveDate: string;
  /** Invoices the change issued. */
  invoices: InvoiceRef[];
  /** The scheduled change, revocable until its date. */
  scheduledChange?: ScheduledEventId | undefined;
  /** Where the change stands. */
  status: ChangeStatus;
  /**
   * The subscription once changed; left out when it cannot be read back in v2 (data API v2
   * does not express, read with API v1): the change is made all the same.
   */
  subscription?: Subscription | undefined;
}

/** Converts `ChangeResult` values from (`parse`) and to (`serialize`) their JSON form. */
export const ChangeResultSerializer = {
  parse(json: any, path = "$"): ChangeResult {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "awaiting_payment",
        "checkout",
        "credit_notes",
        "effective_date",
        "invoices",
        "scheduled_change",
        "status",
        "subscription",
      ]),
      awaitingPayment:
        json["awaiting_payment"] != null
          ? InvoiceRefSerializer.parse(
              json["awaiting_payment"],
              decodePath(path, "awaiting_payment")
            )
          : undefined,
      checkout:
        json["checkout"] != null
          ? ChangeCheckoutSerializer.parse(json["checkout"], decodePath(path, "checkout"))
          : undefined,
      creditNotes: decodeList(
        json["credit_notes"],
        path,
        "credit_notes",
        (item: any, p: string, i: number) =>
          CreditNoteRefSerializer.parse(item, decodePath(p, i))
      ),
      effectiveDate: decodeString(json["effective_date"], path, "effective_date"),
      invoices: decodeList(
        json["invoices"],
        path,
        "invoices",
        (item: any, p: string, i: number) =>
          InvoiceRefSerializer.parse(item, decodePath(p, i))
      ),
      scheduledChange:
        json["scheduled_change"] != null
          ? ScheduledEventIdSerializer.parse(
              json["scheduled_change"],
              decodePath(path, "scheduled_change")
            )
          : undefined,
      status: ChangeStatusSerializer.parse(json["status"], decodePath(path, "status")),
      subscription:
        json["subscription"] != null
          ? SubscriptionSerializer.parse(
              json["subscription"],
              decodePath(path, "subscription")
            )
          : undefined,
    };
  },

  serialize(value: ChangeResult): any {
    return {
      ...extraProperties(value, [
        "awaitingPayment",
        "checkout",
        "creditNotes",
        "effectiveDate",
        "invoices",
        "scheduledChange",
        "status",
        "subscription",
      ]),
      awaiting_payment:
        value.awaitingPayment != null
          ? InvoiceRefSerializer.serialize(value.awaitingPayment)
          : undefined,
      checkout:
        value.checkout != null
          ? ChangeCheckoutSerializer.serialize(value.checkout)
          : undefined,
      credit_notes: value.creditNotes.map((item: any) =>
        CreditNoteRefSerializer.serialize(item)
      ),
      effective_date: value.effectiveDate,
      invoices: value.invoices.map((item: any) => InvoiceRefSerializer.serialize(item)),
      scheduled_change:
        value.scheduledChange != null
          ? ScheduledEventIdSerializer.serialize(value.scheduledChange)
          : undefined,
      status: ChangeStatusSerializer.serialize(value.status),
      subscription:
        value.subscription != null
          ? SubscriptionSerializer.serialize(value.subscription)
          : undefined,
    };
  },
};
