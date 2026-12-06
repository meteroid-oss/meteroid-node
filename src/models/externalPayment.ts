// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** Collected outside Meteroid: its invoices offer no way to pay. */
export interface ExternalPayment {
  /** `external`: names this variant of `PaymentMethods`. */
  type: "external";
}

/** Converts `ExternalPayment` values from (`parse`) and to (`serialize`) their JSON form. */
export const ExternalPaymentSerializer = {
  parse(json: any, path = "$"): ExternalPayment {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "external")
          : "external",
    };
  },

  serialize(value: ExternalPayment): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "external",
    };
  },
};
