// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type BankTransferPayment,
  BankTransferPaymentSerializer,
} from "./bankTransferPayment.js";
import { type ExternalPayment, ExternalPaymentSerializer } from "./externalPayment.js";
import {
  type OnlinePaymentMethods,
  OnlinePaymentMethodsSerializer,
} from "./onlinePaymentMethods.js";

export interface PaymentMethodsOnline extends OnlinePaymentMethods {
  type: "online";
}
export interface PaymentMethodsBankTransfer extends BankTransferPayment {
  type: "bank_transfer";
}
export interface PaymentMethodsExternal extends ExternalPayment {
  type: "external";
}

/**
 * How the subscription's invoices are paid: `online`, by card or direct debit through the
 * invoicing entity's providers; `bank_transfer`, to a bank account; `external`, collected
 * outside Meteroid.
 */
export type PaymentMethods =
  | PaymentMethodsOnline
  | PaymentMethodsBankTransfer
  | PaymentMethodsExternal;

/** Converts `PaymentMethods` values from (`parse`) and to (`serialize`) their JSON form. */
export const PaymentMethodsSerializer = {
  parse(json: any, path = "$"): PaymentMethods {
    decodeObject(json, path);
    switch (json["type"]) {
      case "online":
        return {
          ...OnlinePaymentMethodsSerializer.parse(json, path),
          type: "online",
        };
      case "bank_transfer":
        return {
          ...BankTransferPaymentSerializer.parse(json, path),
          type: "bank_transfer",
        };
      case "external":
        return {
          ...ExternalPaymentSerializer.parse(json, path),
          type: "external",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: PaymentMethods): any {
    switch (value.type) {
      case "online":
        return {
          ...OnlinePaymentMethodsSerializer.serialize(value),
          type: "online",
        };
      case "bank_transfer":
        return {
          ...BankTransferPaymentSerializer.serialize(value),
          type: "bank_transfer",
        };
      case "external":
        return {
          ...ExternalPaymentSerializer.serialize(value),
          type: "external",
        };
      default:
        return value;
    }
  },
};
