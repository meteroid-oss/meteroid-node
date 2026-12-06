// this file is @generated
import { decodeObject } from "../decode.js";
import { type CustomMinimum, CustomMinimumSerializer } from "./customMinimum.js";
import { type MinimumOfThePlan, MinimumOfThePlanSerializer } from "./minimumOfThePlan.js";
import { type NoMinimum, NoMinimumSerializer } from "./noMinimum.js";

export interface SubscriptionMinimumInputPlan extends MinimumOfThePlan {
  type: "plan";
}
export interface SubscriptionMinimumInputNone extends NoMinimum {
  type: "none";
}
export interface SubscriptionMinimumInputCustom extends CustomMinimum {
  type: "custom";
}

/**
 * The floor on what a new subscription is billed each period: its plan's (`plan`), none
 * (`none`), or its own (`custom`, Enterprise).
 */
export type SubscriptionMinimumInput =
  | SubscriptionMinimumInputPlan
  | SubscriptionMinimumInputNone
  | SubscriptionMinimumInputCustom;

/** Converts `SubscriptionMinimumInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionMinimumInputSerializer = {
  parse(json: any, path = "$"): SubscriptionMinimumInput {
    decodeObject(json, path);
    switch (json["type"]) {
      case "plan":
        return {
          ...MinimumOfThePlanSerializer.parse(json, path),
          type: "plan",
        };
      case "none":
        return {
          ...NoMinimumSerializer.parse(json, path),
          type: "none",
        };
      case "custom":
        return {
          ...CustomMinimumSerializer.parse(json, path),
          type: "custom",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: SubscriptionMinimumInput): any {
    switch (value.type) {
      case "plan":
        return {
          ...MinimumOfThePlanSerializer.serialize(value),
          type: "plan",
        };
      case "none":
        return {
          ...NoMinimumSerializer.serialize(value),
          type: "none",
        };
      case "custom":
        return {
          ...CustomMinimumSerializer.serialize(value),
          type: "custom",
        };
      default:
        return value;
    }
  },
};
