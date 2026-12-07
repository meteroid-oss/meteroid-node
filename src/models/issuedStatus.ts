// this file is @generated
import { decodeString } from "../decode.js";
/** The status a credit note is issued in. */
export const IssuedStatus = {
  Finalized: "finalized",
  Draft: "draft",
} as const;
export type IssuedStatus = (typeof IssuedStatus)[keyof typeof IssuedStatus];

/** Converts `IssuedStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const IssuedStatusSerializer = {
  parse(json: any, path = "$"): IssuedStatus {
    return decodeString(json, path) as IssuedStatus;
  },

  serialize(value: IssuedStatus | (string & {})): any {
    return value;
  },
};
