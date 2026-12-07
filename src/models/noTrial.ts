// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** No trial, whatever the chosen offer gives. */
export interface NoTrial {
  /** `none`: names this variant of `SubscriptionTrialInput`. */
  type: "none";
}

/** Converts `NoTrial` values from (`parse`) and to (`serialize`) their JSON form. */
export const NoTrialSerializer = {
  parse(json: any, path = "$"): NoTrial {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "none")
          : "none",
    };
  },

  serialize(value: NoTrial): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "none",
    };
  },
};
