// this file is @generated
import { decodeString } from "../decode.js";

export const RetentionOutcome = {
  Saved: "SAVED",
  ContactRequested: "CONTACT_REQUESTED",
  Cancelled: "CANCELLED",
} as const;
export type RetentionOutcome = (typeof RetentionOutcome)[keyof typeof RetentionOutcome];

/** Converts `RetentionOutcome` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionOutcomeSerializer = {
  parse(json: any, path = "$"): RetentionOutcome {
    return decodeString(json, path) as RetentionOutcome;
  },

  serialize(value: RetentionOutcome | (string & {})): any {
    return value;
  },
};
