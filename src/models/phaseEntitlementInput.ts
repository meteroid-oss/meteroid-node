// this file is @generated
import { extraProperties, isJsonObject } from "../json.js";
import {
  decodeInteger,
  decodeObject,
  decodePath,
  decodeRequired,
  decodeString,
} from "../decode.js";
import {
  type EntitlementEffect,
  EntitlementEffectSerializer,
} from "./entitlementEffect.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type CatalogRefInput, CatalogRefInputSerializer } from "./catalogRefInput.js";

export interface PhaseEntitlementInput {
  /** `set` when left out. */
  effect?: EntitlementEffect | null | undefined;
  /** The feature, by code or id (or as read). */
  feature: string | CatalogRefInput;
  /** 1 to 120, shorter than the phase; the whole phase when left out. */
  months?: number | null | undefined;
  /** `entitlement`: names this variant of `PhasePromotionInput`. */
  type: "entitlement";
  value: EntitlementValue;
}

/** Converts `PhaseEntitlementInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhaseEntitlementInputSerializer = {
  parse(json: any, path = "$"): PhaseEntitlementInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["effect", "feature", "months", "type", "value"]),
      effect:
        json["effect"] != null
          ? EntitlementEffectSerializer.parse(json["effect"], decodePath(path, "effect"))
          : json["effect"],
      feature: decodeRequired(
        isJsonObject(json["feature"])
          ? CatalogRefInputSerializer.parse(json["feature"], decodePath(path, "feature"))
          : json["feature"],
        path,
        "feature"
      ),
      months:
        json["months"] != null
          ? decodeInteger(json["months"], path, "months")
          : json["months"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "entitlement")
          : "entitlement",
      value: EntitlementValueSerializer.parse(json["value"], decodePath(path, "value")),
    };
  },

  serialize(value: PhaseEntitlementInput): any {
    return {
      ...extraProperties(value, ["effect", "feature", "months", "type", "value"]),
      effect:
        value.effect != null
          ? EntitlementEffectSerializer.serialize(value.effect)
          : value.effect,
      feature: isJsonObject(value.feature)
        ? CatalogRefInputSerializer.serialize(value.feature)
        : value.feature,
      months: value.months,
      type: value.type ?? "entitlement",
      value: EntitlementValueSerializer.serialize(value.value),
    };
  },
};
