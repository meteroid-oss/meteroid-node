// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath } from "../decode.js";
import { type RetentionReason, RetentionReasonSerializer } from "./retentionReason.js";
/** The tenant's reasons in the flow's order, the archived after; never paged (20 live at most). */
export interface RetentionReasonList {
  data: RetentionReason[];
}

/** Converts `RetentionReasonList` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionReasonListSerializer = {
  parse(json: any, path = "$"): RetentionReasonList {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["data"]),
      data: decodeList(json["data"], path, "data", (item: any, p: string, i: number) =>
        RetentionReasonSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: RetentionReasonList): any {
    return {
      ...extraProperties(value, ["data"]),
      data: value.data.map((item: any) => RetentionReasonSerializer.serialize(item)),
    };
  },
};
