// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type Wallet, WalletSerializer } from "./wallet.js";
/**
 * An automatic top-up's charge failed (`wallet.auto_top_up_failed`), or failed often enough to
 * suspend it (`wallet.auto_top_up_suspended`).
 */
export interface AutoTopUpFailedEventData {
  /** The credit the charge would have bought, in minor units of the wallet. */
  amount: number;
  consecutiveFailures: number;
  /** The wallet's currency, or its credit unit's code. */
  currency: string;
  customer: CustomerRef;
  error: string;
  suspendedAt?: Date | undefined;
  /** The wallet, with its automatic top-up, as `GET /customers/{id}/wallets/{wallet}` reads it. */
  wallet: Wallet;
}

/** Converts `AutoTopUpFailedEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const AutoTopUpFailedEventDataSerializer = {
  parse(json: any, path = "$"): AutoTopUpFailedEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount",
        "consecutive_failures",
        "currency",
        "customer",
        "error",
        "suspended_at",
        "wallet",
      ]),
      amount: decodeInteger(json["amount"], path, "amount"),
      consecutiveFailures: decodeInteger(
        json["consecutive_failures"],
        path,
        "consecutive_failures"
      ),
      currency: decodeString(json["currency"], path, "currency"),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      error: decodeString(json["error"], path, "error"),
      suspendedAt:
        json["suspended_at"] != null
          ? decodeDateTime(json["suspended_at"], path, "suspended_at")
          : undefined,
      wallet: WalletSerializer.parse(json["wallet"], decodePath(path, "wallet")),
    };
  },

  serialize(value: AutoTopUpFailedEventData): any {
    return {
      ...extraProperties(value, [
        "amount",
        "consecutiveFailures",
        "currency",
        "customer",
        "error",
        "suspendedAt",
        "wallet",
      ]),
      amount: value.amount,
      consecutive_failures: value.consecutiveFailures,
      currency: value.currency,
      customer: CustomerRefSerializer.serialize(value.customer),
      error: value.error,
      suspended_at: value.suspendedAt,
      wallet: WalletSerializer.serialize(value.wallet),
    };
  },
};
