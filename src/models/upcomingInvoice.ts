// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type BilledFirst, BilledFirstSerializer } from "./billedFirst.js";
import { type DocumentCoupon, DocumentCouponSerializer } from "./documentCoupon.js";
import { type DocumentLine, DocumentLineSerializer } from "./documentLine.js";
import { type DocumentTax, DocumentTaxSerializer } from "./documentTax.js";
import { type PlanRef, PlanRefSerializer } from "./planRef.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
import { type UpcomingCredit, UpcomingCreditSerializer } from "./upcomingCredit.js";
import {
  type UpcomingInvoiceChange,
  UpcomingInvoiceChangeSerializer,
} from "./upcomingInvoiceChange.js";
/**
 * A subscription's next invoice as it would be issued today: its fixed charges for the next
 * period, the usage of the current one so far, the changes scheduled by its date, and the credit
 * it would draw once every invoice billed before it drew its own. Amounts in minor units.
 */
export interface UpcomingInvoice {
  /** What is left to pay once credit applies. */
  amountDue: number;
  /** Credit drawn on the taxed total. */
  appliedCredits: number;
  /** The pending invoices billed first that draw on the same credit. */
  billedFirst?: BilledFirst[] | undefined;
  /** What it settles besides a renewal; absent for a plain renewal. */
  change?: UpcomingInvoiceChange | undefined;
  coupons?: DocumentCoupon[] | undefined;
  /** The credit is shared with other pending invoices, so the amounts after it are estimates. */
  creditEstimateShared: boolean;
  /** The credit drawn, by kind, in draw order. */
  credits: UpcomingCredit[];
  /** ISO 4217. */
  currency: string;
  /** What discounts and coupons take off. */
  discount: number;
  /** `finalized_on` plus `net_terms`. */
  dueDate: string;
  /**
   * When it is finalized, issued and dated (and charged, when charged automatically):
   * `invoice_date` plus the invoicing entity's grace period (24 hours unless set otherwise),
   * which leaves time for late usage events.
   */
  finalizedOn: string;
  /**
   * The boundary it bills at: the current period's end, or the end date of a final invoice
   * (`change: ends`). The invoice is issued, and dated, on `finalized_on`.
   */
  invoiceDate: string;
  /** False when nothing will be invoiced: a subscription that never activated ends without one. */
  invoiced: boolean;
  lines: DocumentLine[];
  netTerms: number;
  /** The plan a scheduled plan change moves to. */
  newPlan?: PlanRef | undefined;
  /** The day after the last its lines bill, exclusive. */
  periodEnd: string;
  /**
   * The first day its lines bill, as on the invoice it becomes: a fee billed in advance bills
   * the next period, usage the current one. The current period's start when it bills no days.
   */
  periodStart: string;
  /** The plan the subscription is on now. */
  plan: PlanRef;
  /** Promotional credit drawn before tax. */
  promotionalCredits: number;
  subscription: SubscriptionRef;
  /** The lines' total before discounts, credit and tax. */
  subtotal: number;
  tax: number;
  taxes?: DocumentTax[] | undefined;
  /** The total, tax included. */
  total: number;
}

