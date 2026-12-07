// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** Paid by bank transfer. */
export interface BankTransferPayment {
  /** The bank account printed on its invoices; the invoicing entity's when left out. */
  bankAccount?: string | null | undefined;
  /** `bank_transfer`: names this variant of `PaymentMethods`. */
  type: "bank_transfer";
}

/** Converts `BankTransferPayment` values from (`parse`) and to (`serialize`) their JSON form. */
export const BankTransferPaymentSerializer = {
  parse(json: any, path = "$"): BankTransferPayment {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["bank_account", "type"]),
      bankAccount:
        json["bank_account"] != null
          ? decodeString(json["bank_account"], path, "bank_account")
          : json["bank_account"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "bank_transfer")
          : "bank_transfer",
    };
  },

  serialize(value: BankTransferPayment): any {
    return {
      ...extraProperties(value, ["bankAccount", "type"]),
      bank_account: value.bankAccount,
      type: value.type ?? "bank_transfer",
    };
  },
};
