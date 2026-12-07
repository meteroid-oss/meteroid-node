// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodeString } from "../decode.js";
/** The whole amount due received outside Meteroid. */
export interface MarkPaid {
  /** When it was received, at most a day ahead; now when left out. */
  paidAt?: Date | null | undefined;
  /** The transfer's reference. */
  reference?: string | null | undefined;
}

/** Converts `MarkPaid` values from (`parse`) and to (`serialize`) their JSON form. */
export const MarkPaidSerializer = {
  parse(json: any, path = "$"): MarkPaid {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["paid_at", "reference"]),
      paidAt:
        json["paid_at"] != null
          ? decodeDateTime(json["paid_at"], path, "paid_at")
          : json["paid_at"],
      reference:
        json["reference"] != null
          ? decodeString(json["reference"], path, "reference")
          : json["reference"],
    };
  },

  serialize(value: MarkPaid): any {
    return {
      ...extraProperties(value, ["paidAt", "reference"]),
      paid_at: value.paidAt,
      reference: value.reference,
    };
  },
};
