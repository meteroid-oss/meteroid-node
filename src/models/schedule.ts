// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath } from "../decode.js";
import { type ScheduledChange, ScheduledChangeSerializer } from "./scheduledChange.js";
/** The changes of a subscription waiting for their date. */
export interface Schedule {
  /** Soonest first. */
  changes: ScheduledChange[];
}

/** Converts `Schedule` values from (`parse`) and to (`serialize`) their JSON form. */
export const ScheduleSerializer = {
  parse(json: any, path = "$"): Schedule {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["changes"]),
      changes: decodeList(
        json["changes"],
        path,
        "changes",
        (item: any, p: string, i: number) =>
          ScheduledChangeSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: Schedule): any {
    return {
      ...extraProperties(value, ["changes"]),
      changes: value.changes.map((item: any) =>
        ScheduledChangeSerializer.serialize(item)
      ),
    };
  },
};
