// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Why a grant ended: `withdrawn` its subscription never started; `subscription_ended` its
 * subscription ended; `window_ended` its window is over; `revoked` ended early on request;
 * `plan_changed` its subscription moved off the plans its coupon is restricted to.
 */
export const OfferGrantEndReason = {
  Withdrawn: "withdrawn",
  SubscriptionEnded: "subscription_ended",
  WindowEnded: "window_ended",
  Revoked: "revoked",
  PlanChanged: "plan_changed",
} as const;
export type OfferGrantEndReason =
  | (typeof OfferGrantEndReason)[keyof typeof OfferGrantEndReason]
  | (string & {});

/** Converts `OfferGrantEndReason` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferGrantEndReasonSerializer = {
  parse(json: any, path = "$"): OfferGrantEndReason {
    return decodeString(json, path);
  },

  serialize(value: OfferGrantEndReason): any {
    return value;
  },
};
