// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type FeatureKind, FeatureKindSerializer } from "./featureKind.js";
import { type FeatureRef, FeatureRefSerializer } from "./featureRef.js";
import { type LevelKind, LevelKindSerializer } from "./levelKind.js";
import { type LevelResource, LevelResourceSerializer } from "./levelResource.js";
import { type Origin, OriginSerializer } from "./origin.js";
import { type OwnGrant, OwnGrantSerializer } from "./ownGrant.js";
import { type Policy, PolicySerializer } from "./policy.js";
import { type ProductRef, ProductRefSerializer } from "./productRef.js";
import { type ResourceTypeRef, ResourceTypeRefSerializer } from "./resourceTypeRef.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
import { type UsageWindow, UsageWindowSerializer } from "./usageWindow.js";
/** A feature the subscription includes, at the level it includes it. */
export interface SubscriptionEntitlement {
  /** The resource type the feature applies per; none: the customer. */
  appliesPer?: ResourceTypeRef | undefined;
  decidingSubscription?: SubscriptionRef | undefined;
  feature: FeatureRef;
  level: LevelKind;
  /** The feature's name. */
  name: string;
  origin?: Origin | undefined;
  ownGrant?: OwnGrant | undefined;
  policy?: Policy | undefined;
  /** The product the feature belongs to; none for a feature of the whole catalog. */
  product?: ProductRef | undefined;
  /**
   * A limit counted from credits that is `on`: the credit in its unit the deciding
   * subscription can spend, never below 0.
   */
  remaining?: string | undefined;
  /** With `level: resource_type`: the resource the subscription is for. */
  resource?: LevelResource | undefined;
  /** With `level: resource_type`. */
  resourceType?: ResourceTypeRef | undefined;
  type: FeatureKind;
  /** What a number or a limit counts. */
  unit?: string | undefined;
  /**
   * A limit's usage at the level: the count your app reported, or the metric's events over
   * `window`; absent when it could not be read.
   */
  used?: string | undefined;
  /** The deciding subscription's value at the level. */
  value?: EntitlementValue | undefined;
  window?: UsageWindow | undefined;
}

/** Converts `SubscriptionEntitlement` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionEntitlementSerializer = {
  parse(json: any, path = "$"): SubscriptionEntitlement {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "applies_per",
        "deciding_subscription",
        "feature",
        "level",
        "name",
        "origin",
        "own_grant",
        "policy",
        "product",
        "remaining",
        "resource",
        "resource_type",
        "type",
        "unit",
        "used",
        "value",
        "window",
      ]),
      appliesPer:
        json["applies_per"] != null
          ? ResourceTypeRefSerializer.parse(
              json["applies_per"],
              decodePath(path, "applies_per")
            )
          : undefined,
      decidingSubscription:
        json["deciding_subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["deciding_subscription"],
              decodePath(path, "deciding_subscription")
            )
          : undefined,
      feature: FeatureRefSerializer.parse(json["feature"], decodePath(path, "feature")),
      level: LevelKindSerializer.parse(json["level"], decodePath(path, "level")),
      name: decodeString(json["name"], path, "name"),
      origin:
        json["origin"] != null
          ? OriginSerializer.parse(json["origin"], decodePath(path, "origin"))
          : undefined,
      ownGrant:
        json["own_grant"] != null
          ? OwnGrantSerializer.parse(json["own_grant"], decodePath(path, "own_grant"))
          : undefined,
      policy:
        json["policy"] != null
          ? PolicySerializer.parse(json["policy"], decodePath(path, "policy"))
          : undefined,
      product:
        json["product"] != null
          ? ProductRefSerializer.parse(json["product"], decodePath(path, "product"))
          : undefined,
      remaining:
        json["remaining"] != null
          ? decodeString(json["remaining"], path, "remaining")
          : undefined,
      resource:
        json["resource"] != null
          ? LevelResourceSerializer.parse(json["resource"], decodePath(path, "resource"))
          : undefined,
      resourceType:
        json["resource_type"] != null
          ? ResourceTypeRefSerializer.parse(
              json["resource_type"],
              decodePath(path, "resource_type")
            )
          : undefined,
      type: FeatureKindSerializer.parse(json["type"], decodePath(path, "type")),
      unit: json["unit"] != null ? decodeString(json["unit"], path, "unit") : undefined,
      used: json["used"] != null ? decodeString(json["used"], path, "used") : undefined,
      value:
        json["value"] != null
          ? EntitlementValueSerializer.parse(json["value"], decodePath(path, "value"))
          : undefined,
      window:
        json["window"] != null
          ? UsageWindowSerializer.parse(json["window"], decodePath(path, "window"))
          : undefined,
    };
  },

  serialize(value: SubscriptionEntitlement): any {
    return {
      ...extraProperties(value, [
        "appliesPer",
        "decidingSubscription",
        "feature",
        "level",
        "name",
        "origin",
        "ownGrant",
        "policy",
        "product",
        "remaining",
        "resource",
        "resourceType",
        "type",
        "unit",
        "used",
        "value",
        "window",
      ]),
      applies_per:
        value.appliesPer != null
          ? ResourceTypeRefSerializer.serialize(value.appliesPer)
          : undefined,
      deciding_subscription:
        value.decidingSubscription != null
          ? SubscriptionRefSerializer.serialize(value.decidingSubscription)
          : undefined,
      feature: FeatureRefSerializer.serialize(value.feature),
      level: LevelKindSerializer.serialize(value.level),
      name: value.name,
      origin: value.origin != null ? OriginSerializer.serialize(value.origin) : undefined,
      own_grant:
        value.ownGrant != null ? OwnGrantSerializer.serialize(value.ownGrant) : undefined,
      policy: value.policy != null ? PolicySerializer.serialize(value.policy) : undefined,
      product:
        value.product != null ? ProductRefSerializer.serialize(value.product) : undefined,
      remaining: value.remaining,
      resource:
        value.resource != null
          ? LevelResourceSerializer.serialize(value.resource)
          : undefined,
      resource_type:
        value.resourceType != null
          ? ResourceTypeRefSerializer.serialize(value.resourceType)
          : undefined,
      type: FeatureKindSerializer.serialize(value.type),
      unit: value.unit,
      used: value.used,
      value:
        value.value != null
          ? EntitlementValueSerializer.serialize(value.value)
          : undefined,
      window:
        value.window != null ? UsageWindowSerializer.serialize(value.window) : undefined,
    };
  },
};
