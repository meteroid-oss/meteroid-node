// this file is @generated
import { decodeString } from "../decode.js";
/** What a rollout does to one of a subscription's prices. */
export const PriceLineChange = {
  Repriced: "repriced",
  Kept: "kept",
  Added: "added",
  Removed: "removed",
} as const;
export type PriceLineChange =
  | (typeof PriceLineChange)[keyof typeof PriceLineChange]
  | (string & {});

/** Converts `PriceLineChange` values from (`parse`) and to (`serialize`) their JSON form. */
export const PriceLineChangeSerializer = {
  parse(json: any, path = "$"): PriceLineChange {
    return decodeString(json, path);
  },

  serialize(value: PriceLineChange): any {
    return value;
  },
};
