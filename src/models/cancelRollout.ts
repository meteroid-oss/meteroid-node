// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";

export interface CancelRollout {
  /** Why, kept in its activity. */
  reason?: string | null | undefined;
}

/** Converts `CancelRollout` values from (`parse`) and to (`serialize`) their JSON form. */
export const CancelRolloutSerializer = {
  parse(json: any, path = "$"): CancelRollout {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["reason"]),
      reason:
        json["reason"] != null
          ? decodeString(json["reason"], path, "reason")
          : json["reason"],
    };
  },

  serialize(value: CancelRollout): any {
    return {
      ...extraProperties(value, ["reason"]),
      reason: value.reason,
    };
  },
};
