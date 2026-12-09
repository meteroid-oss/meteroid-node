// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CreditNoteRef, CreditNoteRefSerializer } from "./creditNoteRef.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type DocumentCoupon, DocumentCouponSerializer } from "./documentCoupon.js";
import { type DocumentCustomer, DocumentCustomerSerializer } from "./documentCustomer.js";
import { type DocumentFiles, DocumentFilesSerializer } from "./documentFiles.js";
import { type DocumentLine, DocumentLineSerializer } from "./documentLine.js";
import { type DocumentTax, DocumentTaxSerializer } from "./documentTax.js";
import { type DunningStatus, DunningStatusSerializer } from "./dunningStatus.js";
import { type EInvoicingStatus, EInvoicingStatusSerializer } from "./eInvoicingStatus.js";
import { type InvoiceId, InvoiceIdSerializer } from "./invoiceId.js";
import { type InvoicePayment, InvoicePaymentSerializer } from "./invoicePayment.js";
import { type InvoiceRef, InvoiceRefSerializer } from "./invoiceRef.js";
import { type InvoiceStatus, InvoiceStatusSerializer } from "./invoiceStatus.js";
import { type InvoiceType, InvoiceTypeSerializer } from "./invoiceType.js";
import { type PaymentStatus, PaymentStatusSerializer } from "./paymentStatus.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/**
 * An invoice, its amounts in minor units of its currency. Lists carry what the invoice itself
 * holds; `lines`, `payments` and `credit_notes` are read on a single one.
 */
export interface Invoice {
  /** `total + carried_balance - applied_credits - amount_paid`. */
  amountDue: number;
  /** What payments (and credit notes cancelling its debt) settled of it. */
  amountPaid: number;
  /** Paid credit drawn on it, after tax. */
  appliedCredits: number;
  /**
   * Whether it is charged automatically to its subscription's payment method, first and on
   * each retry; `false`: never, until set back (`dunning_status: paused` while it is due).
   */
  autoCollection: boolean;
  /** Debts carried in from earlier invoices, less a debt it carried to a later one. */
  carriedBalance: number;
  /** The consolidated invoice this draft was merged into, which bills it in its place. */
  consolidatedInto?: InvoiceRef | undefined;
  /** The invoice reissued in place of this one. */
  correctedBy?: InvoiceRef | undefined;
  /** The invoice this one corrects (cancelled by a credit note and reissued as this one). */
  corrects?: InvoiceRef | undefined;
  /** The coupons it applied. */
  coupons: DocumentCoupon[];
  /** When it was created, as a draft or issued at once. */
  createdAt: Date;
  /** The credit notes issued against it: `GET /api/v2/credit-notes/{id}`. */
  creditNotes?: CreditNoteRef[] | undefined;
  /** ISO 4217: every amount of the invoice is in its minor units. */
  currency: string;
  /** Values of the tenant's invoice properties, by key. */
  customProperties: { [key: string]: unknown };
  /** The customer billed. */
  customer: CustomerRef;
  /** The customer as the invoice prints it. */
  customerDetails: DocumentCustomer;
  /** What coupons and discounts took off, before tax. */
  discount: number;
  /**
   * When it is due: `invoice_date` plus `net_terms`, unless set by hand; absent on a draft
   * whose due date is computed when it is issued.
   */
  dueDate?: string | undefined;
  /**
   * Where the automatic charge's retries stand; read on a single invoice, absent from lists
   * and outside dunning (no automatic charge failed and none is paused, or nothing is due).
   */
  dunningStatus?: DunningStatus | undefined;
  /** Whether the structured e-invoice was produced; none when e-invoicing was off. */
  einvoicingStatus?: EInvoicingStatus | undefined;
  /** Which of its files (PDF, e-invoice XML) are ready to download. */
  files: DocumentFiles;
  /** When it was issued. */
  finalizedAt?: Date | undefined;
  /** The invoice's id, `inv_…`. */
  id: InvoiceId;
  /** When it is issued; a draft's, the date finalizing it today would stamp. */
  invoiceDate: string;
  /** Its lines, as issued; read on a single invoice, absent from lists. */
  lines?: DocumentLine[] | undefined;
  /** When it was written off. */
  markedUncollectibleAt?: Date | undefined;
  /** A note printed on the invoice. */
  memo?: string | undefined;
  /** Days it is due after it is issued. */
  netTerms: number;
  /**
   * When the automatic charge is retried next, as the dunning policy plans it; absent once
   * none is planned.
   */
  nextPaymentAttemptAt?: Date | undefined;
  /**
   * Its number as printed, from the invoicing entity's sequence when it is finalized; absent
   * until then, and on an invoice closed or voided without being finalized.
   */
  number?: string | undefined;
  /** When it was paid in full. */
  paidAt?: Date | undefined;
  /**
   * The automatic charges that failed so far (the customer's own attempts are not counted);
   * read on a single invoice, absent from lists.
   */
  paymentAttemptCount?: number | undefined;
  /** What is paid of it. */
  paymentStatus: PaymentStatus;
  /** Its payments and refunds, by when they were processed (those not processed yet first). */
  payments?: InvoicePayment[] | undefined;
  /**
   * The day after the last its lines bill, exclusive (`[period_start, period_end)`); absent on
   * an invoice of no period. Dates are UTC days.
   */
  periodEnd?: string | undefined;
  /**
   * The first day its lines bill (a renewal billing usage in arrears starts on the period it
   * closes), or its own date for an invoice of no period.
   */
  periodStart: string;
  /** Promotional credit taken off before tax. */
  promotionalCredits: number;
  /** The customer's purchase order number, printed on the invoice. */
  purchaseOrder?: string | undefined;
  /**
   * The payment reference a transfer quotes: the number's letters and digits, set when it is
   * finalized.
   */
  reference?: string | undefined;
  /** Where it is in its life. */
  status: InvoiceStatus;
  /** The subscription it bills; absent on a one-off invoice. */
  subscription?: SubscriptionRef | undefined;
  /** Before discounts, credit and tax. */
  subtotal: number;
  /** The tax, the sum of `taxes`. */
  tax: number;
  /** Its prices were quoted tax included. Amounts are net all the same: the tax was carved out. */
  taxInclusive: boolean;
  /** Its tax, one entry per rate. */
  taxes: DocumentTax[];
  /** `subtotal - discount - promotional_credits + tax`. */
  total: number;
  /** Why it was issued. */
  type: InvoiceType;
  /**
   * When it last changed: any edit of a draft (its lines, its customer's details, its annexes),
   * its issue, its payment, its custom properties. What `updated_after` filters on.
   */
  updatedAt: Date;
  /** When it was voided. */
  voidedAt?: Date | undefined;
}

