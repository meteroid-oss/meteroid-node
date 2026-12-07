// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AppliesTo, AppliesToSerializer } from "./appliesTo.js";
import { type CreditGrantId, CreditGrantIdSerializer } from "./creditGrantId.js";
import { type CreditNoteRef, CreditNoteRefSerializer } from "./creditNoteRef.js";
import { type CreditUnitRef, CreditUnitRefSerializer } from "./creditUnitRef.js";
import { type GrantKind, GrantKindSerializer } from "./grantKind.js";
import { type GrantSource, GrantSourceSerializer } from "./grantSource.js";
import { type GrantStatus, GrantStatusSerializer } from "./grantStatus.js";
import { type GrantType, GrantTypeSerializer } from "./grantType.js";
import { type InvoiceRef, InvoiceRefSerializer } from "./invoiceRef.js";
import { type Money, MoneySerializer } from "./money.js";
import { type ProductRef, ProductRefSerializer } from "./productRef.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/** A lot of credit given to or bought by the customer. */
export interface CustomerCreditGrant {
  /** Credit granted, in minor units of `currency` or `credit_unit`. */
  amount: number;
  /** What the credit pays, combined with `products`. */
  appliesTo: AppliesTo;
  /**
   * On the response that created paid credit costing less than its amount: the promotional
   * grant made beside it for the difference.
   */
  bonusGrant?: CreditGrantId | undefined;
  /** What the whole grant was paid, net of tax. */
  cost?: Money | undefined;
  /** `cost` per one credit, in major units of its currency (`"0.008"`). */
  costBasis?: string | undefined;
  /** When the grant was recorded. */
  createdAt: Date;
  /** The credit note that gave the credit back. */
  creditNote?: CreditNoteRef | undefined;
  /** The credit unit its amounts are in; absent for a currency. */
  creditUnit?: CreditUnitRef | undefined;
  /** Decimal places of `credit_unit`: amounts are integers of 10^-precision credit. */
  creditUnitPrecision?: number | undefined;
  /** The currency of its amounts (ISO 4217); absent for a credit unit grant. */
  currency?: string | undefined;
  /** When the credit became, or becomes, spendable. */
  effectiveAt: Date;
  /**
   * When the subscription it belongs to ended: unspent credit lapses then, even before
   * `expires_at`.
   */
  endedAt?: Date | undefined;
  /** Lost to expiry; present only on an expired grant. */
  expiredAmount?: number | undefined;
  /** When unspent credit lapses; absent when it never does. */
  expiresAt?: Date | undefined;
  /** The grant's id. */
  id: CreditGrantId;
  /** The invoice that sold the credit, or whose void or negative total gave it back. */
  invoice?: InvoiceRef | undefined;
  /** The group the grant is shown in. */
  kind: GrantKind;
  /** The group's name as shown: "Included with Pro", "Purchased credit"… */
  kindLabel: string;
  /** Lower is drawn first among grants paying the same charges. */
  priority: number;
  /** The products whose charges it pays; empty for every product. */
  products: ProductRef[];
  /** Shown on the credit ledger. */
  reason: string;
  /** Your own reference, e.g. a contract or support ticket. */
  reference?: string | undefined;
  /** Not spent yet, in the same minor units. */
  remaining: number;
  /** Where the credit came from. */
  source: GrantSource;
  /** Where the grant is. */
  status: GrantStatus;
  /** The subscription it belongs to: it pays that subscription's charges only. */
  subscription?: SubscriptionRef | undefined;
  /** Whether it applies after tax (`paid`) or before (`promotional`). */
  type: GrantType;
}

