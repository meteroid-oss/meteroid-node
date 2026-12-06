// this file is @generated
import { decodeString } from "../decode.js";
/** The status a one-off invoice is created in. */
export const NewInvoiceStatus = {
  Draft: "draft",
  Finalized: "finalized",
} as const;
export type NewInvoiceStatus = (typeof NewInvoiceStatus)[keyof typeof NewInvoiceStatus];

/** Converts `NewInvoiceStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const NewInvoiceStatusSerializer = {
  parse(json: any, path = "$"): NewInvoiceStatus {
    return decodeString(json, path) as NewInvoiceStatus;
  },

  serialize(value: NewInvoiceStatus | (string & {})): any {
    return value;
  },
};
