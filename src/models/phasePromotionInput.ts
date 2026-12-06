// this file is @generated
import { decodeObject } from "../decode.js";
import { type PhaseCreditInput, PhaseCreditInputSerializer } from "./phaseCreditInput.js";
import {
  type PhaseDiscountInput,
  PhaseDiscountInputSerializer,
} from "./phaseDiscountInput.js";
import {
  type PhaseEntitlementInput,
  PhaseEntitlementInputSerializer,
} from "./phaseEntitlementInput.js";

export interface PhasePromotionInputDiscount extends PhaseDiscountInput {
  type: "discount";
}
export interface PhasePromotionInputCredit extends PhaseCreditInput {
  type: "credit";
}
export interface PhasePromotionInputEntitlement extends PhaseEntitlementInput {
  type: "entitlement";
}

/**
 * A promotion over a phase, from its start, for `months` or the whole phase: a `discount`,
 * promotional `credit` or an `entitlement`. An add-on over a phase is one of its `add_ons`,
 * never a promotion.
 */
export type PhasePromotionInput =
  | PhasePromotionInputDiscount
  | PhasePromotionInputCredit
  | PhasePromotionInputEntitlement;

/** Converts `PhasePromotionInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhasePromotionInputSerializer = {
  parse(json: any, path = "$"): PhasePromotionInput {
    decodeObject(json, path);
    switch (json["type"]) {
      case "discount":
        return {
          ...PhaseDiscountInputSerializer.parse(json, path),
          type: "discount",
        };
      case "credit":
        return {
          ...PhaseCreditInputSerializer.parse(json, path),
          type: "credit",
        };
      case "entitlement":
        return {
          ...PhaseEntitlementInputSerializer.parse(json, path),
          type: "entitlement",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: PhasePromotionInput): any {
    switch (value.type) {
      case "discount":
        return {
          ...PhaseDiscountInputSerializer.serialize(value),
          type: "discount",
        };
      case "credit":
        return {
          ...PhaseCreditInputSerializer.serialize(value),
          type: "credit",
        };
      case "entitlement":
        return {
          ...PhaseEntitlementInputSerializer.serialize(value),
          type: "entitlement",
        };
      default:
        return value;
    }
  },
};
