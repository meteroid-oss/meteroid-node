// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** No minimum from the phase's start. */
export interface PhaseMinimumEndedVariant {
  type: "ended";
}

/** Converts `PhaseMinimumEndedVariant` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhaseMinimumEndedVariantSerializer = {
  parse(json: any, path = "$"): PhaseMinimumEndedVariant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "ended")
          : "ended",
    };
  },

  serialize(value: PhaseMinimumEndedVariant): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "ended",
    };
  },
};
