// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AddOnEndInput, AddOnEndInputSerializer } from "./addOnEndInput.js";
/** An add-on for a window, or one of the subscription's given an end. */
export interface TimelineOpAddAddOnVariant {
  /** By its id or its code. */
  addOn: string;
  /** `remove` when left out. */
  atEnd?: AddOnEndInput | undefined;
  /** Exclusive. */
  endDate: string;
  free?: boolean | undefined;
  label?: string | null | undefined;
  prorated?: boolean | undefined;
  quantity?: number | undefined;
  reason?: string | null | undefined;
  startDate: string;
  /** One of the subscription's add-ons to end at `end_date`, instead of a new one. */
  subscriptionAddOn?: string | null | undefined;
  type: "add_add_on";
}

/** Converts `TimelineOpAddAddOnVariant` values from (`parse`) and to (`serialize`) their JSON form. */
export const TimelineOpAddAddOnVariantSerializer = {
  parse(json: any, path = "$"): TimelineOpAddAddOnVariant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_on",
        "at_end",
        "end_date",
        "free",
        "label",
        "prorated",
        "quantity",
        "reason",
        "start_date",
        "subscription_add_on",
        "type",
      ]),
      addOn: decodeString(json["add_on"], path, "add_on"),
      atEnd:
        json["at_end"] != null
          ? AddOnEndInputSerializer.parse(json["at_end"], decodePath(path, "at_end"))
          : undefined,
      endDate: decodeString(json["end_date"], path, "end_date"),
      free: json["free"] != null ? decodeBoolean(json["free"], path, "free") : undefined,
      label:
        json["label"] != null
          ? decodeString(json["label"], path, "label")
          : json["label"],
      prorated:
        json["prorated"] != null
          ? decodeBoolean(json["prorated"], path, "prorated")
          : undefined,
      quantity:
        json["quantity"] != null
          ? decodeInteger(json["quantity"], path, "quantity")
          : undefined,
      reason:
        json["reason"] != null
          ? decodeString(json["reason"], path, "reason")
          : json["reason"],
      startDate: decodeString(json["start_date"], path, "start_date"),
      subscriptionAddOn:
        json["subscription_add_on"] != null
          ? decodeString(json["subscription_add_on"], path, "subscription_add_on")
          : json["subscription_add_on"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "add_add_on")
          : "add_add_on",
    };
  },

  serialize(value: TimelineOpAddAddOnVariant): any {
    return {
      ...extraProperties(value, [
        "addOn",
        "atEnd",
        "endDate",
        "free",
        "label",
        "prorated",
        "quantity",
        "reason",
        "startDate",
        "subscriptionAddOn",
        "type",
      ]),
      add_on: value.addOn,
      at_end:
        value.atEnd != null ? AddOnEndInputSerializer.serialize(value.atEnd) : undefined,
      end_date: value.endDate,
      free: value.free,
      label: value.label,
      prorated: value.prorated,
      quantity: value.quantity,
      reason: value.reason,
      start_date: value.startDate,
      subscription_add_on: value.subscriptionAddOn,
      type: value.type ?? "add_add_on",
    };
  },
};
