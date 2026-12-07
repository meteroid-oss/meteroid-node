// this file is @generated
import { decodeString } from "../decode.js";
/** What counts a limit's usage. */
export const LimitCountedBy = {
  Events: "events",
  App: "app",
  Credits: "credits",
} as const;
export type LimitCountedBy =
  | (typeof LimitCountedBy)[keyof typeof LimitCountedBy]
  | (string & {});

/** Converts `LimitCountedBy` values from (`parse`) and to (`serialize`) their JSON form. */
export const LimitCountedBySerializer = {
  parse(json: any, path = "$"): LimitCountedBy {
    return decodeString(json, path);
  },

  serialize(value: LimitCountedBy): any {
    return value;
  },
};
