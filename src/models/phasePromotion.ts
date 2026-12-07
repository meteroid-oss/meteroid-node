// this file is @generated
import { decodeObject } from "../decode.js";
import { type PhaseCredit, PhaseCreditSerializer } from "./phaseCredit.js";
import { type PhaseDiscount, PhaseDiscountSerializer } from "./phaseDiscount.js";
import { type PhaseEntitlement, PhaseEntitlementSerializer } from "./phaseEntitlement.js";

export interface PhasePromotionDiscount extends PhaseDiscount {
  type: "discount";
}
export interface PhasePromotionCredit extends PhaseCredit {
  type: "credit";
}
export interface PhasePromotionEntitlement extends PhaseEntitlement {
  type: "entitlement";
}

/** A promotion over a phase, as written. */
export type PhasePromotion =
  | PhasePromotionDiscount
  | PhasePromotionCredit
  | PhasePromotionEntitlement;

/** Converts `PhasePromotion` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhasePromotionSerializer = {
  parse(json: any, path = "$"): PhasePromotion {
    decodeObject(json, path);
    switch (json["type"]) {
      case "discount":
        return {
          ...PhaseDiscountSerializer.parse(json, path),
          type: "discount",
        };
      case "credit":
        return {
          ...PhaseCreditSerializer.parse(json, path),
          type: "credit",
        };
      case "entitlement":
        return {
          ...PhaseEntitlementSerializer.parse(json, path),
          type: "entitlement",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: PhasePromotion): any {
    switch (value.type) {
      case "discount":
        return {
          ...PhaseDiscountSerializer.serialize(value),
          type: "discount",
        };
      case "credit":
        return {
          ...PhaseCreditSerializer.serialize(value),
          type: "credit",
        };
      case "entitlement":
        return {
          ...PhaseEntitlementSerializer.serialize(value),
          type: "entitlement",
        };
      default:
        return value;
    }
  },
};
