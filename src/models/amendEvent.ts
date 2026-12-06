// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeMap,
  decodeObject,
  decodeString,
} from "../decode.js";
/** The event to amend, by its customer, and what replaces its timestamp and properties. */
export interface AmendEvent {
  /** Accept a timestamp up to 13 months in the past, not 24 hours. `false` by default. */
  allowBackfilling?: boolean | undefined;
  /** The event's customer: its Meteroid id or its external id. */
  customer: string;
  /** The corrected properties, as an ingested event's: they replace the stored ones. */
  properties: { [key: string]: string | number | boolean };
  /**
   * RFC 3339. Between 24 hours ago and 1 hour from now, or up to 13 months ago with
   * `allow_backfilling`.
   */
  timestamp: Date;
}

/** Converts `AmendEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const AmendEventSerializer = {
  parse(json: any, path = "$"): AmendEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "allow_backfilling",
        "customer",
        "properties",
        "timestamp",
      ]),
      allowBackfilling:
        json["allow_backfilling"] != null
          ? decodeBoolean(json["allow_backfilling"], path, "allow_backfilling")
          : undefined,
      customer: decodeString(json["customer"], path, "customer"),
      properties: decodeMap(
        json["properties"],
        path,
        "properties",
        (entry: any) => entry
      ),
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
    };
  },

  serialize(value: AmendEvent): any {
    return {
      ...extraProperties(value, [
        "allowBackfilling",
        "customer",
        "properties",
        "timestamp",
      ]),
      allow_backfilling: value.allowBackfilling,
      customer: value.customer,
      properties: value.properties,
      timestamp: value.timestamp,
    };
  },
};
