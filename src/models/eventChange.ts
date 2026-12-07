// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject } from "../decode.js";
/**
 * A change to an event, queued: metering applies it asynchronously, in order with the event's
 * other copies.
 */
export interface EventChange {
  /**
   * RFC 3339 stamp of the queued change, with nanoseconds. Changes to the same event resolve by
   * this stamp: the latest wins.
   */
  ingestedAt: Date;
}

/** Converts `EventChange` values from (`parse`) and to (`serialize`) their JSON form. */
export const EventChangeSerializer = {
  parse(json: any, path = "$"): EventChange {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["ingested_at"]),
      ingestedAt: decodeDateTime(json["ingested_at"], path, "ingested_at"),
    };
  },

  serialize(value: EventChange): any {
    return {
      ...extraProperties(value, ["ingestedAt"]),
      ingested_at: value.ingestedAt,
    };
  },
};
