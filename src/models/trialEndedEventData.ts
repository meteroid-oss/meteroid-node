// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
import { type SubscriptionId, SubscriptionIdSerializer } from "./subscriptionId.js";
import { type TrialEndOutcome, TrialEndOutcomeSerializer } from "./trialEndOutcome.js";
/**
 * A subscription's trial ended, and how; sent again when an outcome awaiting a payment or a
 * decision resolves.
 */
export interface TrialEndedEventData {
  customerId: CustomerId;
  endedAt: Date;
  outcome: TrialEndOutcome | (string & {});
  subscriptionId: SubscriptionId;
  /** The trial's end, exclusive. */
  trialEnd: string;
  /** The trial offer it was redeemed from. */
  trialOfferId?: string | null | undefined;
}

/** Converts `TrialEndedEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialEndedEventDataSerializer = {
  parse(json: any, path = "$"): TrialEndedEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "customer_id",
        "ended_at",
        "outcome",
        "subscription_id",
        "trial_end",
        "trial_offer_id",
      ]),
      customerId: CustomerIdSerializer.parse(
        json["customer_id"],
        decodePath(path, "customer_id")
      ),
      endedAt: decodeDateTime(json["ended_at"], path, "ended_at"),
      outcome: TrialEndOutcomeSerializer.parse(
        json["outcome"],
        decodePath(path, "outcome")
      ),
      subscriptionId: SubscriptionIdSerializer.parse(
        json["subscription_id"],
        decodePath(path, "subscription_id")
      ),
      trialEnd: decodeString(json["trial_end"], path, "trial_end"),
      trialOfferId:
        json["trial_offer_id"] != null
          ? decodeString(json["trial_offer_id"], path, "trial_offer_id")
          : json["trial_offer_id"],
    };
  },

  serialize(value: TrialEndedEventData): any {
    return {
      ...extraProperties(value, [
        "customerId",
        "endedAt",
        "outcome",
        "subscriptionId",
        "trialEnd",
        "trialOfferId",
      ]),
      customer_id: CustomerIdSerializer.serialize(value.customerId),
      ended_at: value.endedAt,
      outcome: TrialEndOutcomeSerializer.serialize(value.outcome),
      subscription_id: SubscriptionIdSerializer.serialize(value.subscriptionId),
      trial_end: value.trialEnd,
      trial_offer_id: value.trialOfferId,
    };
  },
};
