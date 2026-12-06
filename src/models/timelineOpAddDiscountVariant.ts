// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodeString } from "../decode.js";
/** A percentage off one of the subscription's charges for a window. */
export interface TimelineOpAddDiscountVariant {
  charge: string;
  /** Exclusive. */
  endDate: string;
  label?: string | null | undefined;
  /** Above 0, at most 100: `"20"` is 20%. */
  percent: string;
  prorated?: boolean | undefined;
  reason?: string | null | undefined;
  startDate: string;
  type: "add_discount";
}

/** Converts `TimelineOpAddDiscountVariant` values from (`parse`) and to (`serialize`) their JSON form. */
export const TimelineOpAddDiscountVariantSerializer = {
  parse(json: any, path = "$"): TimelineOpAddDiscountVariant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "charge",
        "end_date",
        "label",
        "percent",
        "prorated",
        "reason",
        "start_date",
        "type",
      ]),
      charge: decodeString(json["charge"], path, "charge"),
      endDate: decodeString(json["end_date"], path, "end_date"),
      label:
        json["label"] != null
          ? decodeString(json["label"], path, "label")
          : json["label"],
      percent: decodeString(json["percent"], path, "percent"),
      prorated:
        json["prorated"] != null
          ? decodeBoolean(json["prorated"], path, "prorated")
          : undefined,
      reason:
        json["reason"] != null
          ? decodeString(json["reason"], path, "reason")
          : json["reason"],
      startDate: decodeString(json["start_date"], path, "start_date"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "add_discount")
          : "add_discount",
    };
  },

  serialize(value: TimelineOpAddDiscountVariant): any {
    return {
      ...extraProperties(value, [
        "charge",
        "endDate",
        "label",
        "percent",
        "prorated",
        "reason",
        "startDate",
        "type",
      ]),
      charge: value.charge,
      end_date: value.endDate,
      label: value.label,
      percent: value.percent,
      prorated: value.prorated,
      reason: value.reason,
      start_date: value.startDate,
      type: value.type ?? "add_discount",
    };
  },
};
