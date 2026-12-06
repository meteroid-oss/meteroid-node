// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** A number of days. */
export interface DaysDuration {
  /** 1 to 3,660. */
  days: number;
  /** `days`: names this variant of `Duration`. */
  type: "days";
}

/** Converts `DaysDuration` values from (`parse`) and to (`serialize`) their JSON form. */
export const DaysDurationSerializer = {
  parse(json: any, path = "$"): DaysDuration {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["days", "type"]),
      days: decodeInteger(json["days"], path, "days"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "days")
          : "days",
    };
  },

  serialize(value: DaysDuration): any {
    return {
      ...extraProperties(value, ["days", "type"]),
      days: value.days,
      type: value.type ?? "days",
    };
  },
};
