// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** An operator accepting an opt-out after the notice cutoff. */
export interface NoticeWaiverInput {
  /** Why the late opt-out is accepted, 1 to 500 characters. */
  reason: string;
}

/** Converts `NoticeWaiverInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const NoticeWaiverInputSerializer = {
  parse(json: any, path = "$"): NoticeWaiverInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["reason"]),
      reason: decodeString(json["reason"], path, "reason"),
    };
  },

  serialize(value: NoticeWaiverInput): any {
    return {
      ...extraProperties(value, ["reason"]),
      reason: value.reason,
    };
  },
};
