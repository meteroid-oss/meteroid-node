// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import {
  type EffectiveEntitlementValue,
  EffectiveEntitlementValueSerializer,
} from "./effectiveEntitlementValue.js";
import { type FeatureRef, FeatureRefSerializer } from "./featureRef.js";
import {
  type SubscriptionGrant,
  SubscriptionGrantSerializer,
} from "./subscriptionGrant.js";
/** Merged entitlement value for a feature for a specific customer, enriched with live usage data. */
export interface EffectiveEntitlement {
  feature: FeatureRef;
  /** On a subscription's entitlements, when another subscription decides the value. */
  ownGrant?: SubscriptionGrant | null | undefined;
  value: EffectiveEntitlementValue;
}

/** Converts `EffectiveEntitlement` values from (`parse`) and to (`serialize`) their JSON form. */
export const EffectiveEntitlementSerializer = {
  parse(json: any, path = "$"): EffectiveEntitlement {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["feature", "own_grant", "value"]),
      feature: FeatureRefSerializer.parse(json["feature"], decodePath(path, "feature")),
      ownGrant:
        json["own_grant"] != null
          ? SubscriptionGrantSerializer.parse(
              json["own_grant"],
              decodePath(path, "own_grant")
            )
          : json["own_grant"],
      value: EffectiveEntitlementValueSerializer.parse(
        json["value"],
        decodePath(path, "value")
      ),
    };
  },

  serialize(value: EffectiveEntitlement): any {
    return {
      ...extraProperties(value, ["feature", "ownGrant", "value"]),
      feature: FeatureRefSerializer.serialize(value.feature),
      own_grant:
        value.ownGrant != null
          ? SubscriptionGrantSerializer.serialize(value.ownGrant)
          : value.ownGrant,
      value: EffectiveEntitlementValueSerializer.serialize(value.value),
    };
  },
};
