// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type InvoiceLineInput, InvoiceLineInputSerializer } from "./invoiceLineInput.js";
import { type NewInvoiceStatus, NewInvoiceStatusSerializer } from "./newInvoiceStatus.js";
/** A one-off invoice, written by hand: billed beside any subscription. */
export interface CreateInvoice {
  /** ISO 4217; the customer's when left out. */
  currency?: string | null | undefined;
  /** Validated against the tenant's invoice custom property definitions. */
  customProperties?: { [key: string]: unknown } | null | undefined;
  /** The customer's id or external id. */
  customer: string;
  /** Its net terms from the day it is issued when left out. */
  dueDate?: string | null | undefined;
  /** Today when left out. */
  invoiceDate?: string | null | undefined;
  /** One at least, each with its `name`, `quantity` and `unit_price` (no `id`). */
  lines: InvoiceLineInput[];
  /** A note printed on the invoice. */
  memo?: string | null | undefined;
  /** The customer's purchase order number, printed on the invoice. */
  purchaseOrder?: string | null | undefined;
  /** `draft` by default. */
  status?: NewInvoiceStatus | undefined;
}

/** Converts `CreateInvoice` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateInvoiceSerializer = {
  parse(json: any, path = "$"): CreateInvoice {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "currency",
        "custom_properties",
        "customer",
        "due_date",
        "invoice_date",
        "lines",
        "memo",
        "purchase_order",
        "status",
      ]),
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : json["currency"],
      customProperties:
        json["custom_properties"] != null
          ? decodeMap(
              json["custom_properties"],
              path,
              "custom_properties",
              (entry: any) => entry
            )
          : json["custom_properties"],
      customer: decodeString(json["customer"], path, "customer"),
      dueDate:
        json["due_date"] != null
          ? decodeString(json["due_date"], path, "due_date")
          : json["due_date"],
      invoiceDate:
        json["invoice_date"] != null
          ? decodeString(json["invoice_date"], path, "invoice_date")
          : json["invoice_date"],
      lines: decodeList(json["lines"], path, "lines", (item: any, p: string, i: number) =>
        InvoiceLineInputSerializer.parse(item, decodePath(p, i))
      ),
      memo:
        json["memo"] != null ? decodeString(json["memo"], path, "memo") : json["memo"],
      purchaseOrder:
        json["purchase_order"] != null
          ? decodeString(json["purchase_order"], path, "purchase_order")
          : json["purchase_order"],
      status:
        json["status"] != null
          ? NewInvoiceStatusSerializer.parse(json["status"], decodePath(path, "status"))
          : undefined,
    };
  },

  serialize(value: CreateInvoice): any {
    return {
      ...extraProperties(value, [
        "currency",
        "customProperties",
        "customer",
        "dueDate",
        "invoiceDate",
        "lines",
        "memo",
        "purchaseOrder",
        "status",
      ]),
      currency: value.currency,
      custom_properties: value.customProperties,
      customer: value.customer,
      due_date: value.dueDate,
      invoice_date: value.invoiceDate,
      lines: value.lines.map((item: any) => InvoiceLineInputSerializer.serialize(item)),
      memo: value.memo,
      purchase_order: value.purchaseOrder,
      status:
        value.status != null
          ? NewInvoiceStatusSerializer.serialize(value.status)
          : undefined,
    };
  },
};
