// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath } from "../decode.js";
import { type ScheduledChange, ScheduledChangeSerializer } from "./scheduledChange.js";
/** The changes of a subscription waiting for their date, soonest first: not paged. */
export interface ScheduledChangeList {
  data: ScheduledChange[];
}

/** Converts `ScheduledChangeList` values from (`parse`) and to (`serialize`) their JSON form. */
export const ScheduledChangeListSerializer = {
  parse(json: any, path = "$"): ScheduledChangeList {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["data"]),
      data: decodeList(json["data"], path, "data", (item: any, p: string, i: number) =>
        ScheduledChangeSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: ScheduledChangeList): any {
    return {
      ...extraProperties(value, ["data"]),
      data: value.data.map((item: any) => ScheduledChangeSerializer.serialize(item)),
    };
  },
};
