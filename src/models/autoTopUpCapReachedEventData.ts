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
/** A spending cap held back an automatic top-up. Amounts in minor units of `currency`. */
export interface AutoTopUpCapReachedEventData {
  attemptedAmount: number;
  cap: number;
  /** The money the cap counts (ISO 4217): the customer's currency for a credit unit wallet. */
  currency: string;
  customer: CustomerRef;
  /** The cap's period: `daily` or `monthly`. */
  period: string;
  periodEnd: Date;
  periodStart: Date;
  /** The wallet, with its automatic top-up, as `GET /customers/{id}/wallets/{wallet}` reads it. */
  wallet: Wallet;
}

/** Converts `AutoTopUpCapReachedEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const AutoTopUpCapReachedEventDataSerializer = {
  parse(json: any, path = "$"): AutoTopUpCapReachedEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "attempted_amount",
        "cap",
        "currency",
        "customer",
        "period",
        "period_end",
        "period_start",
        "wallet",
      ]),
      attemptedAmount: decodeInteger(json["attempted_amount"], path, "attempted_amount"),
      cap: decodeInteger(json["cap"], path, "cap"),
      currency: decodeString(json["currency"], path, "currency"),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      period: decodeString(json["period"], path, "period"),
      periodEnd: decodeDateTime(json["period_end"], path, "period_end"),
      periodStart: decodeDateTime(json["period_start"], path, "period_start"),
      wallet: WalletSerializer.parse(json["wallet"], decodePath(path, "wallet")),
    };
  },

  serialize(value: AutoTopUpCapReachedEventData): any {
    return {
      ...extraProperties(value, [
        "attemptedAmount",
        "cap",
        "currency",
        "customer",
        "period",
        "periodEnd",
        "periodStart",
        "wallet",
      ]),
      attempted_amount: value.attemptedAmount,
      cap: value.cap,
      currency: value.currency,
      customer: CustomerRefSerializer.serialize(value.customer),
      period: value.period,
      period_end: value.periodEnd,
      period_start: value.periodStart,
      wallet: WalletSerializer.serialize(value.wallet),
    };
  },
};
