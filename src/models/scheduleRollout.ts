// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject } from "../decode.js";

export interface ScheduleRollout {
  /** The `revision` of the draft read: refused when its settings changed since. */
  revision: number;
}

/** Converts `ScheduleRollout` values from (`parse`) and to (`serialize`) their JSON form. */
export const ScheduleRolloutSerializer = {
  parse(json: any, path = "$"): ScheduleRollout {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["revision"]),
      revision: decodeInteger(json["revision"], path, "revision"),
    };
  },

  serialize(value: ScheduleRollout): any {
    return {
      ...extraProperties(value, ["revision"]),
      revision: value.revision,
    };
  },
};
