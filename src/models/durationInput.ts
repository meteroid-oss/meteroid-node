// this file is @generated
import { decodeObject } from "../decode.js";
import { type DaysDuration, DaysDurationSerializer } from "./daysDuration.js";
import { type ForeverDuration, ForeverDurationSerializer } from "./foreverDuration.js";
import { type MonthsDuration, MonthsDurationSerializer } from "./monthsDuration.js";
import {
  type UntilBillingStartsDuration,
  UntilBillingStartsDurationSerializer,
} from "./untilBillingStartsDuration.js";

export interface DurationInputForever extends ForeverDuration {
  type: "forever";
}
export interface DurationInputDays extends DaysDuration {
  type: "days";
}
export interface DurationInputMonths extends MonthsDuration {
  type: "months";
}
export interface DurationInputUntilBillingStarts extends UntilBillingStartsDuration {
  type: "until_billing_starts";
}

/**
 * How long something lasts, as written: `forever`, `days`, `months` or `until_billing_starts`.
 * Each use takes some of them.
 */
export type DurationInput =
  | DurationInputForever
  | DurationInputDays
  | DurationInputMonths
  | DurationInputUntilBillingStarts;

/** Converts `DurationInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const DurationInputSerializer = {
  parse(json: any, path = "$"): DurationInput {
    decodeObject(json, path);
    switch (json["type"]) {
      case "forever":
        return {
          ...ForeverDurationSerializer.parse(json, path),
          type: "forever",
        };
      case "days":
        return {
          ...DaysDurationSerializer.parse(json, path),
          type: "days",
        };
      case "months":
        return {
          ...MonthsDurationSerializer.parse(json, path),
          type: "months",
        };
      case "until_billing_starts":
        return {
          ...UntilBillingStartsDurationSerializer.parse(json, path),
          type: "until_billing_starts",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: DurationInput): any {
    switch (value.type) {
      case "forever":
        return {
          ...ForeverDurationSerializer.serialize(value),
          type: "forever",
        };
      case "days":
        return {
          ...DaysDurationSerializer.serialize(value),
          type: "days",
        };
      case "months":
        return {
          ...MonthsDurationSerializer.serialize(value),
          type: "months",
        };
      case "until_billing_starts":
        return {
          ...UntilBillingStartsDurationSerializer.serialize(value),
          type: "until_billing_starts",
        };
      default:
        return value;
    }
  },
};
