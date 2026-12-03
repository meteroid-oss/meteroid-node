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
import { type FeaturePolicy, FeaturePolicySerializer } from "./featurePolicy.js";
/**
 * An omitted field keeps its stored value; `null` clears it. Owner, feature, level and resource
 * stay: delete the row and create another to change them.
 */
export interface UpdateEntitlementRequest {
  condition?: { [key: string]: string[] } | null | undefined;
  effect?: EntitlementEffect | null | undefined;
  policyOverride?: FeaturePolicy | null | undefined;
  reason?: string | null | undefined;
  validFrom?: Date | null | undefined;
  validUntil?: Date | null | undefined;
  /** Must match the feature's kind. */
  value?: EntitlementValue | null | undefined;
}

/** Converts `UpdateEntitlementRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateEntitlementRequestSerializer = {
  parse(json: any, path = "$"): UpdateEntitlementRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "condition",
        "effect",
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
      value:
        json["value"] != null
          ? EntitlementValueSerializer.parse(json["value"], decodePath(path, "value"))
          : json["value"],
    };
  },

  serialize(value: UpdateEntitlementRequest): any {
    return {
      ...extraProperties(value, [
        "condition",
        "effect",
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
      policy_override:
        value.policyOverride != null
          ? FeaturePolicySerializer.serialize(value.policyOverride)
          : value.policyOverride,
      reason: value.reason,
      valid_from: value.validFrom,
      valid_until: value.validUntil,
      value:
        value.value != null
          ? EntitlementValueSerializer.serialize(value.value)
          : value.value,
    };
  },
};
