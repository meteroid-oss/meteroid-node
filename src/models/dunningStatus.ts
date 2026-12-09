// this file is @generated
import { decodeString } from "../decode.js";
/** Where the retries of an invoice's failed automatic charge stand. */
export const DunningStatus = {
  Retrying: "retrying",
  Stopped: "stopped",
  Exhausted: "exhausted",
  Paused: "paused",
} as const;
export type DunningStatus =
  | (typeof DunningStatus)[keyof typeof DunningStatus]
  | (string & {});

/** Converts `DunningStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const DunningStatusSerializer = {
  parse(json: any, path = "$"): DunningStatus {
    return decodeString(json, path);
  },

  serialize(value: DunningStatus): any {
    return value;
  },
};
