// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath } from "../decode.js";
import { type CalendarUnit, CalendarUnitSerializer } from "./calendarUnit.js";
/** The length of a calendar, fixed or sliding window. */
export interface PolicyPeriod {
  interval: number;
  unit: CalendarUnit;
}

/** Converts `PolicyPeriod` values from (`parse`) and to (`serialize`) their JSON form. */
export const PolicyPeriodSerializer = {
  parse(json: any, path = "$"): PolicyPeriod {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["interval", "unit"]),
      interval: decodeInteger(json["interval"], path, "interval"),
      unit: CalendarUnitSerializer.parse(json["unit"], decodePath(path, "unit")),
    };
  },

  serialize(value: PolicyPeriod): any {
    return {
      ...extraProperties(value, ["interval", "unit"]),
      interval: value.interval,
      unit: CalendarUnitSerializer.serialize(value.unit),
    };
  },
};
