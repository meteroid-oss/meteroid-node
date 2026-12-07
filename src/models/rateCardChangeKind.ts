// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What a change of a rate card was: `created`, `rates_set` (a batch of rates and removals),
 * `updated` (renamed, or what unmatched usage does changed), `archived` or `unarchived`.
 */
export const RateCardChangeKind = {
  Created: "created",
  RatesSet: "rates_set",
  Updated: "updated",
  Archived: "archived",
  Unarchived: "unarchived",
} as const;
export type RateCardChangeKind =
  | (typeof RateCardChangeKind)[keyof typeof RateCardChangeKind]
  | (string & {});

/** Converts `RateCardChangeKind` values from (`parse`) and to (`serialize`) their JSON form. */
export const RateCardChangeKindSerializer = {
  parse(json: any, path = "$"): RateCardChangeKind {
    return decodeString(json, path);
  },

  serialize(value: RateCardChangeKind): any {
    return value;
  },
};
