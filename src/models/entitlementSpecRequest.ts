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
import { type EntitlementLevel, EntitlementLevelSerializer } from "./entitlementLevel.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type FeatureId, FeatureIdSerializer } from "./featureId.js";
import { type FeaturePolicy, FeaturePolicySerializer } from "./featurePolicy.js";
/**
 * One row to create. `effect` defaults to the source's: Set to for defaults, plans,
 * subscriptions and customer overrides, Add (several instances) or Raise to for add-ons.
 */
export interface EntitlementSpecRequest {
  condition?: { [key: string]: string[] } | null | undefined;
  effect?: EntitlementEffect | null | undefined;
  featureId: FeatureId;
  level?: EntitlementLevel | undefined;
  levelTypeId?: string | null | undefined;
  /** Set to rows only. */
  policyOverride?: FeaturePolicy | null | undefined;
  reason?: string | null | undefined;
  validFrom?: Date | null | undefined;
  validUntil?: Date | null | undefined;
  value: EntitlementValue;
}

/** Converts `EntitlementSpecRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementSpecRequestSerializer = {
  parse(json: any, path = "$"): EntitlementSpecRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "condition",
        "effect",
        "feature_id",
        "level",
        "level_type_id",
        "policy_override",
        "reason",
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
      featureId: FeatureIdSerializer.parse(
        json["feature_id"],
        decodePath(path, "feature_id")
      ),
      level:
        json["level"] != null
          ? EntitlementLevelSerializer.parse(json["level"], decodePath(path, "level"))
          : undefined,
      levelTypeId:
        json["level_type_id"] != null
          ? decodeString(json["level_type_id"], path, "level_type_id")
          : json["level_type_id"],
      policyOverride:
        json["policy_override"] != null
          ? FeaturePolicySerializer.parse(
              json["policy_override"],
              decodePath(path, "policy_override")
            )
          : json["policy_override"],
      reason:
        json["reason"] != null
          ? decodeString(json["reason"], path, "reason")
          : json["reason"],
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

  serialize(value: EntitlementSpecRequest): any {
    return {
      ...extraProperties(value, [
        "condition",
        "effect",
        "featureId",
        "level",
        "levelTypeId",
        "policyOverride",
        "reason",
        "validFrom",
        "validUntil",
        "value",
      ]),
      condition: value.condition,
      effect:
        value.effect != null
          ? EntitlementEffectSerializer.serialize(value.effect)
          : value.effect,
      feature_id: FeatureIdSerializer.serialize(value.featureId),
      level:
        value.level != null
          ? EntitlementLevelSerializer.serialize(value.level)
          : undefined,
      level_type_id: value.levelTypeId,
      policy_override:
        value.policyOverride != null
          ? FeaturePolicySerializer.serialize(value.policyOverride)
          : value.policyOverride,
      reason: value.reason,
      valid_from: value.validFrom,
      valid_until: value.validUntil,
      value: EntitlementValueSerializer.serialize(value.value),
    };
  },
};
