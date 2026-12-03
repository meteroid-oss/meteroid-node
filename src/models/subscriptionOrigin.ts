// this file is @generated
import { decodeString } from "../decode.js";
/** What created a subscription, on a `subscription.created` it was not asked for alone. */
export const SubscriptionOrigin = {
  SignupPlanBackfill: "signup_plan_backfill",
} as const;
export type SubscriptionOrigin =
  (typeof SubscriptionOrigin)[keyof typeof SubscriptionOrigin];

/** Converts `SubscriptionOrigin` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionOriginSerializer = {
  parse(json: any, path = "$"): SubscriptionOrigin {
    return decodeString(json, path) as SubscriptionOrigin;
  },

  serialize(value: SubscriptionOrigin | (string & {})): any {
    return value;
  },
};
