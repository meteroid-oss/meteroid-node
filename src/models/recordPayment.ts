// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeInteger, decodeObject, decodeString } from "../decode.js";
/** A payment received outside Meteroid (a bank transfer, a check). */
export interface RecordPayment {
  /** In minor units of the invoice's currency, at most what is due. */
  amount: number;
  /** When it was received, at most a day ahead; now when left out. */
  paidAt?: Date | null | undefined;
  /** The transfer's reference. */
  reference?: string | null | undefined;
}

/** Converts `RecordPayment` values from (`parse`) and to (`serialize`) their JSON form. */
export const RecordPaymentSerializer = {
  parse(json: any, path = "$"): RecordPayment {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount", "paid_at", "reference"]),
      amount: decodeInteger(json["amount"], path, "amount"),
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

  serialize(value: RecordPayment): any {
    return {
      ...extraProperties(value, ["amount", "paidAt", "reference"]),
      amount: value.amount,
      paid_at: value.paidAt,
      reference: value.reference,
    };
  },
};
