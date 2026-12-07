// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** An invoice the timeline projects. */
export interface TimelineInvoice {
  date: string;
  /** Minor units. */
  total: number;
}

/** Converts `TimelineInvoice` values from (`parse`) and to (`serialize`) their JSON form. */
export const TimelineInvoiceSerializer = {
  parse(json: any, path = "$"): TimelineInvoice {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["date", "total"]),
      date: decodeString(json["date"], path, "date"),
      total: decodeInteger(json["total"], path, "total"),
    };
  },

  serialize(value: TimelineInvoice): any {
    return {
      ...extraProperties(value, ["date", "total"]),
      date: value.date,
      total: value.total,
    };
  },
};
