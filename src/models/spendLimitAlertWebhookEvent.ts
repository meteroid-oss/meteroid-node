// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import { type EventType, EventTypeSerializer } from "./eventType.js";
import {
  type SpendLimitAlertEventData,
  SpendLimitAlertEventDataSerializer,
} from "./spendLimitAlertEventData.js";

export interface SpendLimitAlertWebhookEvent extends SpendLimitAlertEventData {
  id: EventId;
  timestamp: Date;
  type: EventType | (string & {});
}

/** Converts `SpendLimitAlertWebhookEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const SpendLimitAlertWebhookEventSerializer = {
  parse(json: any, path = "$"): SpendLimitAlertWebhookEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "id",
        "timestamp",
        "type",
        "action",
        "amount",
        "as_of",
        "currency",
        "customer_alias",
        "customer_id",
        "exact",
        "resets_at",
        "set_by",
        "spend_limit_id",
        "threshold_pct",
        "used",
      ]),
      ...pickProperties(SpendLimitAlertEventDataSerializer.parse(json, path), [
        "action",
        "amount",
        "asOf",
        "currency",
        "customerAlias",
        "customerId",
        "exact",
        "resetsAt",
        "setBy",
        "spendLimitId",
        "thresholdPct",
        "used",
      ]),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
      type: EventTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: SpendLimitAlertWebhookEvent): any {
    return {
      ...extraProperties(value, [
        "id",
        "timestamp",
        "type",
        "action",
        "amount",
        "asOf",
        "currency",
        "customerAlias",
        "customerId",
        "exact",
        "resetsAt",
        "setBy",
        "spendLimitId",
        "thresholdPct",
        "used",
      ]),
      ...pickProperties(SpendLimitAlertEventDataSerializer.serialize(value), [
        "action",
        "amount",
        "as_of",
        "currency",
        "customer_alias",
        "customer_id",
        "exact",
        "resets_at",
        "set_by",
        "spend_limit_id",
        "threshold_pct",
        "used",
      ]),
      id: EventIdSerializer.serialize(value.id),
      timestamp: value.timestamp,
      type: EventTypeSerializer.serialize(value.type),
    };
  },
};
