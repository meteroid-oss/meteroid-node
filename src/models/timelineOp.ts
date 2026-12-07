// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type TimelineOpAddAddOnVariant,
  TimelineOpAddAddOnVariantSerializer,
} from "./timelineOpAddAddOnVariant.js";
import {
  type TimelineOpAddDiscountVariant,
  TimelineOpAddDiscountVariantSerializer,
} from "./timelineOpAddDiscountVariant.js";
import {
  type TimelineOpRemoveVariant,
  TimelineOpRemoveVariantSerializer,
} from "./timelineOpRemoveVariant.js";
import {
  type TimelineOpSetPhasesVariant,
  TimelineOpSetPhasesVariantSerializer,
} from "./timelineOpSetPhasesVariant.js";
import {
  type TimelineOpSetTermVariant,
  TimelineOpSetTermVariantSerializer,
} from "./timelineOpSetTermVariant.js";

export interface TimelineOpSetPhases extends TimelineOpSetPhasesVariant {
  type: "set_phases";
}
export interface TimelineOpAddAddOn extends TimelineOpAddAddOnVariant {
  type: "add_add_on";
}
export interface TimelineOpAddDiscount extends TimelineOpAddDiscountVariant {
  type: "add_discount";
}
export interface TimelineOpRemove extends TimelineOpRemoveVariant {
  type: "remove";
}
export interface TimelineOpSetTerm extends TimelineOpSetTermVariant {
  type: "set_term";
}

/** One edit of a batch, applied in order; the first refused refuses the batch. */
export type TimelineOp =
  | TimelineOpSetPhases
  | TimelineOpAddAddOn
  | TimelineOpAddDiscount
  | TimelineOpRemove
  | TimelineOpSetTerm;

/** Converts `TimelineOp` values from (`parse`) and to (`serialize`) their JSON form. */
export const TimelineOpSerializer = {
  parse(json: any, path = "$"): TimelineOp {
    decodeObject(json, path);
    switch (json["type"]) {
      case "set_phases":
        return {
          ...TimelineOpSetPhasesVariantSerializer.parse(json, path),
          type: "set_phases",
        };
      case "add_add_on":
        return {
          ...TimelineOpAddAddOnVariantSerializer.parse(json, path),
          type: "add_add_on",
        };
      case "add_discount":
        return {
          ...TimelineOpAddDiscountVariantSerializer.parse(json, path),
          type: "add_discount",
        };
      case "remove":
        return {
          ...TimelineOpRemoveVariantSerializer.parse(json, path),
          type: "remove",
        };
      case "set_term":
        return {
          ...TimelineOpSetTermVariantSerializer.parse(json, path),
          type: "set_term",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: TimelineOp): any {
    switch (value.type) {
      case "set_phases":
        return {
          ...TimelineOpSetPhasesVariantSerializer.serialize(value),
          type: "set_phases",
        };
      case "add_add_on":
        return {
          ...TimelineOpAddAddOnVariantSerializer.serialize(value),
          type: "add_add_on",
        };
      case "add_discount":
        return {
          ...TimelineOpAddDiscountVariantSerializer.serialize(value),
          type: "add_discount",
        };
      case "remove":
        return {
          ...TimelineOpRemoveVariantSerializer.serialize(value),
          type: "remove",
        };
      case "set_term":
        return {
          ...TimelineOpSetTermVariantSerializer.serialize(value),
          type: "set_term",
        };
      default:
        return value;
    }
  },
};
