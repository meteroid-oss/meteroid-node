// this file is @generated
import { decodeString } from "../decode.js";
/**
 * A sales-led subscription's review by its owner: `pending`, `accepted`, `adjusted` (its prices
 * or date), `kept` where it is; `none` when it needs none.
 */
export const RolloutReview = {
  None: "none",
  Pending: "pending",
  Accepted: "accepted",
  Adjusted: "adjusted",
  Kept: "kept",
} as const;
export type RolloutReview =
  | (typeof RolloutReview)[keyof typeof RolloutReview]
  | (string & {});

/** Converts `RolloutReview` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutReviewSerializer = {
  parse(json: any, path = "$"): RolloutReview {
    return decodeString(json, path);
  },

  serialize(value: RolloutReview): any {
    return value;
  },
};
