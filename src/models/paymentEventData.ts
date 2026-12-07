// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type InvoicePayment, InvoicePaymentSerializer } from "./invoicePayment.js";
import { type InvoiceRef, InvoiceRefSerializer } from "./invoiceRef.js";
/**
 * A payment's outcome (refunded, reversed, reinstated, failed): the payment as its invoice lists
 * it, and the invoice when it pays one.
 */
export interface PaymentEventData {
  /** Absent for a payment of no invoice (a top-up, a checkout). */
  invoice?: InvoiceRef | undefined;
  payment: InvoicePayment;
}

/** Converts `PaymentEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const PaymentEventDataSerializer = {
  parse(json: any, path = "$"): PaymentEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["invoice", "payment"]),
      invoice:
        json["invoice"] != null
          ? InvoiceRefSerializer.parse(json["invoice"], decodePath(path, "invoice"))
          : undefined,
      payment: InvoicePaymentSerializer.parse(
        json["payment"],
        decodePath(path, "payment")
      ),
    };
  },

  serialize(value: PaymentEventData): any {
    return {
      ...extraProperties(value, ["invoice", "payment"]),
      invoice:
        value.invoice != null ? InvoiceRefSerializer.serialize(value.invoice) : undefined,
      payment: InvoicePaymentSerializer.serialize(value.payment),
    };
  },
};
