// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import { type EventType, EventTypeSerializer } from "./eventType.js";
import {
  type OfferAppliedEventData,
  OfferAppliedEventDataSerializer,
} from "./offerAppliedEventData.js";

export interface OfferAppliedWebhookEvent extends OfferAppliedEventData {
  id: EventId;
  timestamp: Date;
  type: EventType | (string & {});
}

/** Converts `OfferAppliedWebhookEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferAppliedWebhookEventSerializer = {
  parse(json: any, path = "$"): OfferAppliedWebhookEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "id",
        "timestamp",
        "type",
        "applied_at",
        "coupon_id",
        "customer_id",
        "grant_ids",
        "offer_id",
        "source",
        "subscription_id",
      ]),
      ...pickProperties(OfferAppliedEventDataSerializer.parse(json, path), [
        "appliedAt",
        "couponId",
        "customerId",
        "grantIds",
        "offerId",
        "source",
        "subscriptionId",
      ]),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
      type: EventTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: OfferAppliedWebhookEvent): any {
    return {
      ...extraProperties(value, [
        "id",
        "timestamp",
        "type",
        "appliedAt",
        "couponId",
        "customerId",
        "grantIds",
        "offerId",
        "source",
        "subscriptionId",
      ]),
      ...pickProperties(OfferAppliedEventDataSerializer.serialize(value), [
        "applied_at",
        "coupon_id",
        "customer_id",
        "grant_ids",
        "offer_id",
        "source",
        "subscription_id",
      ]),
      id: EventIdSerializer.serialize(value.id),
      timestamp: value.timestamp,
      type: EventTypeSerializer.serialize(value.type),
    };
  },
};
