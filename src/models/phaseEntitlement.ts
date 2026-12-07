// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type EntitlementEffect,
  EntitlementEffectSerializer,
} from "./entitlementEffect.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type FeatureRef, FeatureRefSerializer } from "./featureRef.js";

export interface PhaseEntitlement {
  effect: EntitlementEffect;
  feature: FeatureRef;
  months?: number | undefined;
  /** `entitlement`: names this variant of `PhasePromotion`. */
  type: "entitlement";
  value: EntitlementValue;
}

/** Converts `PhaseEntitlement` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhaseEntitlementSerializer = {
  parse(json: any, path = "$"): PhaseEntitlement {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["effect", "feature", "months", "type", "value"]),
      effect: EntitlementEffectSerializer.parse(
        json["effect"],
        decodePath(path, "effect")
      ),
      feature: FeatureRefSerializer.parse(json["feature"], decodePath(path, "feature")),
      months:
        json["months"] != null
          ? decodeInteger(json["months"], path, "months")
          : undefined,
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "entitlement")
          : "entitlement",
      value: EntitlementValueSerializer.parse(json["value"], decodePath(path, "value")),
    };
  },

  serialize(value: PhaseEntitlement): any {
    return {
      ...extraProperties(value, ["effect", "feature", "months", "type", "value"]),
      effect: EntitlementEffectSerializer.serialize(value.effect),
      feature: FeatureRefSerializer.serialize(value.feature),
      months: value.months,
      type: value.type ?? "entitlement",
      value: EntitlementValueSerializer.serialize(value.value),
    };
  },
};
