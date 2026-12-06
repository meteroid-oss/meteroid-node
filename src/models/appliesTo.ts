// this file is @generated
import { decodeString } from "../decode.js";
/** What the credit pays: `all`, any charge (the default), or `usage` charges only. */
export const AppliesTo = {
  All: "all",
  Usage: "usage",
} as const;
export type AppliesTo = (typeof AppliesTo)[keyof typeof AppliesTo] | (string & {});

/** Converts `AppliesTo` values from (`parse`) and to (`serialize`) their JSON form. */
export const AppliesToSerializer = {
  parse(json: any, path = "$"): AppliesTo {
    return decodeString(json, path);
  },

  serialize(value: AppliesTo): any {
    return value;
  },
};
