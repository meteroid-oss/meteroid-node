// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The plan's minimum. */
export interface MinimumOfThePlan {
  /** `plan`: names this variant of `SubscriptionMinimumInput`. */
  type: "plan";
}

/** Converts `MinimumOfThePlan` values from (`parse`) and to (`serialize`) their JSON form. */
export const MinimumOfThePlanSerializer = {
  parse(json: any, path = "$"): MinimumOfThePlan {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "plan")
          : "plan",
    };
  },

  serialize(value: MinimumOfThePlan): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "plan",
    };
  },
};
