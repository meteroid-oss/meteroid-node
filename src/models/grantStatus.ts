// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a grant is: `pending` until its `effective_at`, then `active`, `depleted` once spent,
 * or `expired` once lapsed.
 */
export const GrantStatus = {
  Pending: "pending",
  Active: "active",
  Depleted: "depleted",
  Expired: "expired",
} as const;
export type GrantStatus = (typeof GrantStatus)[keyof typeof GrantStatus] | (string & {});

/** Converts `GrantStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const GrantStatusSerializer = {
  parse(json: any, path = "$"): GrantStatus {
    return decodeString(json, path);
  },

  serialize(value: GrantStatus): any {
    return value;
  },
};
