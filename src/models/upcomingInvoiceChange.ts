// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What the next invoice settles besides renewing the period: `ends`, the subscription's final
 * invoice (cancelled, or reaching its end date); `plan_change`, a scheduled plan change takes
 * effect on its date; `amendment`, a scheduled amendment does.
 */
export const UpcomingInvoiceChange = {
  Ends: "ends",
  PlanChange: "plan_change",
  Amendment: "amendment",
} as const;
export type UpcomingInvoiceChange =
  | (typeof UpcomingInvoiceChange)[keyof typeof UpcomingInvoiceChange]
  | (string & {});

/** Converts `UpcomingInvoiceChange` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpcomingInvoiceChangeSerializer = {
  parse(json: any, path = "$"): UpcomingInvoiceChange {
    return decodeString(json, path);
  },

  serialize(value: UpcomingInvoiceChange): any {
    return value;
  },
};
