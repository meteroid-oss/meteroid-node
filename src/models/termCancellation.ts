// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type CancellableAnytime,
  CancellableAnytimeSerializer,
} from "./cancellableAnytime.js";
import {
  type CancellableAtTermEnd,
  CancellableAtTermEndSerializer,
} from "./cancellableAtTermEnd.js";
import {
  type CancellableWithFee,
  CancellableWithFeeSerializer,
} from "./cancellableWithFee.js";

export interface TermCancellationAnytime extends CancellableAnytime {
  type: "anytime";
}
export interface TermCancellationAtTermEnd extends CancellableAtTermEnd {
  type: "at_term_end";
}
export interface TermCancellationWithFee extends CancellableWithFee {
  type: "with_fee";
}

/**
 * When the subscription may be cancelled before its term ends: `anytime`; `at_term_end` only
 * (a lock-in); `with_fee`, earlier with an early-termination fee. A lock-in or a fee is
 * Enterprise's full contract terms.
 */
export type TermCancellation =
  | TermCancellationAnytime
  | TermCancellationAtTermEnd
  | TermCancellationWithFee;

/** Converts `TermCancellation` values from (`parse`) and to (`serialize`) their JSON form. */
export const TermCancellationSerializer = {
  parse(json: any, path = "$"): TermCancellation {
    decodeObject(json, path);
    switch (json["type"]) {
      case "anytime":
        return {
          ...CancellableAnytimeSerializer.parse(json, path),
          type: "anytime",
        };
      case "at_term_end":
        return {
          ...CancellableAtTermEndSerializer.parse(json, path),
          type: "at_term_end",
        };
      case "with_fee":
        return {
          ...CancellableWithFeeSerializer.parse(json, path),
          type: "with_fee",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: TermCancellation): any {
    switch (value.type) {
      case "anytime":
        return {
          ...CancellableAnytimeSerializer.serialize(value),
          type: "anytime",
        };
      case "at_term_end":
        return {
          ...CancellableAtTermEndSerializer.serialize(value),
          type: "at_term_end",
        };
      case "with_fee":
        return {
          ...CancellableWithFeeSerializer.serialize(value),
          type: "with_fee",
        };
      default:
        return value;
    }
  },
};
