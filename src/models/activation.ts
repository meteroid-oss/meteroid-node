// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What starts the subscription: `on_start` its start date; `on_checkout` the customer's
 * checkout; `manual` an operator, from the dashboard or `POST /subscriptions/{id}/activate`.
 */
export const Activation = {
  OnStart: "on_start",
  OnCheckout: "on_checkout",
  Manual: "manual",
} as const;
export type Activation = (typeof Activation)[keyof typeof Activation] | (string & {});

/** Converts `Activation` values from (`parse`) and to (`serialize`) their JSON form. */
export const ActivationSerializer = {
  parse(json: any, path = "$"): Activation {
    return decodeString(json, path);
  },

  serialize(value: Activation): any {
    return value;
  },
};
