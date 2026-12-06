// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where the quote is: `draft` being written; `pending` sent, waiting for its signatures;
 * `accepted` signed; `declined` by the customer; `expired` unsigned past its expiry;
 * `cancelled` withdrawn.
 */
export const QuoteStatus = {
  Draft: "draft",
  Pending: "pending",
  Accepted: "accepted",
  Declined: "declined",
  Expired: "expired",
  Cancelled: "cancelled",
} as const;
export type QuoteStatus = (typeof QuoteStatus)[keyof typeof QuoteStatus] | (string & {});

/** Converts `QuoteStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteStatusSerializer = {
  parse(json: any, path = "$"): QuoteStatus {
    return decodeString(json, path);
  },

  serialize(value: QuoteStatus): any {
    return value;
  },
};
