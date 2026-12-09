// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CreditNoteId, CreditNoteIdSerializer } from "./creditNoteId.js";
import { type CreditNoteOrigin, CreditNoteOriginSerializer } from "./creditNoteOrigin.js";
import { type CreditNoteStatus, CreditNoteStatusSerializer } from "./creditNoteStatus.js";
import { type CreditNoteType, CreditNoteTypeSerializer } from "./creditNoteType.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type DocumentCustomer, DocumentCustomerSerializer } from "./documentCustomer.js";
import { type DocumentFiles, DocumentFilesSerializer } from "./documentFiles.js";
import { type DocumentLine, DocumentLineSerializer } from "./documentLine.js";
import { type DocumentTax, DocumentTaxSerializer } from "./documentTax.js";
import { type EInvoicingStatus, EInvoicingStatusSerializer } from "./eInvoicingStatus.js";
import { type InvoiceRef, InvoiceRefSerializer } from "./invoiceRef.js";
import { type RefundStatus, RefundStatusSerializer } from "./refundStatus.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/**
 * A credit note, its amounts in minor units of its currency and negative, as it gives back.
 * Lists carry what the note itself holds; `lines` are read on a single one.
 */
export interface CreditNote {
  /** When it was created. */
  createdAt: Date;
  /** Of the total, what went to the customer's credit balance (positive). */
  credited: number;
  /** ISO 4217, its invoice's. */
  currency: string;
  /** Values of the tenant's credit note properties, by key. */
  customProperties: { [key: string]: unknown };
  /** The customer credited. */
  customer: CustomerRef;
  /** The customer as the note prints it. */
  customerDetails: DocumentCustomer;
  /** Of the total, the invoice's debt it cancelled (positive). */
  debtCancelled: number;
  /** Whether the structured e-invoice was produced; none when e-invoicing was off. */
  einvoicingStatus?: EInvoicingStatus | undefined;
  /** Which of its files (PDF, e-invoice XML) are ready to download. */
  files: DocumentFiles;
  /** When it was issued. */
  finalizedAt?: Date | undefined;
  /** The credit note's id. */
  id: CreditNoteId;
  /** The invoice it credits: `GET /api/v2/invoices/{id}`. */
  invoice: InvoiceRef;
  /** Its lines, as issued; read on a single note, absent from lists. */
  lines?: DocumentLine[] | undefined;
  /** A note printed on it. */
  memo?: string | undefined;
  /** Its number as printed. */
  number: string;
  /** Who issued it, and why. */
  origin: CreditNoteOrigin;
  /** Why it was issued. */
  reason?: string | undefined;
  /**
   * Where the money of a refund note stands; read on a single note, absent from lists and on
   * other notes.
   */
  refundStatus?: RefundStatus | undefined;
  /**
   * Of the total, what is to be refunded in money (positive): `refund_status` says whether
   * the money moved.
   */
  refunded: number;
  /** Where it is. */
  status: CreditNoteStatus;
  /** The subscription its invoice bills; absent for a one-off invoice's. */
  subscription?: SubscriptionRef | undefined;
  /** Before tax. */
  subtotal: number;
  /** The tax given back. */
  tax: number;
  /** Its tax, one entry per rate. */
  taxes: DocumentTax[];
  /** `subtotal + tax`. */
  total: number;
  /** How the credited amount goes back to the customer. */
  type: CreditNoteType;
  /** When it last changed. */
  updatedAt?: Date | undefined;
  /** When it was voided. */
  voidedAt?: Date | undefined;
}

