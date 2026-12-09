// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where the money of a refund note stands: `not_started`, no refund was made (the note was
 * issued without `refund`, or its refund was refused); `pending`, on its way through the
 * payment provider; `succeeded`, all of `refunded` given back; `failed`, the provider refused
 * it. A provider's webhook moves it from `pending`; `refund.*` webhooks follow each step.
 */
export const RefundStatus = {
  NotStarted: "not_started",
  Pending: "pending",
  Succeeded: "succeeded",
  Failed: "failed",
} as const;
export type RefundStatus =
  | (typeof RefundStatus)[keyof typeof RefundStatus]
  | (string & {});

/** Converts `RefundStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const RefundStatusSerializer = {
  parse(json: any, path = "$"): RefundStatus {
    return decodeString(json, path);
  },

  serialize(value: RefundStatus): any {
    return value;
  },
};
