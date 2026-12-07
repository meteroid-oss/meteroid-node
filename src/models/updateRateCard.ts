// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type Unmatched, UnmatchedSerializer } from "./unmatched.js";
/** A merge patch of what a card may change: its name and what unmatched usage does. */
export interface UpdateRateCard {
  name?: string | null | undefined;
  /** What usage no key matches does from then on. */
  onUnmatched?: Unmatched | null | undefined;
}

/** Converts `UpdateRateCard` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateRateCardSerializer = {
  parse(json: any, path = "$"): UpdateRateCard {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["name", "on_unmatched"]),
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
      onUnmatched:
        json["on_unmatched"] != null
          ? UnmatchedSerializer.parse(
              json["on_unmatched"],
              decodePath(path, "on_unmatched")
            )
          : json["on_unmatched"],
    };
  },

  serialize(value: UpdateRateCard): any {
    return {
      ...extraProperties(value, ["name", "onUnmatched"]),
      name: value.name,
      on_unmatched:
        value.onUnmatched != null
          ? UnmatchedSerializer.serialize(value.onUnmatched)
          : value.onUnmatched,
    };
  },
};
