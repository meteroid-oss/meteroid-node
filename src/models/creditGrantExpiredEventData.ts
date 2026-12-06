// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeInteger, decodeObject, decodePath } from "../decode.js";
import {
  type CustomerCreditGrant,
  CustomerCreditGrantSerializer,
} from "./customerCreditGrant.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type GrantLapseReason, GrantLapseReasonSerializer } from "./grantLapseReason.js";
import { type LedgerEntry, LedgerEntrySerializer } from "./ledgerEntry.js";
/** What was left of a grant lapsed: it expired, or the subscription it was for ended. */
export interface CreditGrantExpiredEventData {
  /** The grant, as `GET /customers/{id_or_external_id}/credit-grants/{id}` reads it. */
  creditGrant: CustomerCreditGrant;
  customer: CustomerRef;
  /** In minor units of the wallet. */
  expiredAmount: number;
  expiredAt: Date;
  /** The lapse, as `GET /customers/{id}/credit-ledger` lists it. */
  ledgerEntry: LedgerEntry;
  reason: GrantLapseReason;
}

/** Converts `CreditGrantExpiredEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditGrantExpiredEventDataSerializer = {
  parse(json: any, path = "$"): CreditGrantExpiredEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "credit_grant",
        "customer",
        "expired_amount",
        "expired_at",
        "ledger_entry",
        "reason",
      ]),
      creditGrant: CustomerCreditGrantSerializer.parse(
        json["credit_grant"],
        decodePath(path, "credit_grant")
      ),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      expiredAmount: decodeInteger(json["expired_amount"], path, "expired_amount"),
      expiredAt: decodeDateTime(json["expired_at"], path, "expired_at"),
      ledgerEntry: LedgerEntrySerializer.parse(
        json["ledger_entry"],
        decodePath(path, "ledger_entry")
      ),
      reason: GrantLapseReasonSerializer.parse(
        json["reason"],
        decodePath(path, "reason")
      ),
    };
  },

  serialize(value: CreditGrantExpiredEventData): any {
    return {
      ...extraProperties(value, [
        "creditGrant",
        "customer",
        "expiredAmount",
        "expiredAt",
        "ledgerEntry",
        "reason",
      ]),
      credit_grant: CustomerCreditGrantSerializer.serialize(value.creditGrant),
      customer: CustomerRefSerializer.serialize(value.customer),
      expired_amount: value.expiredAmount,
      expired_at: value.expiredAt,
      ledger_entry: LedgerEntrySerializer.serialize(value.ledgerEntry),
      reason: GrantLapseReasonSerializer.serialize(value.reason),
    };
  },
};
