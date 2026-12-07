// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeDateTime, decodeObject, decodeString } from "../decode.js";

export interface ReportedMilestone {
  code: string;
  /** False when the customer had already reached it: the first stamp is kept. */
  created: boolean;
  reachedAt: Date;
}

/** Converts `ReportedMilestone` values from (`parse`) and to (`serialize`) their JSON form. */
export const ReportedMilestoneSerializer = {
  parse(json: any, path = "$"): ReportedMilestone {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "created", "reached_at"]),
      code: decodeString(json["code"], path, "code"),
      created: decodeBoolean(json["created"], path, "created"),
      reachedAt: decodeDateTime(json["reached_at"], path, "reached_at"),
    };
  },

  serialize(value: ReportedMilestone): any {
    return {
      ...extraProperties(value, ["code", "created", "reachedAt"]),
      code: value.code,
      created: value.created,
      reached_at: value.reachedAt,
    };
  },
};
