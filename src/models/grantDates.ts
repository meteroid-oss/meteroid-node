// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A grant's dates on the subscription. */
export interface GrantDates {
  /** Exclusive; null when it lasts as long as the subscription or counts invoices. */
  endDate: string | null;
  /** Its first day. */
  startDate: string;
}

/** Converts `GrantDates` values from (`parse`) and to (`serialize`) their JSON form. */
export const GrantDatesSerializer = {
  parse(json: any, path = "$"): GrantDates {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["end_date", "start_date"]),
      endDate:
        json["end_date"] != null
          ? decodeString(json["end_date"], path, "end_date")
          : json["end_date"],
      startDate: decodeString(json["start_date"], path, "start_date"),
    };
  },

  serialize(value: GrantDates): any {
    return {
      ...extraProperties(value, ["endDate", "startDate"]),
      end_date: value.endDate,
      start_date: value.startDate,
    };
  },
};
