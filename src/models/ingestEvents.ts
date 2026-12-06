// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeList, decodeObject, decodePath } from "../decode.js";
import { type IngestEvent, IngestEventSerializer } from "./ingestEvent.js";
/** Events to ingest, 1 to 500 (the body 1 MB at most). */
export interface IngestEvents {
  /** Accept timestamps up to 13 months in the past, not 24 hours. `false` by default. */
  allowBackfilling?: boolean | undefined;
  /**
   * Ingest the accepted events of a batch some events are rejected from, and answer which
   * were. `false` by default: one rejected event refuses the whole batch (`422`).
   */
  allowPartialFailures?: boolean | undefined;
  /** The events, 1 to 500. */
  events: IngestEvent[];
}

/** Converts `IngestEvents` values from (`parse`) and to (`serialize`) their JSON form. */
export const IngestEventsSerializer = {
  parse(json: any, path = "$"): IngestEvents {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["allow_backfilling", "allow_partial_failures", "events"]),
      allowBackfilling:
        json["allow_backfilling"] != null
          ? decodeBoolean(json["allow_backfilling"], path, "allow_backfilling")
          : undefined,
      allowPartialFailures:
        json["allow_partial_failures"] != null
          ? decodeBoolean(json["allow_partial_failures"], path, "allow_partial_failures")
          : undefined,
      events: decodeList(
        json["events"],
        path,
        "events",
        (item: any, p: string, i: number) =>
          IngestEventSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: IngestEvents): any {
    return {
      ...extraProperties(value, ["allowBackfilling", "allowPartialFailures", "events"]),
      allow_backfilling: value.allowBackfilling,
      allow_partial_failures: value.allowPartialFailures,
      events: value.events.map((item: any) => IngestEventSerializer.serialize(item)),
    };
  },
};
