// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/**
 * A number of months. A discount lasting them takes a percentage off the days within them of
 * each billing period, a fixed amount once per billing period starting within them.
 */
export interface MonthsDuration {
  months: number;
  /** `months`: names this variant of `Duration`. */
  type: "months";
}

/** Converts `MonthsDuration` values from (`parse`) and to (`serialize`) their JSON form. */
export const MonthsDurationSerializer = {
  parse(json: any, path = "$"): MonthsDuration {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["months", "type"]),
      months: decodeInteger(json["months"], path, "months"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "months")
          : "months",
    };
  },

  serialize(value: MonthsDuration): any {
    return {
      ...extraProperties(value, ["months", "type"]),
      months: value.months,
      type: value.type ?? "months",
    };
  },
};
