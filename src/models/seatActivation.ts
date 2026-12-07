// this file is @generated
import { decodeString } from "../decode.js";
/**
 * When the seats an increase adds are in force: `immediate` at once, their prorated invoice
 * issued beside them as the subscription's invoicing says; `on_payment` once the invoice billing
 * them is paid, the change `pending_payment` until then (an increase billing nothing applies at
 * once).
 */
export const SeatActivation = {
  Immediate: "immediate",
  OnPayment: "on_payment",
} as const;
export type SeatActivation = (typeof SeatActivation)[keyof typeof SeatActivation];

/** Converts `SeatActivation` values from (`parse`) and to (`serialize`) their JSON form. */
export const SeatActivationSerializer = {
  parse(json: any, path = "$"): SeatActivation {
    return decodeString(json, path) as SeatActivation;
  },

  serialize(value: SeatActivation | (string & {})): any {
    return value;
  },
};