/** Converts `CreditNote` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditNoteSerializer = {
  parse(json: any, path = "$"): CreditNote {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "created_at",
        "credited",
        "currency",
        "custom_properties",
        "customer",
        "customer_details",
        "debt_cancelled",
        "einvoicing_status",
        "files",
        "finalized_at",
        "id",
        "invoice",
        "lines",
        "memo",
        "number",
        "origin",
        "reason",
        "refund_status",
        "refunded",
        "status",
        "subscription",
        "subtotal",
        "tax",
        "taxes",
        "total",
        "type",
        "updated_at",
        "voided_at",
      ]),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      credited: decodeInteger(json["credited"], path, "credited"),
      currency: decodeString(json["currency"], path, "currency"),
      customProperties: decodeMap(
        json["custom_properties"],
        path,
        "custom_properties",
        (entry: any) => entry
      ),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      customerDetails: DocumentCustomerSerializer.parse(
        json["customer_details"],
        decodePath(path, "customer_details")
      ),
      debtCancelled: decodeInteger(json["debt_cancelled"], path, "debt_cancelled"),
      einvoicingStatus:
        json["einvoicing_status"] != null
          ? EInvoicingStatusSerializer.parse(
              json["einvoicing_status"],
              decodePath(path, "einvoicing_status")
            )
          : undefined,
      files: DocumentFilesSerializer.parse(json["files"], decodePath(path, "files")),
      finalizedAt:
        json["finalized_at"] != null
          ? decodeDateTime(json["finalized_at"], path, "finalized_at")
          : undefined,
      id: CreditNoteIdSerializer.parse(json["id"], decodePath(path, "id")),
      invoice: InvoiceRefSerializer.parse(json["invoice"], decodePath(path, "invoice")),
      lines:
        json["lines"] != null
          ? decodeList(json["lines"], path, "lines", (item: any, p: string, i: number) =>
              DocumentLineSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      memo: json["memo"] != null ? decodeString(json["memo"], path, "memo") : undefined,
      number: decodeString(json["number"], path, "number"),
      origin: CreditNoteOriginSerializer.parse(
        json["origin"],
        decodePath(path, "origin")
      ),
      reason:
        json["reason"] != null ? decodeString(json["reason"], path, "reason") : undefined,
      refundStatus:
        json["refund_status"] != null
          ? RefundStatusSerializer.parse(
              json["refund_status"],
              decodePath(path, "refund_status")
            )
          : undefined,
      refunded: decodeInteger(json["refunded"], path, "refunded"),
      status: CreditNoteStatusSerializer.parse(
        json["status"],
        decodePath(path, "status")
      ),
      subscription:
        json["subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["subscription"],
              decodePath(path, "subscription")
            )
          : undefined,
      subtotal: decodeInteger(json["subtotal"], path, "subtotal"),
      tax: decodeInteger(json["tax"], path, "tax"),
      taxes: decodeList(json["taxes"], path, "taxes", (item: any, p: string, i: number) =>
        DocumentTaxSerializer.parse(item, decodePath(p, i))
      ),
      total: decodeInteger(json["total"], path, "total"),
      type: CreditNoteTypeSerializer.parse(json["type"], decodePath(path, "type")),
      updatedAt:
        json["updated_at"] != null
          ? decodeDateTime(json["updated_at"], path, "updated_at")
          : undefined,
      voidedAt:
        json["voided_at"] != null
          ? decodeDateTime(json["voided_at"], path, "voided_at")
          : undefined,
    };
  },

  serialize(value: CreditNote): any {
    return {
      ...extraProperties(value, [
        "createdAt",
        "credited",
        "currency",
        "customProperties",
        "customer",
        "customerDetails",
        "debtCancelled",
        "einvoicingStatus",
        "files",
        "finalizedAt",
        "id",
        "invoice",
        "lines",
        "memo",
        "number",
        "origin",
        "reason",
        "refundStatus",
        "refunded",
        "status",
        "subscription",
        "subtotal",
        "tax",
        "taxes",
        "total",
        "type",
        "updatedAt",
        "voidedAt",
      ]),
      created_at: value.createdAt,
      credited: value.credited,
      currency: value.currency,
      custom_properties: value.customProperties,
      customer: CustomerRefSerializer.serialize(value.customer),
      customer_details: DocumentCustomerSerializer.serialize(value.customerDetails),
      debt_cancelled: value.debtCancelled,
      einvoicing_status:
        value.einvoicingStatus != null
          ? EInvoicingStatusSerializer.serialize(value.einvoicingStatus)
          : undefined,
      files: DocumentFilesSerializer.serialize(value.files),
      finalized_at: value.finalizedAt,
      id: CreditNoteIdSerializer.serialize(value.id),
      invoice: InvoiceRefSerializer.serialize(value.invoice),
      lines:
        value.lines != null
          ? value.lines.map((item: any) => DocumentLineSerializer.serialize(item))
          : undefined,
      memo: value.memo,
      number: value.number,
      origin: CreditNoteOriginSerializer.serialize(value.origin),
      reason: value.reason,
      refund_status:
        value.refundStatus != null
          ? RefundStatusSerializer.serialize(value.refundStatus)
          : undefined,
      refunded: value.refunded,
      status: CreditNoteStatusSerializer.serialize(value.status),
      subscription:
        value.subscription != null
          ? SubscriptionRefSerializer.serialize(value.subscription)
          : undefined,
      subtotal: value.subtotal,
      tax: value.tax,
      taxes: value.taxes.map((item: any) => DocumentTaxSerializer.serialize(item)),
      total: value.total,
      type: CreditNoteTypeSerializer.serialize(value.type),
      updated_at: value.updatedAt,
      voided_at: value.voidedAt,
    };
  },
};
