// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type FixedTerminationFee,
  FixedTerminationFeeSerializer,
} from "./fixedTerminationFee.js";
import { type RemainingTermFee, RemainingTermFeeSerializer } from "./remainingTermFee.js";

export interface TerminationFeeFixed extends FixedTerminationFee {
  type: "fixed";
}
export interface TerminationFeePercentOfRemaining extends RemainingTermFee {
  type: "percent_of_remaining";
}

/**
 * The early-termination fee: `fixed`, an amount; `percent_of_remaining`, a percent of the fixed
 * fees left to the term's end.
 */
export type TerminationFee = TerminationFeeFixed | TerminationFeePercentOfRemaining;

/** Converts `TerminationFee` values from (`parse`) and to (`serialize`) their JSON form. */
export const TerminationFeeSerializer = {
  parse(json: any, path = "$"): TerminationFee {
    decodeObject(json, path);
    switch (json["type"]) {
      case "fixed":
        return {
          ...FixedTerminationFeeSerializer.parse(json, path),
          type: "fixed",
        };
      case "percent_of_remaining":
        return {
          ...RemainingTermFeeSerializer.parse(json, path),
          type: "percent_of_remaining",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: TerminationFee): any {
    switch (value.type) {
      case "fixed":
        return {
          ...FixedTerminationFeeSerializer.serialize(value),
          type: "fixed",
        };
      case "percent_of_remaining":
        return {
          ...RemainingTermFeeSerializer.serialize(value),
          type: "percent_of_remaining",
        };
      default:
        return value;
    }
  },
};
