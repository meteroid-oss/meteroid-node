// this file is @generated
import { extraProperties } from "../json.js";
import { decodeMap, decodeObject, decodePath, decodeString } from "../decode.js";
import { type SegmentContext, SegmentContextSerializer } from "./segmentContext.js";
/** A Segment `track` event; any other field Segment sends is ignored. */
export interface SegmentTrackEvent {
  /** Segment's context: only its `groupId` is read. */
  context?: SegmentContext | null | undefined;
  /** The event's name, as written in Segment: the event code metrics read. */
  event: string;
  /** A group id mapped to the top level, read before `context.groupId`. */
  groupId?: string | null | undefined;
  /** Segment's id of the message: the event's `event_id`, so Segment's retries count once. */
  messageId: string;
  /**
   * Nested objects are flattened to dotted keys (`plan.tier`), arrays kept as JSON text, nulls
   * dropped.
   */
  properties?: { [key: string]: unknown } | null | undefined;
  /** RFC 3339; the time it is received when left out. */
  timestamp?: string | null | undefined;
  /** `track`, when sent. */
  type?: string | null | undefined;
  /** The user: the customer's alias with `customer=user`. */
  userId?: string | null | undefined;
}

/** Converts `SegmentTrackEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const SegmentTrackEventSerializer = {
  parse(json: any, path = "$"): SegmentTrackEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "context",
        "event",
        "groupId",
        "messageId",
        "properties",
        "timestamp",
        "type",
        "userId",
      ]),
      context:
        json["context"] != null
          ? SegmentContextSerializer.parse(json["context"], decodePath(path, "context"))
          : json["context"],
      event: decodeString(json["event"], path, "event"),
      groupId:
        json["groupId"] != null
          ? decodeString(json["groupId"], path, "groupId")
          : json["groupId"],
      messageId: decodeString(json["messageId"], path, "messageId"),
      properties:
        json["properties"] != null
          ? decodeMap(json["properties"], path, "properties", (entry: any) => entry)
          : json["properties"],
      timestamp:
        json["timestamp"] != null
          ? decodeString(json["timestamp"], path, "timestamp")
          : json["timestamp"],
      type:
        json["type"] != null ? decodeString(json["type"], path, "type") : json["type"],
      userId:
        json["userId"] != null
          ? decodeString(json["userId"], path, "userId")
          : json["userId"],
    };
  },

  serialize(value: SegmentTrackEvent): any {
    return {
      ...extraProperties(value, [
        "context",
        "event",
        "groupId",
        "messageId",
        "properties",
        "timestamp",
        "type",
        "userId",
      ]),
      context:
        value.context != null
          ? SegmentContextSerializer.serialize(value.context)
          : value.context,
      event: value.event,
      groupId: value.groupId,
      messageId: value.messageId,
      properties: value.properties,
      timestamp: value.timestamp,
      type: value.type,
      userId: value.userId,
    };
  },
};
