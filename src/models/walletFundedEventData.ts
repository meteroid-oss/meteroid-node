// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import {
  type CustomerCreditGrant,
  CustomerCreditGrantSerializer,
} from "./customerCreditGrant.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type GrantSource, GrantSourceSerializer } from "./grantSource.js";
import { type LedgerEntry, LedgerEntrySerializer } from "./ledgerEntry.js";
import { type Wallet, WalletSerializer } from "./wallet.js";
/**
 * Credit added to a wallet: a purchase, a top-up, a plan's credit, a coupon, a credit note, a
 * grant by hand, or what a voided invoice gave back.
 */
export interface WalletFundedEventData {
  /** The grant credited, as `GET /customers/{id_or_external_id}/credit-grants/{id}` reads it. */
  creditGrant: CustomerCreditGrant;
  customer: CustomerRef;
  /** The movement, as `GET /customers/{id}/credit-ledger` lists it. */
  ledgerEntry: LedgerEntry;
  /**
   * Why the credit came in: the grant's source, or what gave a draw back (`credit_note`;
   * `adjustment` for a voided invoice, or a usage settlement returning what it drew).
   */
  source: GrantSource;
  /** The wallet after the movement, as `GET /customers/{id}/wallets/{wallet}` reads it. */
  wallet: Wallet;
}

/** Converts `WalletFundedEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const WalletFundedEventDataSerializer = {
  parse(json: any, path = "$"): WalletFundedEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "credit_grant",
        "customer",
        "ledger_entry",
        "source",
        "wallet",
      ]),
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
      source: GrantSourceSerializer.parse(json["source"], decodePath(path, "source")),
      wallet: WalletSerializer.parse(json["wallet"], decodePath(path, "wallet")),
    };
  },

  serialize(value: WalletFundedEventData): any {
    return {
      ...extraProperties(value, [
        "creditGrant",
        "customer",
        "ledgerEntry",
        "source",
        "wallet",
      ]),
      credit_grant: CustomerCreditGrantSerializer.serialize(value.creditGrant),
      customer: CustomerRefSerializer.serialize(value.customer),
      ledger_entry: LedgerEntrySerializer.serialize(value.ledgerEntry),
      source: GrantSourceSerializer.serialize(value.source),
      wallet: WalletSerializer.serialize(value.wallet),
    };
  },
};
