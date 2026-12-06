// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type PhaseMinimumAmountVariant,
  PhaseMinimumAmountVariantSerializer,
} from "./phaseMinimumAmountVariant.js";
import {
  type PhaseMinimumEndedVariant,
  PhaseMinimumEndedVariantSerializer,
} from "./phaseMinimumEndedVariant.js";
import {
  type PhaseMinimumKeptVariant,
  PhaseMinimumKeptVariantSerializer,
} from "./phaseMinimumKeptVariant.js";

export interface PhaseMinimumKept extends PhaseMinimumKeptVariant {
  type: "kept";
}
export interface PhaseMinimumEnded extends PhaseMinimumEndedVariant {
  type: "ended";
}
export interface PhaseMinimumAmount extends PhaseMinimumAmountVariant {
  type: "amount";
}

/** The minimum commitment a phase bills. */
export type PhaseMinimum = PhaseMinimumKept | PhaseMinimumEnded | PhaseMinimumAmount;

/** Converts `PhaseMinimum` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhaseMinimumSerializer = {
  parse(json: any, path = "$"): PhaseMinimum {
    decodeObject(json, path);
    switch (json["type"]) {
      case "kept":
        return {
          ...PhaseMinimumKeptVariantSerializer.parse(json, path),
          type: "kept",
        };
      case "ended":
        return {
          ...PhaseMinimumEndedVariantSerializer.parse(json, path),
          type: "ended",
        };
      case "amount":
        return {
          ...PhaseMinimumAmountVariantSerializer.parse(json, path),
          type: "amount",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: PhaseMinimum): any {
    switch (value.type) {
      case "kept":
        return {
          ...PhaseMinimumKeptVariantSerializer.serialize(value),
          type: "kept",
        };
      case "ended":
        return {
          ...PhaseMinimumEndedVariantSerializer.serialize(value),
          type: "ended",
        };
      case "amount":
        return {
          ...PhaseMinimumAmountVariantSerializer.serialize(value),
          type: "amount",
        };
      default:
        return value;
    }
  },
};
