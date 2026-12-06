// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type NoticeWaiverInput,
  NoticeWaiverInputSerializer,
} from "./noticeWaiverInput.js";
import { type TermInput, TermInputSerializer } from "./termInput.js";
/**
 * The contract term set, its cancellation policy too. Turning renewal off after the
 * opt-out deadline needs `waive_notice`, recorded with its reason on the subscription's
 * activity.
 */
export interface TimelineOpSetTermVariant {
  term: TermInput;
  type: "set_term";
  waiveNotice?: NoticeWaiverInput | null | undefined;
}

/** Converts `TimelineOpSetTermVariant` values from (`parse`) and to (`serialize`) their JSON form. */
export const TimelineOpSetTermVariantSerializer = {
  parse(json: any, path = "$"): TimelineOpSetTermVariant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["term", "type", "waive_notice"]),
      term: TermInputSerializer.parse(json["term"], decodePath(path, "term")),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "set_term")
          : "set_term",
      waiveNotice:
        json["waive_notice"] != null
          ? NoticeWaiverInputSerializer.parse(
              json["waive_notice"],
              decodePath(path, "waive_notice")
            )
          : json["waive_notice"],
    };
  },

  serialize(value: TimelineOpSetTermVariant): any {
    return {
      ...extraProperties(value, ["term", "type", "waiveNotice"]),
      term: TermInputSerializer.serialize(value.term),
      type: value.type ?? "set_term",
      waive_notice:
        value.waiveNotice != null
          ? NoticeWaiverInputSerializer.serialize(value.waiveNotice)
          : value.waiveNotice,
    };
  },
};
