// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import {
  type AlertTriggeredEventData,
  AlertTriggeredEventDataSerializer,
} from "./alertTriggeredEventData.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import { type EventType, EventTypeSerializer } from "./eventType.js";

export interface AlertTriggeredWebhookEvent extends AlertTriggeredEventData {
  id: EventId;
  timestamp: Date;
  type: EventType | (string & {});
}

/** Converts `AlertTriggeredWebhookEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const AlertTriggeredWebhookEventSerializer = {
  parse(json: any, path = "$"): AlertTriggeredWebhookEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "id",
        "timestamp",
        "type",
        "alert_id",
        "customer_ids",
        "kind",
        "metric_key",
        "name",
        "severity",
        "summary",
        "triggered_at",
        "value",
        "window_date",
      ]),
      ...pickProperties(AlertTriggeredEventDataSerializer.parse(json, path), [
        "alertId",
        "customerIds",
        "kind",
        "metricKey",
        "name",
        "severity",
        "summary",
        "triggeredAt",
        "value",
        "windowDate",
      ]),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
      type: EventTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: AlertTriggeredWebhookEvent): any {
    return {
      ...extraProperties(value, [
        "id",
        "timestamp",
        "type",
        "alertId",
        "customerIds",
        "kind",
        "metricKey",
        "name",
        "severity",
        "summary",
        "triggeredAt",
        "value",
        "windowDate",
      ]),
      ...pickProperties(AlertTriggeredEventDataSerializer.serialize(value), [
        "alert_id",
        "customer_ids",
        "kind",
        "metric_key",
        "name",
        "severity",
        "summary",
        "triggered_at",
        "value",
        "window_date",
      ]),
      id: EventIdSerializer.serialize(value.id),
      timestamp: value.timestamp,
      type: EventTypeSerializer.serialize(value.type),
    };
  },
};
