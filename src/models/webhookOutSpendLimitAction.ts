// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What a spend limit's owner wants once it is reached. Meteroid only reports it: your product
 * stops usage, or not.
 */
export const WebhookOutSpendLimitAction = {
  Notify: "notify",
  Stop: "stop",
} as const;
export type WebhookOutSpendLimitAction =
  (typeof WebhookOutSpendLimitAction)[keyof typeof WebhookOutSpendLimitAction];

/** Converts `WebhookOutSpendLimitAction` values from (`parse`) and to (`serialize`) their JSON form. */
export const WebhookOutSpendLimitActionSerializer = {
  parse(json: any, path = "$"): WebhookOutSpendLimitAction {
    return decodeString(json, path) as WebhookOutSpendLimitAction;
  },

  serialize(value: WebhookOutSpendLimitAction | (string & {})): any {
    return value;
  },
};
