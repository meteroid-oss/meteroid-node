// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type TerminationFee, TerminationFeeSerializer } from "./terminationFee.js";
/**
 * Cancelled before the term's end with an early-termination fee, the period paid in advance
 * kept.
 */
export interface CancellableWithFee {
  fee: TerminationFee;
  /** `with_fee`: names this variant of `TermCancellation`. */
  type: "with_fee";
}

/** Converts `CancellableWithFee` values from (`parse`) and to (`serialize`) their JSON form. */
export const CancellableWithFeeSerializer = {
  parse(json: any, path = "$"): CancellableWithFee {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["fee", "type"]),
      fee: TerminationFeeSerializer.parse(json["fee"], decodePath(path, "fee")),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "with_fee")
          : "with_fee",
    };
  },

  serialize(value: CancellableWithFee): any {
    return {
      ...extraProperties(value, ["fee", "type"]),
      fee: TerminationFeeSerializer.serialize(value.fee),
      type: value.type ?? "with_fee",
    };
  },
};
