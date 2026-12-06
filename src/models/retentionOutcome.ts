// this file is @generated
import { decodeString } from "../decode.js";
/** How a portal cancel flow ended. */
export const RetentionOutcome = {
  Saved: "saved",
  ContactRequested: "contact_requested",
  Cancelled: "cancelled",
} as const;
export type RetentionOutcome =
  | (typeof RetentionOutcome)[keyof typeof RetentionOutcome]
  | (string & {});

/** Converts `RetentionOutcome` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionOutcomeSerializer = {
  parse(json: any, path = "$"): RetentionOutcome {
    return decodeString(json, path);
  },

  serialize(value: RetentionOutcome): any {
    return value;
  },
};
