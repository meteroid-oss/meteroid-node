// this file is @generated
import { decodeString } from "../decode.js";
/** Why a grant ended. */
export const OfferGrantEndReason = {
  Withdrawn: "WITHDRAWN",
  SubscriptionEnded: "SUBSCRIPTION_ENDED",
  WindowEnded: "WINDOW_ENDED",
  Revoked: "REVOKED",
  PlanChanged: "PLAN_CHANGED",
} as const;
export type OfferGrantEndReason =
  (typeof OfferGrantEndReason)[keyof typeof OfferGrantEndReason];

/** Converts `OfferGrantEndReason` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferGrantEndReasonSerializer = {
  parse(json: any, path = "$"): OfferGrantEndReason {
    return decodeString(json, path) as OfferGrantEndReason;
  },

  serialize(value: OfferGrantEndReason | (string & {})): any {
    return value;
  },
};
