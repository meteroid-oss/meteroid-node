// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeList, decodeObject, decodePath } from "../decode.js";
import { type LitellmRejection, LitellmRejectionSerializer } from "./litellmRejection.js";
/** What became of a batch of LiteLLM logging payloads. */
export interface LitellmIngestResult {
  /** The calls billed, each one event per token class with tokens. */
  calls: number;
  /**
   * The events accepted. A copy of an event already received counts: it is ignored when
   * stored.
   */
  events: number;
  /**
   * Payloads with nothing to bill: failed calls, calls LiteLLM answered from its cache, and
   * calls with no tokens, units or cost.
   */
  ignored: number;
  rejected: LitellmRejection[];
}

/** Converts `LitellmIngestResult` values from (`parse`) and to (`serialize`) their JSON form. */
export const LitellmIngestResultSerializer = {
  parse(json: any, path = "$"): LitellmIngestResult {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["calls", "events", "ignored", "rejected"]),
      calls: decodeInteger(json["calls"], path, "calls"),
      events: decodeInteger(json["events"], path, "events"),
      ignored: decodeInteger(json["ignored"], path, "ignored"),
      rejected: decodeList(
        json["rejected"],
        path,
        "rejected",
        (item: any, p: string, i: number) =>
          LitellmRejectionSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: LitellmIngestResult): any {
    return {
      ...extraProperties(value, ["calls", "events", "ignored", "rejected"]),
      calls: value.calls,
      events: value.events,
      ignored: value.ignored,
      rejected: value.rejected.map((item: any) =>
        LitellmRejectionSerializer.serialize(item)
      ),
    };
  },
};
