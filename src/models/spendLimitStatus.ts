// this file is @generated
import { decodeString } from "../decode.js";
/** Where the spend stands against the limit. */
export const SpendLimitStatus = {
  Measuring: "measuring",
  Ok: "ok",
  Warning: "warning",
  Reached: "reached",
  Inactive: "inactive",
} as const;
export type SpendLimitStatus =
  | (typeof SpendLimitStatus)[keyof typeof SpendLimitStatus]
  | (string & {});

/** Converts `SpendLimitStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const SpendLimitStatusSerializer = {
  parse(json: any, path = "$"): SpendLimitStatus {
    return decodeString(json, path);
  },

  serialize(value: SpendLimitStatus): any {
    return value;
  },
};
