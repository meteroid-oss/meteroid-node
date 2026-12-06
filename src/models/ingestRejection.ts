// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** An event a batch was ingested without. */
export interface IngestRejection {
  /** The `event_id` it was sent with. */
  eventId: string;
  /** Its position in `events`. */
  index: number;
  /** Why it is rejected. */
  message: string;
  /**
   * A JSON pointer to what is refused: the event (`/events/3`) or one of its fields
   * (`/events/3/customer`).
   */
  path: string;
}

/** Converts `IngestRejection` values from (`parse`) and to (`serialize`) their JSON form. */
export const IngestRejectionSerializer = {
  parse(json: any, path = "$"): IngestRejection {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["event_id", "index", "message", "path"]),
      eventId: decodeString(json["event_id"], path, "event_id"),
      index: decodeInteger(json["index"], path, "index"),
      message: decodeString(json["message"], path, "message"),
      path: decodeString(json["path"], path, "path"),
    };
  },

  serialize(value: IngestRejection): any {
    return {
      ...extraProperties(value, ["eventId", "index", "message", "path"]),
      event_id: value.eventId,
      index: value.index,
      message: value.message,
      path: value.path,
    };
  },
};
