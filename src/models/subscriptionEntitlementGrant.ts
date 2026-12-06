// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type EntitlementEffect,
  EntitlementEffectSerializer,
} from "./entitlementEffect.js";
import { type EntitlementId, EntitlementIdSerializer } from "./entitlementId.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type FeatureRef, FeatureRefSerializer } from "./featureRef.js";
import { type GrantDates, GrantDatesSerializer } from "./grantDates.js";
import { type OfferGrantId, OfferGrantIdSerializer } from "./offerGrantId.js";
import { type OfferGrantSource, OfferGrantSourceSerializer } from "./offerGrantSource.js";
import { type OfferGrantWindow, OfferGrantWindowSerializer } from "./offerGrantWindow.js";
import {
  type SubscriptionGrantStatus,
  SubscriptionGrantStatusSerializer,
} from "./subscriptionGrantStatus.js";
/** An entitlement grant on the subscription. */
export interface SubscriptionEntitlementGrant {
  appliedAt: Date;
  dates: GrantDates;
  /** How the value combines with the plan's: a subscription's row replaces it (`set`). */
  effect: EntitlementEffect;
  /** The entitlement row; null until the subscription starts. */
  entitlement: EntitlementId | null;
  feature: FeatureRef;
  /** The offer's grant. */
  id: OfferGrantId;
  source: OfferGrantSource;
  status: SubscriptionGrantStatus;
  /** `entitlement`: names this variant of `SubscriptionGrant`. */
  type: "entitlement";
  value: EntitlementValue;
  window: OfferGrantWindow;
}

/** Converts `SubscriptionEntitlementGrant` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionEntitlementGrantSerializer = {
  parse(json: any, path = "$"): SubscriptionEntitlementGrant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "applied_at",
        "dates",
        "effect",
        "entitlement",
        "feature",
        "id",
        "source",
        "status",
        "type",
        "value",
        "window",
      ]),
      appliedAt: decodeDateTime(json["applied_at"], path, "applied_at"),
      dates: GrantDatesSerializer.parse(json["dates"], decodePath(path, "dates")),
      effect: EntitlementEffectSerializer.parse(
        json["effect"],
        decodePath(path, "effect")
      ),
      entitlement:
        json["entitlement"] != null
          ? EntitlementIdSerializer.parse(
              json["entitlement"],
              decodePath(path, "entitlement")
            )
          : json["entitlement"],
      feature: FeatureRefSerializer.parse(json["feature"], decodePath(path, "feature")),
      id: OfferGrantIdSerializer.parse(json["id"], decodePath(path, "id")),
      source: OfferGrantSourceSerializer.parse(
        json["source"],
        decodePath(path, "source")
      ),
      status: SubscriptionGrantStatusSerializer.parse(
        json["status"],
        decodePath(path, "status")
      ),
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

  serialize(value: SubscriptionEntitlementGrant): any {
    return {
      ...extraProperties(value, [
        "appliedAt",
        "dates",
        "effect",
        "entitlement",
        "feature",
        "id",
        "source",
        "status",
        "type",
        "value",
        "window",
      ]),
      applied_at: value.appliedAt,
      dates: GrantDatesSerializer.serialize(value.dates),
      effect: EntitlementEffectSerializer.serialize(value.effect),
      entitlement:
        value.entitlement != null
          ? EntitlementIdSerializer.serialize(value.entitlement)
          : value.entitlement,
      feature: FeatureRefSerializer.serialize(value.feature),
      id: OfferGrantIdSerializer.serialize(value.id),
      source: OfferGrantSourceSerializer.serialize(value.source),
      status: SubscriptionGrantStatusSerializer.serialize(value.status),
      type: value.type ?? "entitlement",
      value: EntitlementValueSerializer.serialize(value.value),
      window: OfferGrantWindowSerializer.serialize(value.window),
    };
  },
};
