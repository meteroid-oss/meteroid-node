// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type PortalActions, PortalActionsSerializer } from "./portalActions.js";
import { type PortalPolicyId, PortalPolicyIdSerializer } from "./portalPolicyId.js";
/** How the customer portal treats a new subscription (a plan feature). */
export interface SubscriptionPortalInput {
  /**
   * Actions set for this subscription over the policy it follows; an action left out is as
   * the policy sets it.
   */
  actions?: PortalActions | undefined;
  /**
   * A portal policy of yours, `ppol_…`, in place of its plan's default; the plan's default
   * when left out.
   */
  policyId?: PortalPolicyId | null | undefined;
}

/** Converts `SubscriptionPortalInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionPortalInputSerializer = {
  parse(json: any, path = "$"): SubscriptionPortalInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["actions", "policy_id"]),
      actions:
        json["actions"] != null
          ? PortalActionsSerializer.parse(json["actions"], decodePath(path, "actions"))
          : undefined,
      policyId:
        json["policy_id"] != null
          ? PortalPolicyIdSerializer.parse(
              json["policy_id"],
              decodePath(path, "policy_id")
            )
          : json["policy_id"],
    };
  },

  serialize(value: SubscriptionPortalInput): any {
    return {
      ...extraProperties(value, ["actions", "policyId"]),
      actions:
        value.actions != null
          ? PortalActionsSerializer.serialize(value.actions)
          : undefined,
      policy_id:
        value.policyId != null
          ? PortalPolicyIdSerializer.serialize(value.policyId)
          : value.policyId,
    };
  },
};
