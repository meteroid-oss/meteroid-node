// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type EventCost, EventCostSerializer } from "./eventCost.js";
/** A usage event a metric read, as metering keeps it. */
export interface UsageEvent {
  /**
   * Per-unit prices and rates by dimension only: absent for prices depending on the whole
   * period's usage, and for a metric whose unit conversion rounds.
   */
  cost?: EventCost | undefined;
  /** The id the event was ingested with. */
  id: string;
  /** Its properties, each value as text. */
  properties: { [key: string]: string };
  /**
   * The billed units it adds; absent when the aggregation cannot be split per event, or the
   * event does not count.
   */
  quantity?: string | undefined;
  /** When it happened: the `timestamp` it was ingested with. */
  timestamp: Date;
}

/** Converts `UsageEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const UsageEventSerializer = {
  parse(json: any, path = "$"): UsageEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["cost", "id", "properties", "quantity", "timestamp"]),
      cost:
        json["cost"] != null
          ? EventCostSerializer.parse(json["cost"], decodePath(path, "cost"))
          : undefined,
      id: decodeString(json["id"], path, "id"),
      properties: decodeMap(
        json["properties"],
        path,
        "properties",
        (entry: any, p: string, key: string) => decodeString(entry, p, key)
      ),
      quantity:
        json["quantity"] != null
          ? decodeString(json["quantity"], path, "quantity")
          : undefined,
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
    };
  },

  serialize(value: UsageEvent): any {
    return {
      ...extraProperties(value, ["cost", "id", "properties", "quantity", "timestamp"]),
      cost: value.cost != null ? EventCostSerializer.serialize(value.cost) : undefined,
      id: value.id,
      properties: value.properties,
      quantity: value.quantity,
      timestamp: value.timestamp,
    };
  },
};
