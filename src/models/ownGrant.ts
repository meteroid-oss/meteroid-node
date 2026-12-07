// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type LevelResource, LevelResourceSerializer } from "./levelResource.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/** What this subscription's own rows grant on a level another subscription decides. */
export interface OwnGrant {
  /** The name of the deciding subscription's plan. */
  decidingPlanName?: string | undefined;
  /**
   * The resource the deciding subscription is for; absent for a subscription of the customer
   * as a whole.
   */
  decidingResource?: LevelResource | undefined;
  decidingSubscription: SubscriptionRef;
  /** Absent when it includes the feature through its product alone. */
  value?: EntitlementValue | undefined;
}

/** Converts `OwnGrant` values from (`parse`) and to (`serialize`) their JSON form. */
export const OwnGrantSerializer = {
  parse(json: any, path = "$"): OwnGrant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "deciding_plan_name",
        "deciding_resource",
        "deciding_subscription",
        "value",
      ]),
      decidingPlanName:
        json["deciding_plan_name"] != null
          ? decodeString(json["deciding_plan_name"], path, "deciding_plan_name")
          : undefined,
      decidingResource:
        json["deciding_resource"] != null
          ? LevelResourceSerializer.parse(
              json["deciding_resource"],
              decodePath(path, "deciding_resource")
            )
          : undefined,
      decidingSubscription: SubscriptionRefSerializer.parse(
        json["deciding_subscription"],
        decodePath(path, "deciding_subscription")
      ),
      value:
        json["value"] != null
          ? EntitlementValueSerializer.parse(json["value"], decodePath(path, "value"))
          : undefined,
    };
  },

  serialize(value: OwnGrant): any {
    return {
      ...extraProperties(value, [
        "decidingPlanName",
        "decidingResource",
        "decidingSubscription",
        "value",
      ]),
      deciding_plan_name: value.decidingPlanName,
      deciding_resource:
        value.decidingResource != null
          ? LevelResourceSerializer.serialize(value.decidingResource)
          : undefined,
      deciding_subscription: SubscriptionRefSerializer.serialize(
        value.decidingSubscription
      ),
      value:
        value.value != null
          ? EntitlementValueSerializer.serialize(value.value)
          : undefined,
    };
  },
};
