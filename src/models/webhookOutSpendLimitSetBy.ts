// this file is @generated
import { decodeString } from "../decode.js";
/** Who set a spend limit: you, or the customer from the portal (or you on their behalf). */
export const WebhookOutSpendLimitSetBy = {
  Tenant: "tenant",
  Customer: "customer",
} as const;
export type WebhookOutSpendLimitSetBy =
  (typeof WebhookOutSpendLimitSetBy)[keyof typeof WebhookOutSpendLimitSetBy];

/** Converts `WebhookOutSpendLimitSetBy` values from (`parse`) and to (`serialize`) their JSON form. */
export const WebhookOutSpendLimitSetBySerializer = {
  parse(json: any, path = "$"): WebhookOutSpendLimitSetBy {
    return decodeString(json, path) as WebhookOutSpendLimitSetBy;
  },

  serialize(value: WebhookOutSpendLimitSetBy | (string & {})): any {
    return value;
  },
};
