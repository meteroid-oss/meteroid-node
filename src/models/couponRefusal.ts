// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type CouponRefusalCode,
  CouponRefusalCodeSerializer,
} from "./couponRefusalCode.js";
import {
  type CouponRefusalReason,
  CouponRefusalReasonSerializer,
} from "./couponRefusalReason.js";
/** A code's refusal, as its redemption would answer it. */
export interface CouponRefusal {
  code: CouponRefusalCode;
  /** What is wrong, in English, for a person to read; it may change at any time. */
  message: string;
  reason: CouponRefusalReason | null;
}

/** Converts `CouponRefusal` values from (`parse`) and to (`serialize`) their JSON form. */
export const CouponRefusalSerializer = {
  parse(json: any, path = "$"): CouponRefusal {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "message", "reason"]),
      code: CouponRefusalCodeSerializer.parse(json["code"], decodePath(path, "code")),
      message: decodeString(json["message"], path, "message"),
      reason:
        json["reason"] != null
          ? CouponRefusalReasonSerializer.parse(
              json["reason"],
              decodePath(path, "reason")
            )
          : json["reason"],
    };
  },

  serialize(value: CouponRefusal): any {
    return {
      ...extraProperties(value, ["code", "message", "reason"]),
      code: CouponRefusalCodeSerializer.serialize(value.code),
      message: value.message,
      reason:
        value.reason != null
          ? CouponRefusalReasonSerializer.serialize(value.reason)
          : value.reason,
    };
  },
};
