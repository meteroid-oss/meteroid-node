// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type EntitlementEffect,
  EntitlementEffectSerializer,
} from "./entitlementEffect.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type FeatureRef, FeatureRefSerializer } from "./featureRef.js";
import { type OfferGrantId, OfferGrantIdSerializer } from "./offerGrantId.js";
import { type OfferGrantWindow, OfferGrantWindowSerializer } from "./offerGrantWindow.js";
/** A feature's value given for the window. */
export interface OfferEntitlementGrant {
  /** How the value combines with the plan's: a subscription's row replaces it (`set`). */
  effect: EntitlementEffect;
  feature: FeatureRef;
  id: OfferGrantId;
  /** `entitlement`: names this variant of `OfferGrant`. */
  type: "entitlement";
  value: EntitlementValue;
  window: OfferGrantWindow;
}

/** Converts `OfferEntitlementGrant` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferEntitlementGrantSerializer = {
  parse(json: any, path = "$"): OfferEntitlementGrant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["effect", "feature", "id", "type", "value", "window"]),
      effect: EntitlementEffectSerializer.parse(
        json["effect"],
        decodePath(path, "effect")
      ),
      feature: FeatureRefSerializer.parse(json["feature"], decodePath(path, "feature")),
      id: OfferGrantIdSerializer.parse(json["id"], decodePath(path, "id")),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "entitlement")
          : "entitlement",
      value: EntitlementValueSerializer.parse(json["value"], decodePath(path, "value")),
      window: OfferGrantWindowSerializer.parse(
        json["window"],
        decodePath(path, "window")
      ),
    };
  },

  serialize(value: OfferEntitlementGrant): any {
    return {
      ...extraProperties(value, ["effect", "feature", "id", "type", "value", "window"]),
      effect: EntitlementEffectSerializer.serialize(value.effect),
      feature: FeatureRefSerializer.serialize(value.feature),
      id: OfferGrantIdSerializer.serialize(value.id),
      type: value.type ?? "entitlement",
      value: EntitlementValueSerializer.serialize(value.value),
      window: OfferGrantWindowSerializer.serialize(value.window),
    };
  },
};
