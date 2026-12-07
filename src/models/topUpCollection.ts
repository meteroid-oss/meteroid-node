// this file is @generated
import { decodeString } from "../decode.js";
/**
 * How a top-up is paid: `charge` a saved payment method now, or `send_invoice` and grant the
 * credit once it is paid.
 */
export const TopUpCollection = {
  Charge: "charge",
  SendInvoice: "send_invoice",
} as const;
export type TopUpCollection = (typeof TopUpCollection)[keyof typeof TopUpCollection];

/** Converts `TopUpCollection` values from (`parse`) and to (`serialize`) their JSON form. */
export const TopUpCollectionSerializer = {
  parse(json: any, path = "$"): TopUpCollection {
    return decodeString(json, path) as TopUpCollection;
  },

  serialize(value: TopUpCollection | (string & {})): any {
    return value;
  },
};
