// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
import { type SubscriptionId, SubscriptionIdSerializer } from "./subscriptionId.js";
/** A subscription's trial ends soon. */
export interface TrialEndingEventData {
  /**
   * When billing starts, the trial converting at its end; absent when its end cancels the
   * subscription or waits for a decision.
   */
  billingStartsOn?: string | null | undefined;
  customerId: CustomerId;
  /** Whether the trial billed nothing: always for a trial started now. */
  free: boolean;
  /** Whether the subscription has a payment method it is charged or invoiced with. */
  hasPaymentMethod?: boolean | null | undefined;
  subscriptionId: SubscriptionId;
  /** The trial's end, exclusive. */
  trialEnd: string;
  /** The trial offer it was redeemed from. */
  trialOfferId?: string | null | undefined;
}

/** Converts `TrialEndingEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialEndingEventDataSerializer = {
  parse(json: any, path = "$"): TrialEndingEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "billing_starts_on",
        "customer_id",
        "free",
        "has_payment_method",
        "subscription_id",
        "trial_end",
        "trial_offer_id",
      ]),
      billingStartsOn:
        json["billing_starts_on"] != null
          ? decodeString(json["billing_starts_on"], path, "billing_starts_on")
          : json["billing_starts_on"],
      customerId: CustomerIdSerializer.parse(
        json["customer_id"],
        decodePath(path, "customer_id")
      ),
      free: decodeBoolean(json["free"], path, "free"),
      hasPaymentMethod:
        json["has_payment_method"] != null
          ? decodeBoolean(json["has_payment_method"], path, "has_payment_method")
          : json["has_payment_method"],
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

  serialize(value: TrialEndingEventData): any {
    return {
      ...extraProperties(value, [
        "billingStartsOn",
        "customerId",
        "free",
        "hasPaymentMethod",
        "subscriptionId",
        "trialEnd",
        "trialOfferId",
      ]),
      billing_starts_on: value.billingStartsOn,
      customer_id: CustomerIdSerializer.serialize(value.customerId),
      free: value.free,
      has_payment_method: value.hasPaymentMethod,
      subscription_id: SubscriptionIdSerializer.serialize(value.subscriptionId),
      trial_end: value.trialEnd,
      trial_offer_id: value.trialOfferId,
    };
  },
};
