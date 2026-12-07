// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A dated add-on or discount withdrawn before it starts, by its id (`tli_…`). */
export interface TimelineOpRemoveVariant {
  id: string;
  type: "remove";
}

/** Converts `TimelineOpRemoveVariant` values from (`parse`) and to (`serialize`) their JSON form. */
export const TimelineOpRemoveVariantSerializer = {
  parse(json: any, path = "$"): TimelineOpRemoveVariant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id", "type"]),
      id: decodeString(json["id"], path, "id"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "remove")
          : "remove",
    };
  },

  serialize(value: TimelineOpRemoveVariant): any {
    return {
      ...extraProperties(value, ["id", "type"]),
      id: value.id,
      type: value.type ?? "remove",
    };
  },
};
