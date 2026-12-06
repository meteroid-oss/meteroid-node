// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** An early-termination fee of a share of the fixed fees left to the term's end. */
export interface RemainingTermFee {
  /** 0 to 100. */
  percent: string;
  /** `percent_of_remaining`: names this variant of `TerminationFee`. */
  type: "percent_of_remaining";
}

/** Converts `RemainingTermFee` values from (`parse`) and to (`serialize`) their JSON form. */
export const RemainingTermFeeSerializer = {
  parse(json: any, path = "$"): RemainingTermFee {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["percent", "type"]),
      percent: decodeString(json["percent"], path, "percent"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "percent_of_remaining")
          : "percent_of_remaining",
    };
  },

  serialize(value: RemainingTermFee): any {
    return {
      ...extraProperties(value, ["percent", "type"]),
      percent: value.percent,
      type: value.type ?? "percent_of_remaining",
    };
  },
};
