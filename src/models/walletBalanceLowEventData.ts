// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath } from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type Wallet, WalletSerializer } from "./wallet.js";
/**
 * A wallet's balance (credit on account net of usage not invoiced yet) fell below one of its
 * low-balance thresholds. Amounts in minor units of the wallet.
 */
export interface WalletBalanceLowEventData {
  /** The balance that crossed the threshold. */
  balance: number;
  customer: CustomerRef;
  /** The balance any subscription can use, when only part of `balance` is. */
  sharedBalance?: number | undefined;
  threshold: number;
  /** The wallet, as `GET /customers/{id}/wallets/{wallet}` reads it. */
  wallet: Wallet;
}

/** Converts `WalletBalanceLowEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const WalletBalanceLowEventDataSerializer = {
  parse(json: any, path = "$"): WalletBalanceLowEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "balance",
        "customer",
        "shared_balance",
        "threshold",
        "wallet",
      ]),
      balance: decodeInteger(json["balance"], path, "balance"),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      sharedBalance:
        json["shared_balance"] != null
          ? decodeInteger(json["shared_balance"], path, "shared_balance")
          : undefined,
      threshold: decodeInteger(json["threshold"], path, "threshold"),
      wallet: WalletSerializer.parse(json["wallet"], decodePath(path, "wallet")),
    };
  },

  serialize(value: WalletBalanceLowEventData): any {
    return {
      ...extraProperties(value, [
        "balance",
        "customer",
        "sharedBalance",
        "threshold",
        "wallet",
      ]),
      balance: value.balance,
      customer: CustomerRefSerializer.serialize(value.customer),
      shared_balance: value.sharedBalance,
      threshold: value.threshold,
      wallet: WalletSerializer.serialize(value.wallet),
    };
  },
};