/** Converts `Invoice` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoiceSerializer = {
  parse(json: any, path = "$"): Invoice {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount_due",
        "amount_paid",
        "applied_credits",
        "auto_collection",
        "carried_balance",
        "consolidated_into",
        "corrected_by",
        "corrects",
        "coupons",
        "created_at",
        "credit_notes",
        "currency",
        "custom_properties",
        "customer",
        "customer_details",
        "discount",
        "due_date",
        "dunning_status",
        "einvoicing_status",
        "files",
        "finalized_at",
        "id",
        "invoice_date",
        "lines",
        "marked_uncollectible_at",
        "memo",
        "net_terms",
        "next_payment_attempt_at",
        "number",
        "paid_at",
        "payment_attempt_count",
        "payment_status",
        "payments",
        "period_end",
        "period_start",
        "promotional_credits",
        "purchase_order",
        "reference",
        "status",
        "subscription",
        "subtotal",
        "tax",
        "tax_inclusive",
        "taxes",
        "total",
        "type",
        "updated_at",
        "voided_at",
      ]),
      amountDue: decodeInteger(json["amount_due"], path, "amount_due"),
      amountPaid: decodeInteger(json["amount_paid"], path, "amount_paid"),
      appliedCredits: decodeInteger(json["applied_credits"], path, "applied_credits"),
      autoCollection: decodeBoolean(json["auto_collection"], path, "auto_collection"),
      carriedBalance: decodeInteger(json["carried_balance"], path, "carried_balance"),
      consolidatedInto:
        json["consolidated_into"] != null
          ? InvoiceRefSerializer.parse(
              json["consolidated_into"],
              decodePath(path, "consolidated_into")
            )
          : undefined,
      correctedBy:
        json["corrected_by"] != null
          ? InvoiceRefSerializer.parse(
              json["corrected_by"],
              decodePath(path, "corrected_by")
            )
          : undefined,
      corrects:
        json["corrects"] != null
          ? InvoiceRefSerializer.parse(json["corrects"], decodePath(path, "corrects"))
          : undefined,
      coupons: decodeList(
        json["coupons"],
        path,
        "coupons",
        (item: any, p: string, i: number) =>
          DocumentCouponSerializer.parse(item, decodePath(p, i))
      ),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      creditNotes:
        json["credit_notes"] != null
          ? decodeList(
              json["credit_notes"],
              path,
              "credit_notes",
              (item: any, p: string, i: number) =>
                CreditNoteRefSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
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
      discount: decodeInteger(json["discount"], path, "discount"),
      dueDate:
        json["due_date"] != null
          ? decodeString(json["due_date"], path, "due_date")
          : undefined,
      dunningStatus:
        json["dunning_status"] != null
          ? DunningStatusSerializer.parse(
              json["dunning_status"],
              decodePath(path, "dunning_status")
            )
          : undefined,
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
      id: InvoiceIdSerializer.parse(json["id"], decodePath(path, "id")),
      invoiceDate: decodeString(json["invoice_date"], path, "invoice_date"),
      lines:
        json["lines"] != null
          ? decodeList(json["lines"], path, "lines", (item: any, p: string, i: number) =>
              DocumentLineSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      markedUncollectibleAt:
        json["marked_uncollectible_at"] != null
          ? decodeDateTime(
              json["marked_uncollectible_at"],
              path,
              "marked_uncollectible_at"
            )
          : undefined,
      memo: json["memo"] != null ? decodeString(json["memo"], path, "memo") : undefined,
      netTerms: decodeInteger(json["net_terms"], path, "net_terms"),
      nextPaymentAttemptAt:
        json["next_payment_attempt_at"] != null
          ? decodeDateTime(
              json["next_payment_attempt_at"],
              path,
              "next_payment_attempt_at"
            )
          : undefined,
      number:
        json["number"] != null ? decodeString(json["number"], path, "number") : undefined,
      paidAt:
        json["paid_at"] != null
          ? decodeDateTime(json["paid_at"], path, "paid_at")
          : undefined,
      paymentAttemptCount:
        json["payment_attempt_count"] != null
          ? decodeInteger(json["payment_attempt_count"], path, "payment_attempt_count")
          : undefined,
      paymentStatus: PaymentStatusSerializer.parse(
        json["payment_status"],
        decodePath(path, "payment_status")
      ),
      payments:
        json["payments"] != null
          ? decodeList(
              json["payments"],
              path,
              "payments",
              (item: any, p: string, i: number) =>
                InvoicePaymentSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      periodEnd:
        json["period_end"] != null
          ? decodeString(json["period_end"], path, "period_end")
          : undefined,
      periodStart: decodeString(json["period_start"], path, "period_start"),
      promotionalCredits: decodeInteger(
        json["promotional_credits"],
        path,
        "promotional_credits"
      ),
      purchaseOrder:
        json["purchase_order"] != null
          ? decodeString(json["purchase_order"], path, "purchase_order")
          : undefined,
      reference:
        json["reference"] != null
          ? decodeString(json["reference"], path, "reference")
          : undefined,
      status: InvoiceStatusSerializer.parse(json["status"], decodePath(path, "status")),
      subscription:
        json["subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["subscription"],
              decodePath(path, "subscription")
            )
          : undefined,
      subtotal: decodeInteger(json["subtotal"], path, "subtotal"),
      tax: decodeInteger(json["tax"], path, "tax"),
      taxInclusive: decodeBoolean(json["tax_inclusive"], path, "tax_inclusive"),
      taxes: decodeList(json["taxes"], path, "taxes", (item: any, p: string, i: number) =>
        DocumentTaxSerializer.parse(item, decodePath(p, i))
      ),
      total: decodeInteger(json["total"], path, "total"),
      type: InvoiceTypeSerializer.parse(json["type"], decodePath(path, "type")),
      updatedAt: decodeDateTime(json["updated_at"], path, "updated_at"),
      voidedAt:
        json["voided_at"] != null
          ? decodeDateTime(json["voided_at"], path, "voided_at")
          : undefined,
    };
  },

  serialize(value: Invoice): any {
    return {
      ...extraProperties(value, [
        "amountDue",
        "amountPaid",
        "appliedCredits",
        "autoCollection",
        "carriedBalance",
        "consolidatedInto",
        "correctedBy",
        "corrects",
        "coupons",
        "createdAt",
        "creditNotes",
        "currency",
        "customProperties",
        "customer",
        "customerDetails",
        "discount",
        "dueDate",
        "dunningStatus",
        "einvoicingStatus",
        "files",
        "finalizedAt",
        "id",
        "invoiceDate",
        "lines",
        "markedUncollectibleAt",
        "memo",
        "netTerms",
        "nextPaymentAttemptAt",
        "number",
        "paidAt",
        "paymentAttemptCount",
        "paymentStatus",
        "payments",
        "periodEnd",
        "periodStart",
        "promotionalCredits",
        "purchaseOrder",
        "reference",
        "status",
        "subscription",
        "subtotal",
        "tax",
        "taxInclusive",
        "taxes",
        "total",
        "type",
        "updatedAt",
        "voidedAt",
      ]),
      amount_due: value.amountDue,
      amount_paid: value.amountPaid,
      applied_credits: value.appliedCredits,
      auto_collection: value.autoCollection,
      carried_balance: value.carriedBalance,
      consolidated_into:
        value.consolidatedInto != null
          ? InvoiceRefSerializer.serialize(value.consolidatedInto)
          : undefined,
      corrected_by:
        value.correctedBy != null
          ? InvoiceRefSerializer.serialize(value.correctedBy)
          : undefined,
      corrects:
        value.corrects != null
          ? InvoiceRefSerializer.serialize(value.corrects)
          : undefined,
      coupons: value.coupons.map((item: any) => DocumentCouponSerializer.serialize(item)),
      created_at: value.createdAt,
      credit_notes:
        value.creditNotes != null
          ? value.creditNotes.map((item: any) => CreditNoteRefSerializer.serialize(item))
          : undefined,
      currency: value.currency,
      custom_properties: value.customProperties,
      customer: CustomerRefSerializer.serialize(value.customer),
      customer_details: DocumentCustomerSerializer.serialize(value.customerDetails),
      discount: value.discount,
      due_date: value.dueDate,
      dunning_status:
        value.dunningStatus != null
          ? DunningStatusSerializer.serialize(value.dunningStatus)
          : undefined,
      einvoicing_status:
        value.einvoicingStatus != null
          ? EInvoicingStatusSerializer.serialize(value.einvoicingStatus)
          : undefined,
      files: DocumentFilesSerializer.serialize(value.files),
      finalized_at: value.finalizedAt,
      id: InvoiceIdSerializer.serialize(value.id),
      invoice_date: value.invoiceDate,
      lines:
        value.lines != null
          ? value.lines.map((item: any) => DocumentLineSerializer.serialize(item))
          : undefined,
      marked_uncollectible_at: value.markedUncollectibleAt,
      memo: value.memo,
      net_terms: value.netTerms,
      next_payment_attempt_at: value.nextPaymentAttemptAt,
      number: value.number,
      paid_at: value.paidAt,
      payment_attempt_count: value.paymentAttemptCount,
      payment_status: PaymentStatusSerializer.serialize(value.paymentStatus),
      payments:
        value.payments != null
          ? value.payments.map((item: any) => InvoicePaymentSerializer.serialize(item))
          : undefined,
      period_end: value.periodEnd,
      period_start: value.periodStart,
      promotional_credits: value.promotionalCredits,
      purchase_order: value.purchaseOrder,
      reference: value.reference,
      status: InvoiceStatusSerializer.serialize(value.status),
      subscription:
        value.subscription != null
          ? SubscriptionRefSerializer.serialize(value.subscription)
          : undefined,
      subtotal: value.subtotal,
      tax: value.tax,
      tax_inclusive: value.taxInclusive,
      taxes: value.taxes.map((item: any) => DocumentTaxSerializer.serialize(item)),
      total: value.total,
      type: InvoiceTypeSerializer.serialize(value.type),
      updated_at: value.updatedAt,
      voided_at: value.voidedAt,
    };
  },
};
