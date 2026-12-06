// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type TrialAwaitsDecision,
  TrialAwaitsDecisionSerializer,
} from "./trialAwaitsDecision.js";
import { type TrialCancels, TrialCancelsSerializer } from "./trialCancels.js";
import { type TrialConverts, TrialConvertsSerializer } from "./trialConverts.js";
import {
  type TrialSwitchesInput,
  TrialSwitchesInputSerializer,
} from "./trialSwitchesInput.js";

export interface TrialAtEndInputConvert extends TrialConverts {
  type: "convert";
}
export interface TrialAtEndInputDecide extends TrialAwaitsDecision {
  type: "decide";
}
export interface TrialAtEndInputCancel extends TrialCancels {
  type: "cancel";
}
export interface TrialAtEndInputSwitch extends TrialSwitchesInput {
  type: "switch";
}

/** What a trial's end does, as written: `switch` names its plan. */
export type TrialAtEndInput =
  | TrialAtEndInputConvert
  | TrialAtEndInputDecide
  | TrialAtEndInputCancel
  | TrialAtEndInputSwitch;

/** Converts `TrialAtEndInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialAtEndInputSerializer = {
  parse(json: any, path = "$"): TrialAtEndInput {
    decodeObject(json, path);
    switch (json["type"]) {
      case "convert":
        return {
          ...TrialConvertsSerializer.parse(json, path),
          type: "convert",
        };
      case "decide":
        return {
          ...TrialAwaitsDecisionSerializer.parse(json, path),
          type: "decide",
        };
      case "cancel":
        return {
          ...TrialCancelsSerializer.parse(json, path),
          type: "cancel",
        };
      case "switch":
        return {
          ...TrialSwitchesInputSerializer.parse(json, path),
          type: "switch",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: TrialAtEndInput): any {
    switch (value.type) {
      case "convert":
        return {
          ...TrialConvertsSerializer.serialize(value),
          type: "convert",
        };
      case "decide":
        return {
          ...TrialAwaitsDecisionSerializer.serialize(value),
          type: "decide",
        };
      case "cancel":
        return {
          ...TrialCancelsSerializer.serialize(value),
          type: "cancel",
        };
      case "switch":
        return {
          ...TrialSwitchesInputSerializer.serialize(value),
          type: "switch",
        };
      default:
        return value;
    }
  },
};
