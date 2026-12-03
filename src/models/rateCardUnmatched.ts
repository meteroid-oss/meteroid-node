// this file is @generated
import { decodeString } from "../decode.js";
/** What usage no key rates does. */
export const RateCardUnmatched = {
  Hold: "HOLD",
  Ignore: "IGNORE",
} as const;
export type RateCardUnmatched =
  (typeof RateCardUnmatched)[keyof typeof RateCardUnmatched];

/** Converts `RateCardUnmatched` values from (`parse`) and to (`serialize`) their JSON form. */
export const RateCardUnmatchedSerializer = {
  parse(json: any, path = "$"): RateCardUnmatched {
    return decodeString(json, path) as RateCardUnmatched;
  },

  serialize(value: RateCardUnmatched | (string & {})): any {
    return value;
  },
};
