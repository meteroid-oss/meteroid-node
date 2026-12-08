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
import {
  type EntitlementEffect,
  EntitlementEffectSerializer,
} from "./entitlementEffect.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type LevelKind, LevelKindSerializer } from "./levelKind.js";
import { type Policy, PolicySerializer } from "./policy.js";
import { type ResourceName, ResourceNameSerializer } from "./resourceName.js";
/**
 * A customer's override: a row on the customer, or with `resource` for one of its stored
 * resources only. `effect` is `raise_to` by default, so a plan granting more still wins.
 */
export interface CreateEntitlementOverride {
  condition?: { [key: string]: string[] } | null | undefined;
  /**
   * `raise_to` (the default), `set` or `cap_at`. A text, json or unordered select value
   * takes `set` only.
   */
  effect?: EntitlementEffect | null | undefined;
  /** The feature, by code or id. */
  feature: string;
  /**
   * Left out, the feature's level: per resource of its `applies_per`, else the customer. An
   * on/off feature takes none: the override applies to each resource.
   */
  level?: LevelKind | null | undefined;
  /** A limit's `set` override only: its own policy, in place of the feature's. */
  policy?: Policy | null | undefined;
  reason?: string | null | undefined;
  /**
   * A stored resource of the customer, `{"id": …}` or `{"type": …, "key": …}`: the override
   * applies to it alone.
   */
  resource?: ResourceName | null | undefined;
  /** With `level: resource_type`: the type, by code or id. */
  resourceType?: string | null | undefined;
  validFrom?: Date | null | undefined;
  validUntil?: Date | null | undefined;
  value: EntitlementValue;
}

/** Converts `CreateEntitlementOverride` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateEntitlementOverrideSerializer = {
  parse(json: any, path = "$"): CreateEntitlementOverride {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "condition",
        "effect",
        "feature",
        "level",
        "policy",
        "reason",
        "resource",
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
      effect:
        json["effect"] != null
          ? EntitlementEffectSerializer.parse(json["effect"], decodePath(path, "effect"))
          : json["effect"],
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
      resource:
        json["resource"] != null
          ? ResourceNameSerializer.parse(json["resource"], decodePath(path, "resource"))
          : json["resource"],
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

  serialize(value: CreateEntitlementOverride): any {
    return {
      ...extraProperties(value, [
        "condition",
        "effect",
        "feature",
        "level",
        "policy",
        "reason",
        "resource",
        "resourceType",
        "validFrom",
        "validUntil",
        "value",
      ]),
      condition: value.condition,
      effect:
        value.effect != null
          ? EntitlementEffectSerializer.serialize(value.effect)
          : value.effect,
      feature: value.feature,
      level:
        value.level != null ? LevelKindSerializer.serialize(value.level) : value.level,
      policy:
        value.policy != null ? PolicySerializer.serialize(value.policy) : value.policy,
      reason: value.reason,
      resource:
        value.resource != null
          ? ResourceNameSerializer.serialize(value.resource)
          : value.resource,
      resource_type: value.resourceType,
      valid_from: value.validFrom,
      valid_until: value.validUntil,
      value: EntitlementValueSerializer.serialize(value.value),
    };
  },
};
