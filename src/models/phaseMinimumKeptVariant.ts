// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The one before stays. */
export interface PhaseMinimumKeptVariant {
  type: "kept";
}

/** Converts `PhaseMinimumKeptVariant` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhaseMinimumKeptVariantSerializer = {
  parse(json: any, path = "$"): PhaseMinimumKeptVariant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "kept")
          : "kept",
    };
  },

  serialize(value: PhaseMinimumKeptVariant): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "kept",
    };
  },
};
