// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import { type EventType, EventTypeSerializer } from "./eventType.js";
import {
  type TrialEndedEventData,
  TrialEndedEventDataSerializer,
} from "./trialEndedEventData.js";

export interface TrialEndedWebhookEvent extends TrialEndedEventData {
  id: EventId;
  timestamp: Date;
  type: EventType | (string & {});
}

/** Converts `TrialEndedWebhookEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialEndedWebhookEventSerializer = {
  parse(json: any, path = "$"): TrialEndedWebhookEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "id",
        "timestamp",
        "type",
        "customer_id",
        "ended_at",
        "outcome",
        "subscription_id",
        "trial_end",
        "trial_offer_id",
      ]),
      ...pickProperties(TrialEndedEventDataSerializer.parse(json, path), [
        "customerId",
        "endedAt",
        "outcome",
        "subscriptionId",
        "trialEnd",
        "trialOfferId",
      ]),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
      type: EventTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: TrialEndedWebhookEvent): any {
    return {
      ...extraProperties(value, [
        "id",
        "timestamp",
        "type",
        "customerId",
        "endedAt",
        "outcome",
        "subscriptionId",
        "trialEnd",
        "trialOfferId",
      ]),
      ...pickProperties(TrialEndedEventDataSerializer.serialize(value), [
        "customer_id",
        "ended_at",
        "outcome",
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
