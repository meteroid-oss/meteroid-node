// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** A trial's new end, later than its current one: a day, or days added to its end. One of the two. */
export interface ExtendTrial {
  /** Days added to the current end, at least one. */
  days?: number | null | undefined;
  /** The new end, exclusive. */
  endDate?: string | null | undefined;
}

/** Converts `ExtendTrial` values from (`parse`) and to (`serialize`) their JSON form. */
export const ExtendTrialSerializer = {
  parse(json: any, path = "$"): ExtendTrial {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["days", "end_date"]),
      days:
        json["days"] != null ? decodeInteger(json["days"], path, "days") : json["days"],
      endDate:
        json["end_date"] != null
          ? decodeString(json["end_date"], path, "end_date")
          : json["end_date"],
    };
  },

  serialize(value: ExtendTrial): any {
    return {
      ...extraProperties(value, ["days", "endDate"]),
      days: value.days,
      end_date: value.endDate,
    };
  },
};
