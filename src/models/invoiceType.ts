// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Why an invoice was issued: `recurring`, a period of a subscription; `one_off`, by hand or
 * for a purchase; `adjustment`, what a subscription change billed at once (prorated seats, a
 * plan or level change…); `usage_threshold`, usage billed early, past its threshold; `final`,
 * what a subscription ended at once consumed after its period's own invoice.
 */
export const InvoiceType = {
  Recurring: "recurring",
  OneOff: "one_off",
  Adjustment: "adjustment",
  UsageThreshold: "usage_threshold",
  Final: "final",
} as const;
export type InvoiceType = (typeof InvoiceType)[keyof typeof InvoiceType] | (string & {});

/** Converts `InvoiceType` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoiceTypeSerializer = {
  parse(json: any, path = "$"): InvoiceType {
    return decodeString(json, path);
  },

  serialize(value: InvoiceType): any {
    return value;
  },
};
