// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/**
 * The amount the metric sums, in major units of the price currency (12.34, not 1234), billed
 * as is: each event carries its own price.
 */
export interface UsagePricingModelDynamic {
  type: "DYNAMIC";
}

/** Converts `UsagePricingModelDynamic` values from (`parse`) and to (`serialize`) their JSON form. */
export const UsagePricingModelDynamicSerializer = {
  parse(json: any, path = "$"): UsagePricingModelDynamic {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "DYNAMIC")
          : "DYNAMIC",
    };
  },

  serialize(value: UsagePricingModelDynamic): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "DYNAMIC",
    };
  },
};
