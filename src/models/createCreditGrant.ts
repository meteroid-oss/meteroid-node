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
import { type CostInput, CostInputSerializer } from "./costInput.js";
import { type GrantType, GrantTypeSerializer } from "./grantType.js";
/** Credit granted without charging or invoicing. */
export interface CreateCreditGrant {
  /** Positive, in minor units of the currency, or of `credit_unit`. */
  amount: number;
  /** What the credit pays; `all` by default. */
  appliesTo?: AppliesTo | undefined;
  /**
   * Required for paid credit in a credit unit. Paid currency credit costing less than its
   * amount is granted as paid for the cost and promotional for the rest (`bonus_grant`).
   */
  cost?: CostInput | null | undefined;
  /** A credit unit (its code) instead of a currency; its credit pays any charge. */
  creditUnit?: string | null | undefined;
  /** The customer's currency when left out (and no `credit_unit`). */
  currency?: string | null | undefined;
  /** Unspent credit lapses then; never when left out. */
  expiresAt?: Date | null | undefined;
  /** 100 by default; lower is drawn first. */
  priority?: number | null | undefined;
  /** Only these products' charges, by code or id; every product when left out. */
  products?: string[] | null | undefined;
  /** Shown on the credit ledger. */
  reason?: string | null | undefined;
  /**
   * Your own reference; required for paid credit costing more than zero when the customer's
   * invoicing entity is French (the invoice or receipt of its payment).
   */
  reference?: string | null | undefined;
  /**
   * The subscription it belongs to, by id or external id: it pays only that subscription's
   * charges, and lapses when it ends.
   */
  subscription?: string | null | undefined;
  /**
   * `promotional` gives credit; `paid` records credit the customer paid for outside of
   * Meteroid (nothing is charged nor invoiced). Sell credit with a top-up.
   */
  type: GrantType;
}

/** Converts `CreateCreditGrant` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateCreditGrantSerializer = {
  parse(json: any, path = "$"): CreateCreditGrant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount",
        "applies_to",
        "cost",
        "credit_unit",
        "currency",
        "expires_at",
        "priority",
        "products",
        "reason",
        "reference",
        "subscription",
        "type",
      ]),
      amount: decodeInteger(json["amount"], path, "amount"),
      appliesTo:
        json["applies_to"] != null
          ? AppliesToSerializer.parse(json["applies_to"], decodePath(path, "applies_to"))
          : undefined,
      cost:
        json["cost"] != null
          ? CostInputSerializer.parse(json["cost"], decodePath(path, "cost"))
          : json["cost"],
      creditUnit:
        json["credit_unit"] != null
          ? decodeString(json["credit_unit"], path, "credit_unit")
          : json["credit_unit"],
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : json["currency"],
      expiresAt:
        json["expires_at"] != null
          ? decodeDateTime(json["expires_at"], path, "expires_at")
          : json["expires_at"],
      priority:
        json["priority"] != null
          ? decodeInteger(json["priority"], path, "priority")
          : json["priority"],
      products:
        json["products"] != null
          ? decodeList(
              json["products"],
              path,
              "products",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : json["products"],
      reason:
        json["reason"] != null
          ? decodeString(json["reason"], path, "reason")
          : json["reason"],
      reference:
        json["reference"] != null
          ? decodeString(json["reference"], path, "reference")
          : json["reference"],
      subscription:
        json["subscription"] != null
          ? decodeString(json["subscription"], path, "subscription")
          : json["subscription"],
      type: GrantTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: CreateCreditGrant): any {
    return {
      ...extraProperties(value, [
        "amount",
        "appliesTo",
        "cost",
        "creditUnit",
        "currency",
        "expiresAt",
        "priority",
        "products",
        "reason",
        "reference",
        "subscription",
        "type",
      ]),
      amount: value.amount,
      applies_to:
        value.appliesTo != null
          ? AppliesToSerializer.serialize(value.appliesTo)
          : undefined,
      cost: value.cost != null ? CostInputSerializer.serialize(value.cost) : value.cost,
      credit_unit: value.creditUnit,
      currency: value.currency,
      expires_at: value.expiresAt,
      priority: value.priority,
      products: value.products,
      reason: value.reason,
      reference: value.reference,
      subscription: value.subscription,
      type: GrantTypeSerializer.serialize(value.type),
    };
  },
};
