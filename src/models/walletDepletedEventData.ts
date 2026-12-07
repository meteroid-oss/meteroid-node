// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type Wallet, WalletSerializer } from "./wallet.js";
/** A wallet's balance reached zero. */
export interface WalletDepletedEventData {
  customer: CustomerRef;
  /** The wallet, as `GET /customers/{id}/wallets/{wallet}` reads it. */
  wallet: Wallet;
}

/** Converts `WalletDepletedEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const WalletDepletedEventDataSerializer = {
  parse(json: any, path = "$"): WalletDepletedEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["customer", "wallet"]),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      wallet: WalletSerializer.parse(json["wallet"], decodePath(path, "wallet")),
    };
  },

  serialize(value: WalletDepletedEventData): any {
    return {
      ...extraProperties(value, ["customer", "wallet"]),
      customer: CustomerRefSerializer.serialize(value.customer),
      wallet: WalletSerializer.serialize(value.wallet),
    };
  },
};
