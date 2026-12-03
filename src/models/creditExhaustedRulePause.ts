// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** Access checks refuse usage once the credit the subscription can spend is used up. */
export interface CreditExhaustedRulePause {
  type: "pause";
}

/** Converts `CreditExhaustedRulePause` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditExhaustedRulePauseSerializer = {
  parse(json: any, path = "$"): CreditExhaustedRulePause {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "pause")
          : "pause",
    };
  },

  serialize(value: CreditExhaustedRulePause): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "pause",
    };
  },
};
