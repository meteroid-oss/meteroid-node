// this file is @generated
import { decodeString } from "../decode.js";
/** Where a delivery is in its retry cycle. */
export const DeliveryStatus = {
  Pending: "pending",
  InFlight: "in_flight",
  Succeeded: "succeeded",
  Failed: "failed",
  Cancelled: "cancelled",
} as const;
export type DeliveryStatus =
  | (typeof DeliveryStatus)[keyof typeof DeliveryStatus]
  | (string & {});

/** Converts `DeliveryStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const DeliveryStatusSerializer = {
  parse(json: any, path = "$"): DeliveryStatus {
    return decodeString(json, path);
  },

  serialize(value: DeliveryStatus): any {
    return value;
  },
};
