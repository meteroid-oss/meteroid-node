// this file is @generated
import { decodeString } from "../decode.js";
/**
 * When it moves: `at_renewal`, `term_end` (a contract, by its renewal), `ramp` (half of each
 * price change on a renewal, all of it on the next), `delayed` (over the shock line), `pay_less`.
 */
export const RolloutTrack = {
  AtRenewal: "at_renewal",
  TermEnd: "term_end",
  Ramp: "ramp",
  Delayed: "delayed",
  PayLess: "pay_less",
} as const;
export type RolloutTrack =
  | (typeof RolloutTrack)[keyof typeof RolloutTrack]
  | (string & {});

/** Converts `RolloutTrack` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutTrackSerializer = {
  parse(json: any, path = "$"): RolloutTrack {
    return decodeString(json, path);
  },

  serialize(value: RolloutTrack): any {
    return value;
  },
};
