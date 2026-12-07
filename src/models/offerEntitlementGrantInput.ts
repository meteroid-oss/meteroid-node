// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type EntitlementEffect,
  EntitlementEffectSerializer,
} from "./entitlementEffect.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import {
  type OfferGrantWindowInput,
  OfferGrantWindowInputSerializer,
} from "./offerGrantWindowInput.js";
/** A feature's value for the window, as written. */
export interface OfferEntitlementGrantInput {
  /** `set`, the only effect a subscription's row takes, when left out. */
  effect?: EntitlementEffect | null | undefined;
  /** The feature, by code or id. */
  feature: string;
  /** `entitlement`: names this variant of `OfferGrantInput`. */
  type: "entitlement";
  value: EntitlementValue;
  window: OfferGrantWindowInput;
}

/** Converts `OfferEntitlementGrantInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferEntitlementGrantInputSerializer = {
  parse(json: any, path = "$"): OfferEntitlementGrantInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["effect", "feature", "type", "value", "window"]),
      effect:
        json["effect"] != null
          ? EntitlementEffectSerializer.parse(json["effect"], decodePath(path, "effect"))
          : json["effect"],
      feature: decodeString(json["feature"], path, "feature"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "entitlement")
          : "entitlement",
      value: EntitlementValueSerializer.parse(json["value"], decodePath(path, "value")),
      window: OfferGrantWindowInputSerializer.parse(
        json["window"],
        decodePath(path, "window")
      ),
    };
  },

  serialize(value: OfferEntitlementGrantInput): any {
    return {
      ...extraProperties(value, ["effect", "feature", "type", "value", "window"]),
      effect:
        value.effect != null
          ? EntitlementEffectSerializer.serialize(value.effect)
          : value.effect,
      feature: value.feature,
      type: value.type ?? "entitlement",
      value: EntitlementValueSerializer.serialize(value.value),
      window: OfferGrantWindowInputSerializer.serialize(value.window),
    };
  },
};
