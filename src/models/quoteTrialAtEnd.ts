// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type TrialAwaitsDecision,
  TrialAwaitsDecisionSerializer,
} from "./trialAwaitsDecision.js";
import { type TrialConverts, TrialConvertsSerializer } from "./trialConverts.js";

export interface QuoteTrialAtEndConvert extends TrialConverts {
  type: "convert";
}
export interface QuoteTrialAtEndDecide extends TrialAwaitsDecision {
  type: "decide";
}

/**
 * What the quoted trial's end does: `convert`, billing starts; `decide`, nothing is billed
 * until the trial is ended, extended or the subscription cancelled.
 */
export type QuoteTrialAtEnd = QuoteTrialAtEndConvert | QuoteTrialAtEndDecide;

/** Converts `QuoteTrialAtEnd` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteTrialAtEndSerializer = {
  parse(json: any, path = "$"): QuoteTrialAtEnd {
    decodeObject(json, path);
    switch (json["type"]) {
      case "convert":
        return {
          ...TrialConvertsSerializer.parse(json, path),
          type: "convert",
        };
      case "decide":
        return {
          ...TrialAwaitsDecisionSerializer.parse(json, path),
          type: "decide",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: QuoteTrialAtEnd): any {
    switch (value.type) {
      case "convert":
        return {
          ...TrialConvertsSerializer.serialize(value),
          type: "convert",
        };
      case "decide":
        return {
          ...TrialAwaitsDecisionSerializer.serialize(value),
          type: "decide",
        };
      default:
        return value;
    }
  },
};
