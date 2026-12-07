// this file is @generated
import { decodeObject } from "../decode.js";
import { type CustomTrial, CustomTrialSerializer } from "./customTrial.js";
import { type NoTrial, NoTrialSerializer } from "./noTrial.js";

export interface SubscriptionTrialInputNone extends NoTrial {
  type: "none";
}
export interface SubscriptionTrialInputCustom extends CustomTrial {
  type: "custom";
}

/**
 * The trial a new subscription starts with in place of the chosen offer's: none, or one of its
 * own terms. The offer's grants are given either way. A trial is free.
 */
export type SubscriptionTrialInput =
  | SubscriptionTrialInputNone
  | SubscriptionTrialInputCustom;

/** Converts `SubscriptionTrialInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionTrialInputSerializer = {
  parse(json: any, path = "$"): SubscriptionTrialInput {
    decodeObject(json, path);
    switch (json["type"]) {
      case "none":
        return {
          ...NoTrialSerializer.parse(json, path),
          type: "none",
        };
      case "custom":
        return {
          ...CustomTrialSerializer.parse(json, path),
          type: "custom",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: SubscriptionTrialInput): any {
    switch (value.type) {
      case "none":
        return {
          ...NoTrialSerializer.serialize(value),
          type: "none",
        };
      case "custom":
        return {
          ...CustomTrialSerializer.serialize(value),
          type: "custom",
        };
      default:
        return value;
    }
  },
};
