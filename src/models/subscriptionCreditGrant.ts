// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CreditGrantId, CreditGrantIdSerializer } from "./creditGrantId.js";
import { type CreditScope, CreditScopeSerializer } from "./creditScope.js";
import { type GrantDates, GrantDatesSerializer } from "./grantDates.js";
import { type OfferGrantId, OfferGrantIdSerializer } from "./offerGrantId.js";
import { type OfferGrantSource, OfferGrantSourceSerializer } from "./offerGrantSource.js";
import { type OfferGrantWindow, OfferGrantWindowSerializer } from "./offerGrantWindow.js";
import {
  type SubscriptionGrantStatus,
  SubscriptionGrantStatusSerializer,
} from "./subscriptionGrantStatus.js";
/** A credit grant on the subscription. */
export interface SubscriptionCreditGrant {
  /** In the major unit of `currency`. */
  amountDecimal: string;
  /** The amount in other currencies, by ISO 4217 code: a subscription in a currency with no amount is not given it. */
  amountsDecimal?: { [key: string]: string } | undefined;
  appliedAt: Date;
  /** The credit grant funded; null until the subscription starts. */
  creditGrant: CreditGrantId | null;
  /** ISO 4217. */
  currency: string;
  dates: GrantDates;
  /** The offer's grant. */
  id: OfferGrantId;
  scope: CreditScope;
  source: OfferGrantSource;
  status: SubscriptionGrantStatus;
  /** `credit`: names this variant of `SubscriptionGrant`. */
  type: "credit";
  window: OfferGrantWindow;
}

/** Converts `SubscriptionCreditGrant` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionCreditGrantSerializer = {
  parse(json: any, path = "$"): SubscriptionCreditGrant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount_decimal",
        "amounts_decimal",
        "applied_at",
        "credit_grant",
        "currency",
        "dates",
        "id",
        "scope",
        "source",
        "status",
        "type",
        "window",
      ]),
      amountDecimal: decodeString(json["amount_decimal"], path, "amount_decimal"),
      amountsDecimal:
        json["amounts_decimal"] != null
          ? decodeMap(
              json["amounts_decimal"],
              path,
              "amounts_decimal",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : undefined,
      appliedAt: decodeDateTime(json["applied_at"], path, "applied_at"),
      creditGrant:
        json["credit_grant"] != null
          ? CreditGrantIdSerializer.parse(
              json["credit_grant"],
              decodePath(path, "credit_grant")
            )
          : json["credit_grant"],
      currency: decodeString(json["currency"], path, "currency"),
      dates: GrantDatesSerializer.parse(json["dates"], decodePath(path, "dates")),
      id: OfferGrantIdSerializer.parse(json["id"], decodePath(path, "id")),
      scope: CreditScopeSerializer.parse(json["scope"], decodePath(path, "scope")),
      source: OfferGrantSourceSerializer.parse(
        json["source"],
        decodePath(path, "source")
      ),
      status: SubscriptionGrantStatusSerializer.parse(
        json["status"],
        decodePath(path, "status")
      ),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "credit")
          : "credit",
      window: OfferGrantWindowSerializer.parse(
        json["window"],
        decodePath(path, "window")
      ),
    };
  },

  serialize(value: SubscriptionCreditGrant): any {
    return {
      ...extraProperties(value, [
        "amountDecimal",
        "amountsDecimal",
        "appliedAt",
        "creditGrant",
        "currency",
        "dates",
        "id",
        "scope",
        "source",
        "status",
        "type",
        "window",
      ]),
      amount_decimal: value.amountDecimal,
      amounts_decimal: value.amountsDecimal,
      applied_at: value.appliedAt,
      credit_grant:
        value.creditGrant != null
          ? CreditGrantIdSerializer.serialize(value.creditGrant)
          : value.creditGrant,
      currency: value.currency,
      dates: GrantDatesSerializer.serialize(value.dates),
      id: OfferGrantIdSerializer.serialize(value.id),
      scope: CreditScopeSerializer.serialize(value.scope),
      source: OfferGrantSourceSerializer.serialize(value.source),
      status: SubscriptionGrantStatusSerializer.serialize(value.status),
      type: value.type ?? "credit",
      window: OfferGrantWindowSerializer.serialize(value.window),
    };
  },
};
