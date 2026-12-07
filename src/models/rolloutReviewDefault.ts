// this file is @generated
import { decodeString } from "../decode.js";
/** What an owner's silence decides at the review deadline: `keep` where it is, or `accept`. */
export const RolloutReviewDefault = {
  Keep: "keep",
  Accept: "accept",
} as const;
export type RolloutReviewDefault =
  | (typeof RolloutReviewDefault)[keyof typeof RolloutReviewDefault]
  | (string & {});

/** Converts `RolloutReviewDefault` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutReviewDefaultSerializer = {
  parse(json: any, path = "$"): RolloutReviewDefault {
    return decodeString(json, path);
  },

  serialize(value: RolloutReviewDefault): any {
    return value;
  },
};
