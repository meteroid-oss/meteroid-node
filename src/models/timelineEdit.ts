// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeList, decodeObject, decodePath } from "../decode.js";
import { type TimelineOp, TimelineOpSerializer } from "./timelineOp.js";

export interface TimelineEdit {
  /** How far the projection of a preview reads, 1 to 60 months; 12 by default. */
  months?: number | null | undefined;
  ops: TimelineOp[];
}

/** Converts `TimelineEdit` values from (`parse`) and to (`serialize`) their JSON form. */
export const TimelineEditSerializer = {
  parse(json: any, path = "$"): TimelineEdit {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["months", "ops"]),
      months:
        json["months"] != null
          ? decodeInteger(json["months"], path, "months")
          : json["months"],
      ops: decodeList(json["ops"], path, "ops", (item: any, p: string, i: number) =>
        TimelineOpSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: TimelineEdit): any {
    return {
      ...extraProperties(value, ["months", "ops"]),
      months: value.months,
      ops: value.ops.map((item: any) => TimelineOpSerializer.serialize(item)),
    };
  },
};
