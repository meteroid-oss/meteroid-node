// this file is @generated
import { decodeObject } from "../decode.js";
import { type AwaitPayment, AwaitPaymentSerializer } from "./awaitPayment.js";
import {
  type CancelWithoutPaymentMethod,
  CancelWithoutPaymentMethodSerializer,
} from "./cancelWithoutPaymentMethod.js";
import {
  type ConvertWithoutPaymentMethod,
  ConvertWithoutPaymentMethodSerializer,
} from "./convertWithoutPaymentMethod.js";
import {
  type SwitchWithoutPaymentMethodInput,
  SwitchWithoutPaymentMethodInputSerializer,
} from "./switchWithoutPaymentMethodInput.js";

export interface TrialMissingPaymentMethodInputAwaitPayment extends AwaitPayment {
  type: "await_payment";
}
export interface TrialMissingPaymentMethodInputCancel extends CancelWithoutPaymentMethod {
  type: "cancel";
}
export interface TrialMissingPaymentMethodInputSwitch
  extends SwitchWithoutPaymentMethodInput {
  type: "switch";
}
export interface TrialMissingPaymentMethodInputConvert
  extends ConvertWithoutPaymentMethod {
  type: "convert";
}

/**
 * What a converting trial's end does without a payment method, as written: `switch` names its
 * plan.
 */
export type TrialMissingPaymentMethodInput =
  | TrialMissingPaymentMethodInputAwaitPayment
  | TrialMissingPaymentMethodInputCancel
  | TrialMissingPaymentMethodInputSwitch
  | TrialMissingPaymentMethodInputConvert;

/** Converts `TrialMissingPaymentMethodInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialMissingPaymentMethodInputSerializer = {
  parse(json: any, path = "$"): TrialMissingPaymentMethodInput {
    decodeObject(json, path);
    switch (json["type"]) {
      case "await_payment":
        return {
          ...AwaitPaymentSerializer.parse(json, path),
          type: "await_payment",
        };
      case "cancel":
        return {
          ...CancelWithoutPaymentMethodSerializer.parse(json, path),
          type: "cancel",
        };
      case "switch":
        return {
          ...SwitchWithoutPaymentMethodInputSerializer.parse(json, path),
          type: "switch",
        };
      case "convert":
        return {
          ...ConvertWithoutPaymentMethodSerializer.parse(json, path),
          type: "convert",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: TrialMissingPaymentMethodInput): any {
    switch (value.type) {
      case "await_payment":
        return {
          ...AwaitPaymentSerializer.serialize(value),
          type: "await_payment",
        };
      case "cancel":
        return {
          ...CancelWithoutPaymentMethodSerializer.serialize(value),
          type: "cancel",
        };
      case "switch":
        return {
          ...SwitchWithoutPaymentMethodInputSerializer.serialize(value),
          type: "switch",
        };
      case "convert":
        return {
          ...ConvertWithoutPaymentMethodSerializer.serialize(value),
          type: "convert",
        };
      default:
        return value;
    }
  },
};
