// this file is @generated
import { decodeString } from "../decode.js";
/** What a rollout does to one of a subscription's prices. */
export const PriceLineChange = {
  Repriced: "REPRICED",
  Kept: "KEPT",
  Added: "ADDED",
  Removed: "REMOVED",
} as const;
export type PriceLineChange = (typeof PriceLineChange)[keyof typeof PriceLineChange];

/** Converts `PriceLineChange` values from (`parse`) and to (`serialize`) their JSON form. */
export const PriceLineChangeSerializer = {
  parse(json: any, path = "$"): PriceLineChange {
    return decodeString(json, path) as PriceLineChange;
  },

  serialize(value: PriceLineChange | (string & {})): any {
    return value;
  },
};
