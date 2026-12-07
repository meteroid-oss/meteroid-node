// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type PortalActions, PortalActionsSerializer } from "./portalActions.js";
import { type PortalPolicyId, PortalPolicyIdSerializer } from "./portalPolicyId.js";
/**
 * How the customer portal treats the subscription: its own portal policy, if any, and the
 * actions it sets over the policy it follows.
 */
export interface SubscriptionPortal {
  /**
   * What the customer may do in the portal, every action: its policy with `actions` over it.
   * Answered by the single read (`GET /subscriptions/{id_or_external_id}`) only.
   */
  access?: PortalActions | undefined;
  /** The actions it sets over the policy; the others are as the policy sets them. */
  actions: PortalActions;
  /** Its own portal policy, `ppol_…`; null when it follows its plan's default. */
  policyId: PortalPolicyId | null;
}

/** Converts `SubscriptionPortal` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionPortalSerializer = {
  parse(json: any, path = "$"): SubscriptionPortal {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["access", "actions", "policy_id"]),
      access:
        json["access"] != null
          ? PortalActionsSerializer.parse(json["access"], decodePath(path, "access"))
          : undefined,
      actions: PortalActionsSerializer.parse(
        json["actions"],
        decodePath(path, "actions")
      ),
      policyId:
        json["policy_id"] != null
          ? PortalPolicyIdSerializer.parse(
              json["policy_id"],
              decodePath(path, "policy_id")
            )
          : json["policy_id"],
    };
  },

  serialize(value: SubscriptionPortal): any {
    return {
      ...extraProperties(value, ["access", "actions", "policyId"]),
      access:
        value.access != null
          ? PortalActionsSerializer.serialize(value.access)
          : undefined,
      actions: PortalActionsSerializer.serialize(value.actions),
      policy_id:
        value.policyId != null
          ? PortalPolicyIdSerializer.serialize(value.policyId)
          : value.policyId,
    };
  },
};
