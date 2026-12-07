// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** Cancelled only at the end of a term (a lock-in): an earlier cancellation is refused. */
export interface CancellableAtTermEnd {
  /** `at_term_end`: names this variant of `TermCancellation`. */
  type: "at_term_end";
}

/** Converts `CancellableAtTermEnd` values from (`parse`) and to (`serialize`) their JSON form. */
export const CancellableAtTermEndSerializer = {
  parse(json: any, path = "$"): CancellableAtTermEnd {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "at_term_end")
          : "at_term_end",
    };
  },

  serialize(value: CancellableAtTermEnd): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "at_term_end",
    };
  },
};
