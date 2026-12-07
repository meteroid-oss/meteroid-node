// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** Cancelled at any time, the unused part of the period paid in advance given back. */
export interface CancellableAnytime {
  /** `anytime`: names this variant of `TermCancellation`. */
  type: "anytime";
}

/** Converts `CancellableAnytime` values from (`parse`) and to (`serialize`) their JSON form. */
export const CancellableAnytimeSerializer = {
  parse(json: any, path = "$"): CancellableAnytime {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "anytime")
          : "anytime",
    };
  },

  serialize(value: CancellableAnytime): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "anytime",
    };
  },
};
