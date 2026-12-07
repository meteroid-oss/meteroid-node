// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type When, WhenSerializer } from "./when.js";
/** A move of a usage-levels charge to another of its levels. */
export interface ChangeLevel {
  /** The usage the level includes, one of the charge's levels. */
  included: string;
  /**
   * A higher level applies `immediate`, a lower one at `period_end`; checked when sent, and
   * as the direction says when left out.
   */
  when?: When | null | undefined;
}

/** Converts `ChangeLevel` values from (`parse`) and to (`serialize`) their JSON form. */
export const ChangeLevelSerializer = {
  parse(json: any, path = "$"): ChangeLevel {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["included", "when"]),
      included: decodeString(json["included"], path, "included"),
      when:
        json["when"] != null
          ? WhenSerializer.parse(json["when"], decodePath(path, "when"))
          : json["when"],
    };
  },

  serialize(value: ChangeLevel): any {
    return {
      ...extraProperties(value, ["included", "when"]),
      included: value.included,
      when: value.when != null ? WhenSerializer.serialize(value.when) : value.when,
    };
  },
};
