// this file is @generated
import { decodeString } from "../decode.js";
/**
 * How a negotiated price moves: `keep_discount` (the target's price less the discount held),
 * `keep` (the same amount), `list` (the target's price).
 */
export const RolloutNegotiatedPrices = {
  KeepDiscount: "keep_discount",
  Keep: "keep",
  List: "list",
} as const;
export type RolloutNegotiatedPrices =
  | (typeof RolloutNegotiatedPrices)[keyof typeof RolloutNegotiatedPrices]
  | (string & {});

/** Converts `RolloutNegotiatedPrices` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutNegotiatedPricesSerializer = {
  parse(json: any, path = "$"): RolloutNegotiatedPrices {
    return decodeString(json, path);
  },

  serialize(value: RolloutNegotiatedPrices): any {
    return value;
  },
};
