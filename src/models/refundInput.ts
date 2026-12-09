// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type RefundMethod, RefundMethodSerializer } from "./refundMethod.js";
/** The refund a `type: refund` note makes as it is issued. */
export interface RefundInput {
  method: RefundMethod;
  /**
   * The invoice's payment refunded (`pay_…`, from the invoice's `payments`); by default its
   * only settled payment the method can refund. Required when it has several.
   */
  payment?: string | null | undefined;
  /** For `external`: the transfer's reference. */
  reference?: string | null | undefined;
}

/** Converts `RefundInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const RefundInputSerializer = {
  parse(json: any, path = "$"): RefundInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["method", "payment", "reference"]),
      method: RefundMethodSerializer.parse(json["method"], decodePath(path, "method")),
      payment:
        json["payment"] != null
          ? decodeString(json["payment"], path, "payment")
          : json["payment"],
      reference:
        json["reference"] != null
          ? decodeString(json["reference"], path, "reference")
          : json["reference"],
    };
  },

  serialize(value: RefundInput): any {
    return {
      ...extraProperties(value, ["method", "payment", "reference"]),
      method: RefundMethodSerializer.serialize(value.method),
      payment: value.payment,
      reference: value.reference,
    };
  },
};
