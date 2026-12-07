// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What the limit's owner wants once it is reached. Meteroid only alerts and reports it: your
 * product stops usage, or not.
 */
export const SpendLimitAction = {
  Notify: "notify",
  Stop: "stop",
} as const;
export type SpendLimitAction =
  | (typeof SpendLimitAction)[keyof typeof SpendLimitAction]
  | (string & {});

/** Converts `SpendLimitAction` values from (`parse`) and to (`serialize`) their JSON form. */
export const SpendLimitActionSerializer = {
  parse(json: any, path = "$"): SpendLimitAction {
    return decodeString(json, path);
  },

  serialize(value: SpendLimitAction): any {
    return value;
  },
};
