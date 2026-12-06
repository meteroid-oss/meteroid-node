// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Whether sign-up, checkout and the pricing page ask for a payment method to start the trial:
 * `required` or `optional`. A subscription's activation decides for itself.
 */
export const TrialPaymentMethod = {
  Required: "required",
  Optional: "optional",
} as const;
export type TrialPaymentMethod =
  | (typeof TrialPaymentMethod)[keyof typeof TrialPaymentMethod]
  | (string & {});

/** Converts `TrialPaymentMethod` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialPaymentMethodSerializer = {
  parse(json: any, path = "$"): TrialPaymentMethod {
    return decodeString(json, path);
  },

  serialize(value: TrialPaymentMethod): any {
    return value;
  },
};
