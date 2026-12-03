// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import { type EventType, EventTypeSerializer } from "./eventType.js";
import {
  type TrialEndingEventData,
  TrialEndingEventDataSerializer,
} from "./trialEndingEventData.js";

export interface TrialEndingWebhookEvent extends TrialEndingEventData {
  id: EventId;
  timestamp: Date;
  type: EventType | (string & {});
}

/** Converts `TrialEndingWebhookEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialEndingWebhookEventSerializer = {
  parse(json: any, path = "$"): TrialEndingWebhookEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "id",
        "timestamp",
        "type",
        "billing_starts_on",
        "customer_id",
        "free",
        "has_payment_method",
        "subscription_id",
        "trial_end",
        "trial_offer_id",
      ]),
      ...pickProperties(TrialEndingEventDataSerializer.parse(json, path), [
        "billingStartsOn",
        "customerId",
        "free",
        "hasPaymentMethod",
        "subscriptionId",
        "trialEnd",
        "trialOfferId",
      ]),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
      type: EventTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: TrialEndingWebhookEvent): any {
    return {
      ...extraProperties(value, [
        "id",
        "timestamp",
        "type",
        "billingStartsOn",
        "customerId",
        "free",
        "hasPaymentMethod",
        "subscriptionId",
        "trialEnd",
        "trialOfferId",
      ]),
      ...pickProperties(TrialEndingEventDataSerializer.serialize(value), [
        "billing_starts_on",
        "customer_id",
        "free",
        "has_payment_method",
        "subscription_id",
        "trial_end",
        "trial_offer_id",
      ]),
      id: EventIdSerializer.serialize(value.id),
      timestamp: value.timestamp,
      type: EventTypeSerializer.serialize(value.type),
    };
  },
};
