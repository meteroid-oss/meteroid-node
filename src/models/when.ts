// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type WhenType, WhenTypeSerializer } from "./whenType.js";
/**
 * When a change takes effect: a plan change, an amendment or a level move now or at the period's
 * end, a downgrade of plan or level at the period's end only; a cancellation also on a date. A
 * `when` the change cannot take is refused (`422 when_refused`).
 */
export interface When {
  /** The day it takes effect, with `type: date` only (required then). */
  date?: string | null | undefined;
  /** When it takes effect. */
  type: WhenType;
}

/** Converts `When` values from (`parse`) and to (`serialize`) their JSON form. */
export const WhenSerializer = {
  parse(json: any, path = "$"): When {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["date", "type"]),
      date:
        json["date"] != null ? decodeString(json["date"], path, "date") : json["date"],
      type: WhenTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: When): any {
    return {
      ...extraProperties(value, ["date", "type"]),
      date: value.date,
      type: WhenTypeSerializer.serialize(value.type),
    };
  },
};
