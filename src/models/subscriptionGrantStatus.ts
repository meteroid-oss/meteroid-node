// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a subscription's grant stands: `scheduled` its window, or the subscription, has not
 * started; `active`; `ended` its window is over, it was ended early, or it ended with the
 * subscription; `withdrawn` the subscription never started.
 */
export const SubscriptionGrantStatus = {
  Scheduled: "scheduled",
  Active: "active",
  Ended: "ended",
  Withdrawn: "withdrawn",
} as const;
export type SubscriptionGrantStatus =
  | (typeof SubscriptionGrantStatus)[keyof typeof SubscriptionGrantStatus]
  | (string & {});

/** Converts `SubscriptionGrantStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionGrantStatusSerializer = {
  parse(json: any, path = "$"): SubscriptionGrantStatus {
    return decodeString(json, path);
  },

  serialize(value: SubscriptionGrantStatus): any {
    return value;
  },
};
