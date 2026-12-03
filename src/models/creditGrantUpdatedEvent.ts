// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import {
  type CreditGrantUpdatedEventData,
  CreditGrantUpdatedEventDataSerializer,
} from "./creditGrantUpdatedEventData.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import { type EventType, EventTypeSerializer } from "./eventType.js";

export interface CreditGrantUpdatedEvent extends CreditGrantUpdatedEventData {
  id: EventId;
  timestamp: Date;
  type: EventType | (string & {});
}

/** Converts `CreditGrantUpdatedEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditGrantUpdatedEventSerializer = {
  parse(json: any, path = "$"): CreditGrantUpdatedEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "id",
        "timestamp",
        "type",
        "applicable_product_ids",
        "applies_to",
        "credit_grant_id",
        "credit_unit",
        "credit_unit_precision",
        "currency",
        "customer_id",
        "effective_at",
        "expires_at",
        "subscription_id",
      ]),
      ...pickProperties(CreditGrantUpdatedEventDataSerializer.parse(json, path), [
        "applicableProductIds",
        "appliesTo",
        "creditGrantId",
        "creditUnit",
        "creditUnitPrecision",
        "currency",
        "customerId",
        "effectiveAt",
        "expiresAt",
        "subscriptionId",
      ]),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
      type: EventTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: CreditGrantUpdatedEvent): any {
    return {
      ...extraProperties(value, [
        "id",
        "timestamp",
        "type",
        "applicableProductIds",
        "appliesTo",
        "creditGrantId",
        "creditUnit",
        "creditUnitPrecision",
        "currency",
        "customerId",
        "effectiveAt",
        "expiresAt",
        "subscriptionId",
      ]),
      ...pickProperties(CreditGrantUpdatedEventDataSerializer.serialize(value), [
        "applicable_product_ids",
        "applies_to",
        "credit_grant_id",
        "credit_unit",
        "credit_unit_precision",
        "currency",
        "customer_id",
        "effective_at",
        "expires_at",
        "subscription_id",
      ]),
      id: EventIdSerializer.serialize(value.id),
      timestamp: value.timestamp,
      type: EventTypeSerializer.serialize(value.type),
    };
  },
};
