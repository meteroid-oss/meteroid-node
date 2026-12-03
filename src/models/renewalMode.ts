// this file is @generated
import { decodeString } from "../decode.js";

export const RenewalMode = {
  Renewing: "RENEWING",
  Ending: "ENDING",
  Cancelling: "CANCELLING",
} as const;
export type RenewalMode = (typeof RenewalMode)[keyof typeof RenewalMode];

/** Converts `RenewalMode` values from (`parse`) and to (`serialize`) their JSON form. */
export const RenewalModeSerializer = {
  parse(json: any, path = "$"): RenewalMode {
    return decodeString(json, path) as RenewalMode;
  },

  serialize(value: RenewalMode | (string & {})): any {
    return value;
  },
};
