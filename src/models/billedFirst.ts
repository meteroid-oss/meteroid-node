// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type InvoiceRef, InvoiceRefSerializer } from "./invoiceRef.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/** A pending invoice billed before this one that draws on the same customer-wide credit. */
export interface BilledFirst {
  /** The invoice, once drafted. */
  invoice?: InvoiceRef | undefined;
  invoiceDate: string;
  /** The subscription it bills. */
  subscription?: SubscriptionRef | undefined;
}

/** Converts `BilledFirst` values from (`parse`) and to (`serialize`) their JSON form. */
export const BilledFirstSerializer = {
  parse(json: any, path = "$"): BilledFirst {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["invoice", "invoice_date", "subscription"]),
      invoice:
        json["invoice"] != null
          ? InvoiceRefSerializer.parse(json["invoice"], decodePath(path, "invoice"))
          : undefined,
      invoiceDate: decodeString(json["invoice_date"], path, "invoice_date"),
      subscription:
        json["subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["subscription"],
              decodePath(path, "subscription")
            )
          : undefined,
    };
  },

  serialize(value: BilledFirst): any {
    return {
      ...extraProperties(value, ["invoice", "invoiceDate", "subscription"]),
      invoice:
        value.invoice != null ? InvoiceRefSerializer.serialize(value.invoice) : undefined,
      invoice_date: value.invoiceDate,
      subscription:
        value.subscription != null
          ? SubscriptionRefSerializer.serialize(value.subscription)
          : undefined,
    };
  },
};
