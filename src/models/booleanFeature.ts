// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** On or off. */
export interface BooleanFeature {
  /** `boolean`: names this variant of `FeatureType`. */
  type: "boolean";
}

/** Converts `BooleanFeature` values from (`parse`) and to (`serialize`) their JSON form. */
export const BooleanFeatureSerializer = {
  parse(json: any, path = "$"): BooleanFeature {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "boolean")
          : "boolean",
    };
  },

  serialize(value: BooleanFeature): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "boolean",
    };
  },
};
