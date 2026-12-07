// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeMap, decodeObject, decodeString } from "../decode.js";
/** An event to price without ingesting it. */
export interface EstimateUsage {
  /** The event code (`api_calls`): every metric of this code the subscription bills prices it. */
  code: string;
  /** As ingested: what metrics filter, group and aggregate by. */
  properties?: { [key: string]: string | number | boolean } | undefined;
  /** RFC 3339, within the subscription's current period; now when left out. */
  timestamp?: Date | null | undefined;
}

/** Converts `EstimateUsage` values from (`parse`) and to (`serialize`) their JSON form. */
export const EstimateUsageSerializer = {
  parse(json: any, path = "$"): EstimateUsage {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "properties", "timestamp"]),
      code: decodeString(json["code"], path, "code"),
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

  serialize(value: EstimateUsage): any {
    return {
      ...extraProperties(value, ["code", "properties", "timestamp"]),
      code: value.code,
      properties: value.properties,
      timestamp: value.timestamp,
    };
  },
};
