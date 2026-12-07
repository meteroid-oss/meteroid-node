// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type SubscriptionPriceComponentId,
  SubscriptionPriceComponentIdSerializer,
} from "./subscriptionPriceComponentId.js";
import { type TimelineItemId, TimelineItemIdSerializer } from "./timelineItemId.js";
/** A percentage off one charge for a window. */
export interface DatedDiscount {
  charge: SubscriptionPriceComponentId;
  /** Exclusive. */
  endDate: string;
  id: TimelineItemId;
  label: string | null;
  name: string | null;
  /** Above 0, at most 100: `"20"` is 20%. */
  percent: string;
  prorated: boolean;
  reason: string | null;
  startDate: string;
}

/** Converts `DatedDiscount` values from (`parse`) and to (`serialize`) their JSON form. */
export const DatedDiscountSerializer = {
  parse(json: any, path = "$"): DatedDiscount {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "charge",
        "end_date",
        "id",
        "label",
        "name",
        "percent",
        "prorated",
        "reason",
        "start_date",
      ]),
      charge: SubscriptionPriceComponentIdSerializer.parse(
        json["charge"],
        decodePath(path, "charge")
      ),
      endDate: decodeString(json["end_date"], path, "end_date"),
      id: TimelineItemIdSerializer.parse(json["id"], decodePath(path, "id")),
      label:
        json["label"] != null
          ? decodeString(json["label"], path, "label")
          : json["label"],
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
      percent: decodeString(json["percent"], path, "percent"),
      prorated: decodeBoolean(json["prorated"], path, "prorated"),
      reason:
        json["reason"] != null
          ? decodeString(json["reason"], path, "reason")
          : json["reason"],
      startDate: decodeString(json["start_date"], path, "start_date"),
    };
  },

  serialize(value: DatedDiscount): any {
    return {
      ...extraProperties(value, [
        "charge",
        "endDate",
        "id",
        "label",
        "name",
        "percent",
        "prorated",
        "reason",
        "startDate",
      ]),
      charge: SubscriptionPriceComponentIdSerializer.serialize(value.charge),
      end_date: value.endDate,
      id: TimelineItemIdSerializer.serialize(value.id),
      label: value.label,
      name: value.name,
      percent: value.percent,
      prorated: value.prorated,
      reason: value.reason,
      start_date: value.startDate,
    };
  },
};
