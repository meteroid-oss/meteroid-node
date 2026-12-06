// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a plan is in its life: `draft`, never published; `active`, published and sold;
 * `inactive`, published but off pricing pages and checkout links (no v2 write sets it);
 * `archived`, no longer sold, its subscriptions keeping it.
 */
export const PlanStatus = {
  Draft: "draft",
  Active: "active",
  Inactive: "inactive",
  Archived: "archived",
} as const;
export type PlanStatus = (typeof PlanStatus)[keyof typeof PlanStatus] | (string & {});

/** Converts `PlanStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanStatusSerializer = {
  parse(json: any, path = "$"): PlanStatus {
    return decodeString(json, path);
  },

  serialize(value: PlanStatus): any {
    return value;
  },
};
