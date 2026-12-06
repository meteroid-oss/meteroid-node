// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import { type ReversalKind, ReversalKindSerializer } from "./reversalKind.js";
/** A payment recorded by hand, clawed back. */
export interface ReversePayment {
  /** Why it was clawed back. */
  kind: ReversalKind;
  /** A free-text reason, kept as the payment's `reversal_reason`. */
  reason?: string | null | undefined;
  /** When it was clawed back, at most a day ahead; now when left out. */
  reversedAt?: Date | null | undefined;
}

/** Converts `ReversePayment` values from (`parse`) and to (`serialize`) their JSON form. */
export const ReversePaymentSerializer = {
  parse(json: any, path = "$"): ReversePayment {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["kind", "reason", "reversed_at"]),
      kind: ReversalKindSerializer.parse(json["kind"], decodePath(path, "kind")),
      reason:
        json["reason"] != null
          ? decodeString(json["reason"], path, "reason")
          : json["reason"],
      reversedAt:
        json["reversed_at"] != null
          ? decodeDateTime(json["reversed_at"], path, "reversed_at")
          : json["reversed_at"],
    };
  },

  serialize(value: ReversePayment): any {
    return {
      ...extraProperties(value, ["kind", "reason", "reversedAt"]),
      kind: ReversalKindSerializer.serialize(value.kind),
      reason: value.reason,
      reversed_at: value.reversedAt,
    };
  },
};
