// this file is @generated
import { decodeObject } from "../decode.js";
import { type DaysDuration, DaysDurationSerializer } from "./daysDuration.js";
import { type ForeverDuration, ForeverDurationSerializer } from "./foreverDuration.js";
import { type InvoicesDuration, InvoicesDurationSerializer } from "./invoicesDuration.js";
import { type MonthsDuration, MonthsDurationSerializer } from "./monthsDuration.js";
import {
  type UntilBillingStartsDuration,
  UntilBillingStartsDurationSerializer,
} from "./untilBillingStartsDuration.js";

export interface DurationForever extends ForeverDuration {
  type: "forever";
}
export interface DurationDays extends DaysDuration {
  type: "days";
}
export interface DurationMonths extends MonthsDuration {
  type: "months";
}
export interface DurationUntilBillingStarts extends UntilBillingStartsDuration {
  type: "until_billing_starts";
}
export interface DurationInvoices extends InvoicesDuration {
  type: "invoices";
}

/**
 * How long something lasts from where it counts: `forever`, `days`, `months`,
 * `until_billing_starts`, or the first `invoices` (coupons made before durations in months).
 */
export type Duration =
  | DurationForever
  | DurationDays
  | DurationMonths
  | DurationUntilBillingStarts
  | DurationInvoices;

/** Converts `Duration` values from (`parse`) and to (`serialize`) their JSON form. */
export const DurationSerializer = {
  parse(json: any, path = "$"): Duration {
    decodeObject(json, path);
    switch (json["type"]) {
      case "forever":
        return {
          ...ForeverDurationSerializer.parse(json, path),
          type: "forever",
        };
      case "days":
        return {
          ...DaysDurationSerializer.parse(json, path),
          type: "days",
        };
      case "months":
        return {
          ...MonthsDurationSerializer.parse(json, path),
          type: "months",
        };
      case "until_billing_starts":
        return {
          ...UntilBillingStartsDurationSerializer.parse(json, path),
          type: "until_billing_starts",
        };
      case "invoices":
        return {
          ...InvoicesDurationSerializer.parse(json, path),
          type: "invoices",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: Duration): any {
    switch (value.type) {
      case "forever":
        return {
          ...ForeverDurationSerializer.serialize(value),
          type: "forever",
        };
      case "days":
        return {
          ...DaysDurationSerializer.serialize(value),
          type: "days",
        };
      case "months":
        return {
          ...MonthsDurationSerializer.serialize(value),
          type: "months",
        };
      case "until_billing_starts":
        return {
          ...UntilBillingStartsDurationSerializer.serialize(value),
          type: "until_billing_starts",
        };
      case "invoices":
        return {
          ...InvoicesDurationSerializer.serialize(value),
          type: "invoices",
        };
      default:
        return value;
    }
  },
};