/** Converts `CustomerCreditGrant` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerCreditGrantSerializer = {
  parse(json: any, path = "$"): CustomerCreditGrant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount",
        "applies_to",
        "bonus_grant",
        "cost",
        "cost_basis",
        "created_at",
        "credit_note",
        "credit_unit",
        "credit_unit_precision",
        "currency",
        "effective_at",
        "ended_at",
        "expired_amount",
        "expires_at",
        "id",
        "invoice",
        "kind",
        "kind_label",
        "priority",
        "products",
        "reason",
        "reference",
        "remaining",
        "source",
        "status",
        "subscription",
        "type",
      ]),
      amount: decodeInteger(json["amount"], path, "amount"),
      appliesTo: AppliesToSerializer.parse(
        json["applies_to"],
        decodePath(path, "applies_to")
      ),
      bonusGrant:
        json["bonus_grant"] != null
          ? CreditGrantIdSerializer.parse(
              json["bonus_grant"],
              decodePath(path, "bonus_grant")
            )
          : undefined,
      cost:
        json["cost"] != null
          ? MoneySerializer.parse(json["cost"], decodePath(path, "cost"))
          : undefined,
      costBasis:
        json["cost_basis"] != null
          ? decodeString(json["cost_basis"], path, "cost_basis")
          : undefined,
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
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
      endedAt:
        json["ended_at"] != null
          ? decodeDateTime(json["ended_at"], path, "ended_at")
          : undefined,
      expiredAmount:
        json["expired_amount"] != null
          ? decodeInteger(json["expired_amount"], path, "expired_amount")
          : undefined,
      expiresAt:
        json["expires_at"] != null
          ? decodeDateTime(json["expires_at"], path, "expires_at")
          : undefined,
      id: CreditGrantIdSerializer.parse(json["id"], decodePath(path, "id")),
      invoice:
        json["invoice"] != null
          ? InvoiceRefSerializer.parse(json["invoice"], decodePath(path, "invoice"))
          : undefined,
      kind: GrantKindSerializer.parse(json["kind"], decodePath(path, "kind")),
      kindLabel: decodeString(json["kind_label"], path, "kind_label"),
      priority: decodeInteger(json["priority"], path, "priority"),
      products: decodeList(
        json["products"],
        path,
        "products",
        (item: any, p: string, i: number) =>
          ProductRefSerializer.parse(item, decodePath(p, i))
      ),
      reason: decodeString(json["reason"], path, "reason"),
      reference:
        json["reference"] != null
          ? decodeString(json["reference"], path, "reference")
          : undefined,
      remaining: decodeInteger(json["remaining"], path, "remaining"),
      source: GrantSourceSerializer.parse(json["source"], decodePath(path, "source")),
      status: GrantStatusSerializer.parse(json["status"], decodePath(path, "status")),
      subscription:
        json["subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["subscription"],
              decodePath(path, "subscription")
            )
          : undefined,
      type: GrantTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: CustomerCreditGrant): any {
    return {
      ...extraProperties(value, [
        "amount",
        "appliesTo",
        "bonusGrant",
        "cost",
        "costBasis",
        "createdAt",
        "creditNote",
        "creditUnit",
        "creditUnitPrecision",
        "currency",
        "effectiveAt",
        "endedAt",
        "expiredAmount",
        "expiresAt",
        "id",
        "invoice",
        "kind",
        "kindLabel",
        "priority",
        "products",
        "reason",
        "reference",
        "remaining",
        "source",
        "status",
        "subscription",
        "type",
      ]),
      amount: value.amount,
      applies_to: AppliesToSerializer.serialize(value.appliesTo),
      bonus_grant:
        value.bonusGrant != null
          ? CreditGrantIdSerializer.serialize(value.bonusGrant)
          : undefined,
      cost: value.cost != null ? MoneySerializer.serialize(value.cost) : undefined,
      cost_basis: value.costBasis,
      created_at: value.createdAt,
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
      ended_at: value.endedAt,
      expired_amount: value.expiredAmount,
      expires_at: value.expiresAt,
      id: CreditGrantIdSerializer.serialize(value.id),
      invoice:
        value.invoice != null ? InvoiceRefSerializer.serialize(value.invoice) : undefined,
      kind: GrantKindSerializer.serialize(value.kind),
      kind_label: value.kindLabel,
      priority: value.priority,
      products: value.products.map((item: any) => ProductRefSerializer.serialize(item)),
      reason: value.reason,
      reference: value.reference,
      remaining: value.remaining,
      source: GrantSourceSerializer.serialize(value.source),
      status: GrantStatusSerializer.serialize(value.status),
      subscription:
        value.subscription != null
          ? SubscriptionRefSerializer.serialize(value.subscription)
          : undefined,
      type: GrantTypeSerializer.serialize(value.type),
    };
  },
};
