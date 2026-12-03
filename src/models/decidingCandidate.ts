// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
/** A subscription including the feature at the level, with the value its rows give there. */
export interface DecidingCandidate {
  /** Absent for the whole customer. */
  resourcePath?: string | null | undefined;
  subscriptionId: string;
  value?: EntitlementValue | null | undefined;
}

/** Converts `DecidingCandidate` values from (`parse`) and to (`serialize`) their JSON form. */
export const DecidingCandidateSerializer = {
  parse(json: any, path = "$"): DecidingCandidate {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["resource_path", "subscription_id", "value"]),
      resourcePath:
        json["resource_path"] != null
          ? decodeString(json["resource_path"], path, "resource_path")
          : json["resource_path"],
      subscriptionId: decodeString(json["subscription_id"], path, "subscription_id"),
      value:
        json["value"] != null
          ? EntitlementValueSerializer.parse(json["value"], decodePath(path, "value"))
          : json["value"],
    };
  },

  serialize(value: DecidingCandidate): any {
    return {
      ...extraProperties(value, ["resourcePath", "subscriptionId", "value"]),
      resource_path: value.resourcePath,
      subscription_id: value.subscriptionId,
      value:
        value.value != null
          ? EntitlementValueSerializer.serialize(value.value)
          : value.value,
    };
  },
};