/** Converts `UpcomingInvoice` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpcomingInvoiceSerializer = {
  parse(json: any, path = "$"): UpcomingInvoice {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount_due",
        "applied_credits",
        "billed_first",
        "change",
        "coupons",
        "credit_estimate_shared",
        "credits",
        "currency",
        "discount",
        "due_date",
        "finalized_on",
        "invoice_date",
        "invoiced",
        "lines",
        "net_terms",
        "new_plan",
        "period_end",
        "period_start",
        "plan",
        "promotional_credits",
        "subscription",
        "subtotal",
        "tax",
        "taxes",
        "total",
      ]),
      amountDue: decodeInteger(json["amount_due"], path, "amount_due"),
      appliedCredits: decodeInteger(json["applied_credits"], path, "applied_credits"),
      billedFirst:
        json["billed_first"] != null
          ? decodeList(
              json["billed_first"],
              path,
              "billed_first",
              (item: any, p: string, i: number) =>
                BilledFirstSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      change:
        json["change"] != null
          ? UpcomingInvoiceChangeSerializer.parse(
              json["change"],
              decodePath(path, "change")
            )
          : undefined,
      coupons:
        json["coupons"] != null
          ? decodeList(
              json["coupons"],
              path,
              "coupons",
              (item: any, p: string, i: number) =>
                DocumentCouponSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      creditEstimateShared: decodeBoolean(
        json["credit_estimate_shared"],
        path,
        "credit_estimate_shared"
      ),
      credits: decodeList(
        json["credits"],
        path,
        "credits",
        (item: any, p: string, i: number) =>
          UpcomingCreditSerializer.parse(item, decodePath(p, i))
      ),
      currency: decodeString(json["currency"], path, "currency"),
      discount: decodeInteger(json["discount"], path, "discount"),
      dueDate: decodeString(json["due_date"], path, "due_date"),
      finalizedOn: decodeString(json["finalized_on"], path, "finalized_on"),
      invoiceDate: decodeString(json["invoice_date"], path, "invoice_date"),
      invoiced: decodeBoolean(json["invoiced"], path, "invoiced"),
      lines: decodeList(json["lines"], path, "lines", (item: any, p: string, i: number) =>
        DocumentLineSerializer.parse(item, decodePath(p, i))
      ),
      netTerms: decodeInteger(json["net_terms"], path, "net_terms"),
      newPlan:
        json["new_plan"] != null
          ? PlanRefSerializer.parse(json["new_plan"], decodePath(path, "new_plan"))
          : undefined,
      periodEnd: decodeString(json["period_end"], path, "period_end"),
      periodStart: decodeString(json["period_start"], path, "period_start"),
      plan: PlanRefSerializer.parse(json["plan"], decodePath(path, "plan")),
      promotionalCredits: decodeInteger(
        json["promotional_credits"],
        path,
        "promotional_credits"
      ),
      subscription: SubscriptionRefSerializer.parse(
        json["subscription"],
        decodePath(path, "subscription")
      ),
      subtotal: decodeInteger(json["subtotal"], path, "subtotal"),
      tax: decodeInteger(json["tax"], path, "tax"),
      taxes:
        json["taxes"] != null
          ? decodeList(json["taxes"], path, "taxes", (item: any, p: string, i: number) =>
              DocumentTaxSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      total: decodeInteger(json["total"], path, "total"),
    };
  },

  serialize(value: UpcomingInvoice): any {
    return {
      ...extraProperties(value, [
        "amountDue",
        "appliedCredits",
        "billedFirst",
        "change",
        "coupons",
        "creditEstimateShared",
        "credits",
        "currency",
        "discount",
        "dueDate",
        "finalizedOn",
        "invoiceDate",
        "invoiced",
        "lines",
        "netTerms",
        "newPlan",
        "periodEnd",
        "periodStart",
        "plan",
        "promotionalCredits",
        "subscription",
        "subtotal",
        "tax",
        "taxes",
        "total",
      ]),
      amount_due: value.amountDue,
      applied_credits: value.appliedCredits,
      billed_first:
        value.billedFirst != null
          ? value.billedFirst.map((item: any) => BilledFirstSerializer.serialize(item))
          : undefined,
      change:
        value.change != null
          ? UpcomingInvoiceChangeSerializer.serialize(value.change)
          : undefined,
      coupons:
        value.coupons != null
          ? value.coupons.map((item: any) => DocumentCouponSerializer.serialize(item))
          : undefined,
      credit_estimate_shared: value.creditEstimateShared,
      credits: value.credits.map((item: any) => UpcomingCreditSerializer.serialize(item)),
      currency: value.currency,
      discount: value.discount,
      due_date: value.dueDate,
      finalized_on: value.finalizedOn,
      invoice_date: value.invoiceDate,
      invoiced: value.invoiced,
      lines: value.lines.map((item: any) => DocumentLineSerializer.serialize(item)),
      net_terms: value.netTerms,
      new_plan:
        value.newPlan != null ? PlanRefSerializer.serialize(value.newPlan) : undefined,
      period_end: value.periodEnd,
      period_start: value.periodStart,
      plan: PlanRefSerializer.serialize(value.plan),
      promotional_credits: value.promotionalCredits,
      subscription: SubscriptionRefSerializer.serialize(value.subscription),
      subtotal: value.subtotal,
      tax: value.tax,
      taxes:
        value.taxes != null
          ? value.taxes.map((item: any) => DocumentTaxSerializer.serialize(item))
          : undefined,
      total: value.total,
    };
  },
};
