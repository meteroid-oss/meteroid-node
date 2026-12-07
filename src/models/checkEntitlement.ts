// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type ResourceName, ResourceNameSerializer } from "./resourceName.js";
/** What a check asks. `explain` and `current_count` take a secret key. */
export interface CheckEntitlement {
  /**
   * Attributes of the resource, `{"site.environment": "staging"}`, for rows with a
   * `condition`; a stored resource's own values win.
   */
  attributes?: { [key: string]: string } | undefined;
  /** A limit counted by your app: the count to check, instead of the last one reported. */
  currentCount?: string | null | undefined;
  /** Adds how each level's value was made (`explain` on each level). */
  explain?: boolean | undefined;
  /** The feature, by code or id. */
  feature: string;
  /**
   * The units about to be used; 1 by default. `0` asks whether the customer is still within
   * the limit: refused once usage is already past a limit that refuses, as a credit balance
   * below 0 is.
   */
  requested?: string | null | undefined;
  /**
   * The resource the use is for, stored or not: `{"id": "res_…"}`, or
   * `{"type": "site", "key": "s1"}`. Left out: the customer as a whole.
   */
  resource?: ResourceName | null | undefined;
}

/** Converts `CheckEntitlement` values from (`parse`) and to (`serialize`) their JSON form. */
export const CheckEntitlementSerializer = {
  parse(json: any, path = "$"): CheckEntitlement {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "attributes",
        "current_count",
        "explain",
        "feature",
        "requested",
        "resource",
      ]),
      attributes:
        json["attributes"] != null
          ? decodeMap(
              json["attributes"],
              path,
              "attributes",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : undefined,
      currentCount:
        json["current_count"] != null
          ? decodeString(json["current_count"], path, "current_count")
          : json["current_count"],
      explain:
        json["explain"] != null
          ? decodeBoolean(json["explain"], path, "explain")
          : undefined,
      feature: decodeString(json["feature"], path, "feature"),
      requested:
        json["requested"] != null
          ? decodeString(json["requested"], path, "requested")
          : json["requested"],
      resource:
        json["resource"] != null
          ? ResourceNameSerializer.parse(json["resource"], decodePath(path, "resource"))
          : json["resource"],
    };
  },

  serialize(value: CheckEntitlement): any {
    return {
      ...extraProperties(value, [
        "attributes",
        "currentCount",
        "explain",
        "feature",
        "requested",
        "resource",
      ]),
      attributes: value.attributes,
      current_count: value.currentCount,
      explain: value.explain,
      feature: value.feature,
      requested: value.requested,
      resource:
        value.resource != null
          ? ResourceNameSerializer.serialize(value.resource)
          : value.resource,
    };
  },
};
