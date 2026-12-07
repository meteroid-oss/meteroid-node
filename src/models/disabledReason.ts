// this file is @generated
import { decodeString } from "../decode.js";
/** Why an endpoint receives nothing. */
export const DisabledReason = {
  Manual: "manual",
  AutoFailures: "auto_failures",
  Gone: "gone",
} as const;
export type DisabledReason =
  | (typeof DisabledReason)[keyof typeof DisabledReason]
  | (string & {});

/** Converts `DisabledReason` values from (`parse`) and to (`serialize`) their JSON form. */
export const DisabledReasonSerializer = {
  parse(json: any, path = "$"): DisabledReason {
    return decodeString(json, path);
  },

  serialize(value: DisabledReason): any {
    return value;
  },
};
