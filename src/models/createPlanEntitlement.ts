// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type LevelKind, LevelKindSerializer } from "./levelKind.js";
import { type Policy, PolicySerializer } from "./policy.js";
/**
 * A row of the plan, on every version: it sets the feature's value (`set`) for each
 * subscription to the plan, whichever version it is on.
 */
export interface CreatePlanEntitlement {
  condition?: { [key: string]: string[] } | null | undefined;
  /** The feature, by code or id. */
  feature: string;
  /**
   * Left out, the feature's level: per resource of its `applies_per`, else the customer. An
   * on/off feature takes none.
   */
  level?: LevelKind | null | undefined;
  /** A limit's own policy, in place of the feature's. */
  policy?: Policy | null | undefined;
  reason?: string | null | undefined;
  /** With `level: resource_type`: the type, by code or id. */
  resourceType?: string | null | undefined;
  validFrom?: Date | null | undefined;
  validUntil?: Date | null | undefined;
  value: EntitlementValue;
}

/** Converts `CreatePlanEntitlement` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreatePlanEntitlementSerializer = {
  parse(json: any, path = "$"): CreatePlanEntitlement {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "condition",
        "feature",
        "level",
        "policy",
        "reason",
        "resource_type",
        "valid_from",
        "valid_until",
        "value",
      ]),
      condition:
        json["condition"] != null
          ? decodeMap(
              json["condition"],
              path,
              "condition",
              (entry: any, p: string, key: string) =>
                decodeList(entry, p, key, (item: any, p: string, i: number) =>
                  decodeString(item, p, i)
                )
            )
          : json["condition"],
      feature: decodeString(json["feature"], path, "feature"),
      level:
        json["level"] != null
          ? LevelKindSerializer.parse(json["level"], decodePath(path, "level"))
          : json["level"],
      policy:
        json["policy"] != null
          ? PolicySerializer.parse(json["policy"], decodePath(path, "policy"))
          : json["policy"],
      reason:
        json["reason"] != null
          ? decodeString(json["reason"], path, "reason")
          : json["reason"],
      resourceType:
        json["resource_type"] != null
          ? decodeString(json["resource_type"], path, "resource_type")
          : json["resource_type"],
      validFrom:
        json["valid_from"] != null
          ? decodeDateTime(json["valid_from"], path, "valid_from")
          : json["valid_from"],
      validUntil:
        json["valid_until"] != null
          ? decodeDateTime(json["valid_until"], path, "valid_until")
          : json["valid_until"],
      value: EntitlementValueSerializer.parse(json["value"], decodePath(path, "value")),
    };
  },

  serialize(value: CreatePlanEntitlement): any {
    return {
      ...extraProperties(value, [
        "condition",
        "feature",
        "level",
        "policy",
        "reason",
        "resourceType",
        "validFrom",
        "validUntil",
        "value",
      ]),
      condition: value.condition,
      feature: value.feature,
      level:
        value.level != null ? LevelKindSerializer.serialize(value.level) : value.level,
      policy:
        value.policy != null ? PolicySerializer.serialize(value.policy) : value.policy,
      reason: value.reason,
      resource_type: value.resourceType,
      valid_from: value.validFrom,
      valid_until: value.validUntil,
      value: EntitlementValueSerializer.serialize(value.value),
    };
  },
};
