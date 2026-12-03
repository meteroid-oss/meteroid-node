// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import { type EventType, EventTypeSerializer } from "./eventType.js";
import {
  type PriceChangeEventData,
  PriceChangeEventDataSerializer,
} from "./priceChangeEventData.js";

export interface PriceChangeWebhookEvent extends PriceChangeEventData {
  id: EventId;
  timestamp: Date;
  type: EventType | (string & {});
}

/** Converts `PriceChangeWebhookEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const PriceChangeWebhookEventSerializer = {
  parse(json: any, path = "$"): PriceChangeWebhookEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "id",
        "timestamp",
        "type",
        "after_amount",
        "before_amount",
        "currency",
        "customer_id",
        "effective_date",
        "first_step_amount",
        "lines",
        "occurred_at",
        "period_months",
        "ramp_from",
        "rollout_id",
        "subscription_id",
      ]),
      ...pickProperties(PriceChangeEventDataSerializer.parse(json, path), [
        "afterAmount",
        "beforeAmount",
        "currency",
        "customerId",
        "effectiveDate",
        "firstStepAmount",
        "lines",
        "occurredAt",
        "periodMonths",
        "rampFrom",
        "rolloutId",
        "subscriptionId",
      ]),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
      type: EventTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: PriceChangeWebhookEvent): any {
    return {
      ...extraProperties(value, [
        "id",
        "timestamp",
        "type",
        "afterAmount",
        "beforeAmount",
        "currency",
        "customerId",
        "effectiveDate",
        "firstStepAmount",
        "lines",
        "occurredAt",
        "periodMonths",
        "rampFrom",
        "rolloutId",
        "subscriptionId",
      ]),
      ...pickProperties(PriceChangeEventDataSerializer.serialize(value), [
        "after_amount",
        "before_amount",
        "currency",
        "customer_id",
        "effective_date",
        "first_step_amount",
        "lines",
        "occurred_at",
        "period_months",
        "ramp_from",
        "rollout_id",
        "subscription_id",
      ]),
      id: EventIdSerializer.serialize(value.id),
      timestamp: value.timestamp,
      type: EventTypeSerializer.serialize(value.type),
    };
  },
};
