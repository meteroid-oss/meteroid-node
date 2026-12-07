// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeMap, decodeObject, decodeString } from "../decode.js";
/** One usage event. */
export interface IngestEvent {
  /** The event code (`api_calls`): every metric of this `event_code` reads the event. */
  code: string;
  /** The customer: its Meteroid id, or its external id. */
  customer: string;
  /**
   * 1 to 255 characters; a UUID or ULID is recommended. An event is deduplicated by its
   * `event_id` and `customer`: the first copy received is kept, later copies are ignored.
   */
  eventId: string;
  /** What metrics filter, group and aggregate by. */
  properties?: { [key: string]: string | number | boolean } | undefined;
  /**
   * RFC 3339; the time it is received when left out. Between 24 hours ago and 1 hour from
   * now, or up to 13 months ago with `allow_backfilling`.
   */
  timestamp?: Date | null | undefined;
}

/** Converts `IngestEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const IngestEventSerializer = {
  parse(json: any, path = "$"): IngestEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "code",
        "customer",
        "event_id",
        "properties",
        "timestamp",
      ]),
      code: decodeString(json["code"], path, "code"),
      customer: decodeString(json["customer"], path, "customer"),
      eventId: decodeString(json["event_id"], path, "event_id"),
      properties:
        json["properties"] != null
          ? decodeMap(json["properties"], path, "properties", (entry: any) => entry)
          : undefined,
      timestamp:
        json["timestamp"] != null
          ? decodeDateTime(json["timestamp"], path, "timestamp")
          : json["timestamp"],
    };
  },

  serialize(value: IngestEvent): any {
    return {
      ...extraProperties(value, [
        "code",
        "customer",
        "eventId",
        "properties",
        "timestamp",
      ]),
      code: value.code,
      customer: value.customer,
      event_id: value.eventId,
      properties: value.properties,
      timestamp: value.timestamp,
    };
  },
};
