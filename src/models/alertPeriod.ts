// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject } from "../decode.js";
/** The period an alert was measured over; `end` absent for one that never ends. */
export interface AlertPeriod {
  end?: Date | undefined;
  start: Date;
}

/** Converts `AlertPeriod` values from (`parse`) and to (`serialize`) their JSON form. */
export const AlertPeriodSerializer = {
  parse(json: any, path = "$"): AlertPeriod {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["end", "start"]),
      end: json["end"] != null ? decodeDateTime(json["end"], path, "end") : undefined,
      start: decodeDateTime(json["start"], path, "start"),
    };
  },

  serialize(value: AlertPeriod): any {
    return {
      ...extraProperties(value, ["end", "start"]),
      end: value.end,
      start: value.start,
    };
  },
};
