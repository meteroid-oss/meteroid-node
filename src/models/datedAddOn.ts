// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodePath, decodeString } from "../decode.js";
import { type AddOnEnd, AddOnEndSerializer } from "./addOnEnd.js";
import { type AddOnId, AddOnIdSerializer } from "./addOnId.js";
import {
  type SubscriptionAddOnId,
  SubscriptionAddOnIdSerializer,
} from "./subscriptionAddOnId.js";
import { type TimelineItemId, TimelineItemIdSerializer } from "./timelineItemId.js";
/** An add-on for a window: three months of an assistant, a free trial of one converting to paid. */
export interface DatedAddOn {
  addOn: AddOnId;
  atEnd: AddOnEnd;
  /** Exclusive. */
  endDate: string;
  free: boolean;
  id: TimelineItemId;
  label: string | null;
  prorated: boolean;
  reason: string | null;
  startDate: string;
  subscriptionAddOn: SubscriptionAddOnId;
}

/** Converts `DatedAddOn` values from (`parse`) and to (`serialize`) their JSON form. */
export const DatedAddOnSerializer = {
  parse(json: any, path = "$"): DatedAddOn {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_on",
        "at_end",
        "end_date",
        "free",
        "id",
        "label",
        "prorated",
        "reason",
        "start_date",
        "subscription_add_on",
      ]),
      addOn: AddOnIdSerializer.parse(json["add_on"], decodePath(path, "add_on")),
      atEnd: AddOnEndSerializer.parse(json["at_end"], decodePath(path, "at_end")),
      endDate: decodeString(json["end_date"], path, "end_date"),
      free: decodeBoolean(json["free"], path, "free"),
      id: TimelineItemIdSerializer.parse(json["id"], decodePath(path, "id")),
      label:
        json["label"] != null
          ? decodeString(json["label"], path, "label")
          : json["label"],
      prorated: decodeBoolean(json["prorated"], path, "prorated"),
      reason:
        json["reason"] != null
          ? decodeString(json["reason"], path, "reason")
          : json["reason"],
      startDate: decodeString(json["start_date"], path, "start_date"),
      subscriptionAddOn: SubscriptionAddOnIdSerializer.parse(
        json["subscription_add_on"],
        decodePath(path, "subscription_add_on")
      ),
    };
  },

  serialize(value: DatedAddOn): any {
    return {
      ...extraProperties(value, [
        "addOn",
        "atEnd",
        "endDate",
        "free",
        "id",
        "label",
        "prorated",
        "reason",
        "startDate",
        "subscriptionAddOn",
      ]),
      add_on: AddOnIdSerializer.serialize(value.addOn),
      at_end: AddOnEndSerializer.serialize(value.atEnd),
      end_date: value.endDate,
      free: value.free,
      id: TimelineItemIdSerializer.serialize(value.id),
      label: value.label,
      prorated: value.prorated,
      reason: value.reason,
      start_date: value.startDate,
      subscription_add_on: SubscriptionAddOnIdSerializer.serialize(
        value.subscriptionAddOn
      ),
    };
  },
};
