// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import {
  type InvoiceFinalizeFailureReason,
  InvoiceFinalizeFailureReasonSerializer,
} from "./invoiceFinalizeFailureReason.js";
import { type InvoiceRef, InvoiceRefSerializer } from "./invoiceRef.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/**
 * A draft could not be issued automatically (`invoice.finalize_failed`), sent once as it starts
 * failing: it is retried, and issued once what failed it is fixed.
 */
export interface InvoiceFinalizeFailedEventData {
  customer: CustomerRef;
  /** What to fix, fit to show a user. */
  error: string;
  failedAt: Date;
  invoice: InvoiceRef;
  reason: InvoiceFinalizeFailureReason;
  subscription?: SubscriptionRef | undefined;
}

/** Converts `InvoiceFinalizeFailedEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoiceFinalizeFailedEventDataSerializer = {
  parse(json: any, path = "$"): InvoiceFinalizeFailedEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "customer",
        "error",
        "failed_at",
        "invoice",
        "reason",
        "subscription",
      ]),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      error: decodeString(json["error"], path, "error"),
      failedAt: decodeDateTime(json["failed_at"], path, "failed_at"),
      invoice: InvoiceRefSerializer.parse(json["invoice"], decodePath(path, "invoice")),
      reason: InvoiceFinalizeFailureReasonSerializer.parse(
        json["reason"],
        decodePath(path, "reason")
      ),
      subscription:
        json["subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["subscription"],
              decodePath(path, "subscription")
            )
          : undefined,
    };
  },

  serialize(value: InvoiceFinalizeFailedEventData): any {
    return {
      ...extraProperties(value, [
        "customer",
        "error",
        "failedAt",
        "invoice",
        "reason",
        "subscription",
      ]),
      customer: CustomerRefSerializer.serialize(value.customer),
      error: value.error,
      failed_at: value.failedAt,
      invoice: InvoiceRefSerializer.serialize(value.invoice),
      reason: InvoiceFinalizeFailureReasonSerializer.serialize(value.reason),
      subscription:
        value.subscription != null
          ? SubscriptionRefSerializer.serialize(value.subscription)
          : undefined,
    };
  },
};
