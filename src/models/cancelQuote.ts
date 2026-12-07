// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";

export interface CancelQuote {
  reason?: string | null | undefined;
}

/** Converts `CancelQuote` values from (`parse`) and to (`serialize`) their JSON form. */
export const CancelQuoteSerializer = {
  parse(json: any, path = "$"): CancelQuote {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["reason"]),
      reason:
        json["reason"] != null
          ? decodeString(json["reason"], path, "reason")
          : json["reason"],
    };
  },

  serialize(value: CancelQuote): any {
    return {
      ...extraProperties(value, ["reason"]),
      reason: value.reason,
    };
  },
};
