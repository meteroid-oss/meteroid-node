// this file is @generated
import { decodeString } from "../decode.js";
/**
 * A part of a preview that could not be priced, left out of it: `invoice` the invoice the change
 * issues; `credit_note` the credit note it issues; `next_invoice` the renewal under it;
 * `subscription_after` the subscription it leaves, which then reads the new charges on the
 * subscription as it stands, its MRR possibly left out.
 */
export const PreviewPart = {
  Invoice: "invoice",
  CreditNote: "credit_note",
  NextInvoice: "next_invoice",
  SubscriptionAfter: "subscription_after",
} as const;
export type PreviewPart = (typeof PreviewPart)[keyof typeof PreviewPart] | (string & {});

/** Converts `PreviewPart` values from (`parse`) and to (`serialize`) their JSON form. */
export const PreviewPartSerializer = {
  parse(json: any, path = "$"): PreviewPart {
    return decodeString(json, path);
  },

  serialize(value: PreviewPart): any {
    return value;
  },
};
