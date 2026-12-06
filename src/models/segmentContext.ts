// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The context of a Segment event: what Meteroid reads of it. */
export interface SegmentContext {
  /** The group (account) the event is for: the customer's alias by default. */
  groupId?: string | null | undefined;
}

/** Converts `SegmentContext` values from (`parse`) and to (`serialize`) their JSON form. */
export const SegmentContextSerializer = {
  parse(json: any, path = "$"): SegmentContext {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["groupId"]),
      groupId:
        json["groupId"] != null
          ? decodeString(json["groupId"], path, "groupId")
          : json["groupId"],
    };
  },

  serialize(value: SegmentContext): any {
    return {
      ...extraProperties(value, ["groupId"]),
      groupId: value.groupId,
    };
  },
};
