// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type TimelineChangeEffect,
  TimelineChangeEffectSerializer,
} from "./timelineChangeEffect.js";
import {
  type TimelineOwnerType,
  TimelineOwnerTypeSerializer,
} from "./timelineOwnerType.js";
/** An entry of the timeline a change rewrites, and what the change does to it. */
export interface TimelineEntry {
  date: string;
  /** The inactive terms, or why it was dropped. */
  details?: string[] | undefined;
  effect: TimelineChangeEffect;
  label: string;
  ownerId?: string | undefined;
  ownerType: TimelineOwnerType;
}

/** Converts `TimelineEntry` values from (`parse`) and to (`serialize`) their JSON form. */
export const TimelineEntrySerializer = {
  parse(json: any, path = "$"): TimelineEntry {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "date",
        "details",
        "effect",
        "label",
        "owner_id",
        "owner_type",
      ]),
      date: decodeString(json["date"], path, "date"),
      details:
        json["details"] != null
          ? decodeList(
              json["details"],
              path,
              "details",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      effect: TimelineChangeEffectSerializer.parse(
        json["effect"],
        decodePath(path, "effect")
      ),
      label: decodeString(json["label"], path, "label"),
      ownerId:
        json["owner_id"] != null
          ? decodeString(json["owner_id"], path, "owner_id")
          : undefined,
      ownerType: TimelineOwnerTypeSerializer.parse(
        json["owner_type"],
        decodePath(path, "owner_type")
      ),
    };
  },

  serialize(value: TimelineEntry): any {
    return {
      ...extraProperties(value, [
        "date",
        "details",
        "effect",
        "label",
        "ownerId",
        "ownerType",
      ]),
      date: value.date,
      details: value.details,
      effect: TimelineChangeEffectSerializer.serialize(value.effect),
      label: value.label,
      owner_id: value.ownerId,
      owner_type: TimelineOwnerTypeSerializer.serialize(value.ownerType),
    };
  },
};
