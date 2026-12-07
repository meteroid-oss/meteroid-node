// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeList, decodeObject, decodePath } from "../decode.js";
import { type IngestRejection, IngestRejectionSerializer } from "./ingestRejection.js";
/** What became of a batch: every event not in `rejected` is accepted. */
export interface IngestEventsResult {
  /**
   * How many events were accepted. A copy of an event already received counts: it is
   * ignored when stored.
   */
  accepted: number;
  /** The events rejected, in the batch's order; empty when none is. */
  rejected: IngestRejection[];
}

/** Converts `IngestEventsResult` values from (`parse`) and to (`serialize`) their JSON form. */
export const IngestEventsResultSerializer = {
  parse(json: any, path = "$"): IngestEventsResult {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["accepted", "rejected"]),
      accepted: decodeInteger(json["accepted"], path, "accepted"),
      rejected: decodeList(
        json["rejected"],
        path,
        "rejected",
        (item: any, p: string, i: number) =>
          IngestRejectionSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: IngestEventsResult): any {
    return {
      ...extraProperties(value, ["accepted", "rejected"]),
      accepted: value.accepted,
      rejected: value.rejected.map((item: any) =>
        IngestRejectionSerializer.serialize(item)
      ),
    };
  },
};
