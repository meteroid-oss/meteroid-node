// this file is @generated
import { decodeString } from "../decode.js";
/** What the date of a renewal notice is. */
export const RenewalMode = {
  Renewing: "renewing",
  Ending: "ending",
  Cancelling: "cancelling",
} as const;
export type RenewalMode = (typeof RenewalMode)[keyof typeof RenewalMode] | (string & {});

/** Converts `RenewalMode` values from (`parse`) and to (`serialize`) their JSON form. */
export const RenewalModeSerializer = {
  parse(json: any, path = "$"): RenewalMode {
    return decodeString(json, path);
  },

  serialize(value: RenewalMode): any {
    return value;
  },
};
