// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath } from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type Wallet, WalletSerializer } from "./wallet.js";
/** A wallet's balance came back above zero. */
export interface WalletRecoveredEventData {
  /** The balance it came back to, in minor units of the wallet. */
  balance: number;
  customer: CustomerRef;
  /** The wallet, as `GET /customers/{id}/wallets/{wallet}` reads it. */
  wallet: Wallet;
}

/** Converts `WalletRecoveredEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const WalletRecoveredEventDataSerializer = {
  parse(json: any, path = "$"): WalletRecoveredEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["balance", "customer", "wallet"]),
      balance: decodeInteger(json["balance"], path, "balance"),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      wallet: WalletSerializer.parse(json["wallet"], decodePath(path, "wallet")),
    };
  },

  serialize(value: WalletRecoveredEventData): any {
    return {
      ...extraProperties(value, ["balance", "customer", "wallet"]),
      balance: value.balance,
      customer: CustomerRefSerializer.serialize(value.customer),
      wallet: WalletSerializer.serialize(value.wallet),
    };
  },
};
