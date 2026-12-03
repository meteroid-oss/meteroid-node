// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import {
  type CustomerSignalEventData,
  CustomerSignalEventDataSerializer,
} from "./customerSignalEventData.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import { type EventType, EventTypeSerializer } from "./eventType.js";

export interface CustomerSignalWebhookEvent extends CustomerSignalEventData {
  id: EventId;
  timestamp: Date;
  type: EventType | (string & {});
}

/** Converts `CustomerSignalWebhookEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerSignalWebhookEventSerializer = {
  parse(json: any, path = "$"): CustomerSignalWebhookEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "id",
        "timestamp",
        "type",
        "category",
        "code",
        "customer_id",
        "customer_name",
        "evidence",
        "fired_at",
        "impact_cents",
        "impact_currency",
        "name",
        "occurred_at",
        "peak_severity",
        "severity",
        "signal_id",
        "window_date",
      ]),
      ...pickProperties(CustomerSignalEventDataSerializer.parse(json, path), [
        "category",
        "code",
        "customerId",
        "customerName",
        "evidence",
        "firedAt",
        "impactCents",
        "impactCurrency",
        "name",
        "occurredAt",
        "peakSeverity",
        "severity",
        "signalId",
        "windowDate",
      ]),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
      type: EventTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: CustomerSignalWebhookEvent): any {
    return {
      ...extraProperties(value, [
        "id",
        "timestamp",
        "type",
        "category",
        "code",
        "customerId",
        "customerName",
        "evidence",
        "firedAt",
        "impactCents",
        "impactCurrency",
        "name",
        "occurredAt",
        "peakSeverity",
        "severity",
        "signalId",
        "windowDate",
      ]),
      ...pickProperties(CustomerSignalEventDataSerializer.serialize(value), [
        "category",
        "code",
        "customer_id",
        "customer_name",
        "evidence",
        "fired_at",
        "impact_cents",
        "impact_currency",
        "name",
        "occurred_at",
        "peak_severity",
        "severity",
        "signal_id",
        "window_date",
      ]),
      id: EventIdSerializer.serialize(value.id),
      timestamp: value.timestamp,
      type: EventTypeSerializer.serialize(value.type),
    };
  },
};
