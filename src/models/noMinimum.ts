// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** No minimum, the plan's left out. */
export interface NoMinimum {
  /** `none`: names this variant of `SubscriptionMinimumInput`. */
  type: "none";
}

/** Converts `NoMinimum` values from (`parse`) and to (`serialize`) their JSON form. */
export const NoMinimumSerializer = {
  parse(json: any, path = "$"): NoMinimum {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "none")
          : "none",
    };
  },

  serialize(value: NoMinimum): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "none",
    };
  },
};
