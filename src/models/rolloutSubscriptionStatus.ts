// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a subscription of a rollout stands: `preparing` its proposal, `ready` to be written,
 * `left_out` or `blocked` with why, `written` on it, `applied`, `changed` since scheduled,
 * `withdrawn`, `superseded`, or `failed`.
 */
export const RolloutSubscriptionStatus = {
  Preparing: "preparing",
  Ready: "ready",
  LeftOut: "left_out",
  Blocked: "blocked",
  Written: "written",
  Applied: "applied",
  Changed: "changed",
  Withdrawn: "withdrawn",
  Superseded: "superseded",
  Failed: "failed",
} as const;
export type RolloutSubscriptionStatus =
  | (typeof RolloutSubscriptionStatus)[keyof typeof RolloutSubscriptionStatus]
  | (string & {});

/** Converts `RolloutSubscriptionStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutSubscriptionStatusSerializer = {
  parse(json: any, path = "$"): RolloutSubscriptionStatus {
    return decodeString(json, path);
  },

  serialize(value: RolloutSubscriptionStatus): any {
    return value;
  },
};
