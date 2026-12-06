// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** For as long as the subscription runs. */
export interface ForeverDuration {
  /** `forever`: names this variant of `Duration`. */
  type: "forever";
}

/** Converts `ForeverDuration` values from (`parse`) and to (`serialize`) their JSON form. */
export const ForeverDurationSerializer = {
  parse(json: any, path = "$"): ForeverDuration {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "forever")
          : "forever",
    };
  },

  serialize(value: ForeverDuration): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "forever",
    };
  },
};
