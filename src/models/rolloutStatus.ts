// this file is @generated
import { decodeString } from "../decode.js";

export const RolloutStatus = {
  Draft: "draft",
  Scheduled: "scheduled",
  Completed: "completed",
  Cancelled: "cancelled",
} as const;
export type RolloutStatus =
  | (typeof RolloutStatus)[keyof typeof RolloutStatus]
  | (string & {});

/** Converts `RolloutStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutStatusSerializer = {
  parse(json: any, path = "$"): RolloutStatus {
    return decodeString(json, path);
  },

  serialize(value: RolloutStatus): any {
    return value;
  },
};
