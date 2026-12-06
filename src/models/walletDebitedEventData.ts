// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type CustomerCreditGrant,
  CustomerCreditGrantSerializer,
} from "./customerCreditGrant.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type EventActor, EventActorSerializer } from "./eventActor.js";
import { type LedgerEntry, LedgerEntrySerializer } from "./ledgerEntry.js";
import { type Wallet, WalletSerializer } from "./wallet.js";
/** Credit leaving a wallet: applied to an invoice, taken back by a credit note, or removed by hand. */
export interface WalletDebitedEventData {
  /** Who removed it by hand. */
  actor?: EventActor | undefined;
  /** The grant the credit left, as `GET /customers/{id_or_external_id}/credit-grants/{id}` reads it. */
  creditGrant: CustomerCreditGrant;
  customer: CustomerRef;
  /** The movement, as `GET /customers/{id}/credit-ledger` lists it. */
  ledgerEntry: LedgerEntry;
  /** Why the credit left, as it was recorded. */
  reason: string;
  /** The wallet after the movement, as `GET /customers/{id}/wallets/{wallet}` reads it. */
  wallet: Wallet;
}

/** Converts `WalletDebitedEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const WalletDebitedEventDataSerializer = {
  parse(json: any, path = "$"): WalletDebitedEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "actor",
        "credit_grant",
        "customer",
        "ledger_entry",
        "reason",
        "wallet",
      ]),
      actor:
        json["actor"] != null
          ? EventActorSerializer.parse(json["actor"], decodePath(path, "actor"))
          : undefined,
      creditGrant: CustomerCreditGrantSerializer.parse(
        json["credit_grant"],
        decodePath(path, "credit_grant")
      ),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      ledgerEntry: LedgerEntrySerializer.parse(
        json["ledger_entry"],
        decodePath(path, "ledger_entry")
      ),
      reason: decodeString(json["reason"], path, "reason"),
      wallet: WalletSerializer.parse(json["wallet"], decodePath(path, "wallet")),
    };
  },

  serialize(value: WalletDebitedEventData): any {
    return {
      ...extraProperties(value, [
        "actor",
        "creditGrant",
        "customer",
        "ledgerEntry",
        "reason",
        "wallet",
      ]),
      actor:
        value.actor != null ? EventActorSerializer.serialize(value.actor) : undefined,
      credit_grant: CustomerCreditGrantSerializer.serialize(value.creditGrant),
      customer: CustomerRefSerializer.serialize(value.customer),
      ledger_entry: LedgerEntrySerializer.serialize(value.ledgerEntry),
      reason: value.reason,
      wallet: WalletSerializer.serialize(value.wallet),
    };
  },
};
