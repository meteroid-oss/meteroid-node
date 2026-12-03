// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/**
 * The amount the metric sums, in major units of the price currency (12.34, not 1234), billed
 * as is: each event carries its own price.
 */
export interface PlanUsagePricingModelDynamic {
  type: "DYNAMIC";
}

/** Converts `PlanUsagePricingModelDynamic` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanUsagePricingModelDynamicSerializer = {
  parse(json: any, path = "$"): PlanUsagePricingModelDynamic {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "DYNAMIC")
          : "DYNAMIC",
    };
  },

  serialize(value: PlanUsagePricingModelDynamic): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "DYNAMIC",
    };
  },
};
