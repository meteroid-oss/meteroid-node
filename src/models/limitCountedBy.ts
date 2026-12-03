// this file is @generated
import { decodeString } from "../decode.js";

export const LimitCountedBy = {
  Events: "EVENTS",
  App: "APP",
  Credits: "CREDITS",
} as const;
export type LimitCountedBy = (typeof LimitCountedBy)[keyof typeof LimitCountedBy];

/** Converts `LimitCountedBy` values from (`parse`) and to (`serialize`) their JSON form. */
export const LimitCountedBySerializer = {
  parse(json: any, path = "$"): LimitCountedBy {
    return decodeString(json, path) as LimitCountedBy;
  },

  serialize(value: LimitCountedBy | (string & {})): any {
    return value;
  },
};
