// this file is @generated
import { decodeString } from "../decode.js";

export const CalendarUnit = {
  Hour: "HOUR",
  Day: "DAY",
  Week: "WEEK",
  Month: "MONTH",
  Year: "YEAR",
} as const;
export type CalendarUnit = (typeof CalendarUnit)[keyof typeof CalendarUnit];

/** Converts `CalendarUnit` values from (`parse`) and to (`serialize`) their JSON form. */
export const CalendarUnitSerializer = {
  parse(json: any, path = "$"): CalendarUnit {
    return decodeString(json, path) as CalendarUnit;
  },

  serialize(value: CalendarUnit | (string & {})): any {
    return value;
  },
};
