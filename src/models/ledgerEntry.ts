// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AppliesTo, AppliesToSerializer } from "./appliesTo.js";
import { type CreditGrantId, CreditGrantIdSerializer } from "./creditGrantId.js";
import { type CreditNoteRef, CreditNoteRefSerializer } from "./creditNoteRef.js";
import { type CreditUnitRef, CreditUnitRefSerializer } from "./creditUnitRef.js";
import { type InvoiceRef, InvoiceRefSerializer } from "./invoiceRef.js";
import { type LedgerEntryId, LedgerEntryIdSerializer } from "./ledgerEntryId.js";
import { type LedgerEntryType, LedgerEntryTypeSerializer } from "./ledgerEntryType.js";
import { type Money, MoneySerializer } from "./money.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/** One movement of the customer's credit. */
export interface LedgerEntry {
  /** Signed change of the credit on account. */
  amount: number;
  /** What the grant's credit pays. */
  appliesTo: AppliesTo;
  /** The credit on account after it. */
  balanceAfter: number;
  /** The share of its grant's cost it moved, signed like `amount`. */
  cost?: Money | undefined;
  /** The credit note that gave the credit back or removed it. */
  creditNote?: CreditNoteRef | undefined;
  /** The credit unit its amounts are in; absent for a currency. */
  creditUnit?: CreditUnitRef | undefined;
  /** Decimal places of `credit_unit`: amounts are integers of 10^-precision credit. */
  creditUnitPrecision?: number | undefined;
  /** The currency of its amounts (ISO 4217); absent for a credit unit ledger. */
  currency?: string | undefined;
  /** When the movement took effect: the ledger's order. */
  effectiveAt: Date;
  /** The grant the credit moved in or out of. */
  grant: CreditGrantId;
  /** The movement's id. */
  id: LedgerEntryId;
  /** The invoice the credit was applied to or given back by. */
  invoice?: InvoiceRef | undefined;
  /** Why the credit moved, as the ledger shows it. */
  reason: string;
  /** When it was recorded. */
  recordedAt: Date;
  /** Your own reference, e.g. a contract or support ticket. */
  reference?: string | undefined;
  /** Position in the wallet's ledger, from 1, in the order movements took effect. */
  sequence: number;
  /** The subscription the grant belongs to, when it belongs to one. */
  subscription?: SubscriptionRef | undefined;
  /** What moved the credit. */
  type: LedgerEntryType;
}

/** Converts `LedgerEntry` values from (`parse`) and to (`serialize`) their JSON form. */
export const LedgerEntrySerializer = {
  parse(json: any, path = "$"): LedgerEntry {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount",
        "applies_to",
        "balance_after",
        "cost",
        "credit_note",
        "credit_unit",
        "credit_unit_precision",
        "currency",
        "effective_at",
        "grant",
        "id",
        "invoice",
        "reason",
        "recorded_at",
        "reference",
        "sequence",
        "subscription",
        "type",
      ]),
      amount: decodeInteger(json["amount"], path, "amount"),
      appliesTo: AppliesToSerializer.parse(
        json["applies_to"],
        decodePath(path, "applies_to")
      ),
      balanceAfter: decodeInteger(json["balance_after"], path, "balance_after"),
      cost:
        json["cost"] != null
          ? MoneySerializer.parse(json["cost"], decodePath(path, "cost"))
          : undefined,
      creditNote:
        json["credit_note"] != null
          ? CreditNoteRefSerializer.parse(
              json["credit_note"],
              decodePath(path, "credit_note")
            )
          : undefined,
      creditUnit:
        json["credit_unit"] != null
          ? CreditUnitRefSerializer.parse(
              json["credit_unit"],
              decodePath(path, "credit_unit")
            )
          : undefined,
      creditUnitPrecision:
        json["credit_unit_precision"] != null
          ? decodeInteger(json["credit_unit_precision"], path, "credit_unit_precision")
          : undefined,
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : undefined,
      effectiveAt: decodeDateTime(json["effective_at"], path, "effective_at"),
      grant: CreditGrantIdSerializer.parse(json["grant"], decodePath(path, "grant")),
      id: LedgerEntryIdSerializer.parse(json["id"], decodePath(path, "id")),
      invoice:
        json["invoice"] != null
          ? InvoiceRefSerializer.parse(json["invoice"], decodePath(path, "invoice"))
          : undefined,
      reason: decodeString(json["reason"], path, "reason"),
      recordedAt: decodeDateTime(json["recorded_at"], path, "recorded_at"),
      reference:
        json["reference"] != null
          ? decodeString(json["reference"], path, "reference")
          : undefined,
      sequence: decodeInteger(json["sequence"], path, "sequence"),
      subscription:
        json["subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["subscription"],
              decodePath(path, "subscription")
            )
          : undefined,
      type: LedgerEntryTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: LedgerEntry): any {
    return {
      ...extraProperties(value, [
        "amount",
        "appliesTo",
        "balanceAfter",
        "cost",
        "creditNote",
        "creditUnit",
        "creditUnitPrecision",
        "currency",
        "effectiveAt",
        "grant",
        "id",
        "invoice",
        "reason",
        "recordedAt",
        "reference",
        "sequence",
        "subscription",
        "type",
      ]),
      amount: value.amount,
      applies_to: AppliesToSerializer.serialize(value.appliesTo),
      balance_after: value.balanceAfter,
      cost: value.cost != null ? MoneySerializer.serialize(value.cost) : undefined,
      credit_note:
        value.creditNote != null
          ? CreditNoteRefSerializer.serialize(value.creditNote)
          : undefined,
      credit_unit:
        value.creditUnit != null
          ? CreditUnitRefSerializer.serialize(value.creditUnit)
          : undefined,
      credit_unit_precision: value.creditUnitPrecision,
      currency: value.currency,
      effective_at: value.effectiveAt,
      grant: CreditGrantIdSerializer.serialize(value.grant),
      id: LedgerEntryIdSerializer.serialize(value.id),
      invoice:
        value.invoice != null ? InvoiceRefSerializer.serialize(value.invoice) : undefined,
      reason: value.reason,
      recorded_at: value.recordedAt,
      reference: value.reference,
      sequence: value.sequence,
      subscription:
        value.subscription != null
          ? SubscriptionRefSerializer.serialize(value.subscription)
          : undefined,
      type: LedgerEntryTypeSerializer.serialize(value.type),
    };
  },
};
