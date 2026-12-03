// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
/**
 * What a subscription's own rows grant on a level another subscription decides: "grants 1k;
 * Pro on the customer decides 10k".
 */
export interface SubscriptionGrant {
  decidingPlanName?: string | null | undefined;
  /** The deciding subscription's resource (`site=s1`); absent for the customer's own. */
  decidingResourcePath?: string | null | undefined;
  decidingSubscriptionId: string;
  /** Absent when the subscription includes the feature through its product alone. */
  value?: EntitlementValue | null | undefined;
}

/** Converts `SubscriptionGrant` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionGrantSerializer = {
  parse(json: any, path = "$"): SubscriptionGrant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "deciding_plan_name",
        "deciding_resource_path",
        "deciding_subscription_id",
        "value",
      ]),
      decidingPlanName:
        json["deciding_plan_name"] != null
          ? decodeString(json["deciding_plan_name"], path, "deciding_plan_name")
          : json["deciding_plan_name"],
      decidingResourcePath:
        json["deciding_resource_path"] != null
          ? decodeString(json["deciding_resource_path"], path, "deciding_resource_path")
          : json["deciding_resource_path"],
      decidingSubscriptionId: decodeString(
        json["deciding_subscription_id"],
        path,
        "deciding_subscription_id"
      ),
      value:
        json["value"] != null
          ? EntitlementValueSerializer.parse(json["value"], decodePath(path, "value"))
          : json["value"],
    };
  },

  serialize(value: SubscriptionGrant): any {
    return {
      ...extraProperties(value, [
        "decidingPlanName",
        "decidingResourcePath",
        "decidingSubscriptionId",
        "value",
      ]),
      deciding_plan_name: value.decidingPlanName,
      deciding_resource_path: value.decidingResourcePath,
      deciding_subscription_id: value.decidingSubscriptionId,
      value:
        value.value != null
          ? EntitlementValueSerializer.serialize(value.value)
          : value.value,
    };
  },
};
