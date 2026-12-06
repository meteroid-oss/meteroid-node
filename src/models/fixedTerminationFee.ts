// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** A fixed early-termination fee. */
export interface FixedTerminationFee {
  /** In minor units of the subscription's currency, 0 or more. */
  amount: number;
  /** `fixed`: names this variant of `TerminationFee`. */
  type: "fixed";
}

/** Converts `FixedTerminationFee` values from (`parse`) and to (`serialize`) their JSON form. */
export const FixedTerminationFeeSerializer = {
  parse(json: any, path = "$"): FixedTerminationFee {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount", "type"]),
      amount: decodeInteger(json["amount"], path, "amount"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "fixed")
          : "fixed",
    };
  },

  serialize(value: FixedTerminationFee): any {
    return {
      ...extraProperties(value, ["amount", "type"]),
      amount: value.amount,
      type: value.type ?? "fixed",
    };
  },
};
