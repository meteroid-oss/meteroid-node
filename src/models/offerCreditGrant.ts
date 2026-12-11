// this file is @generated
import { extraProperties } from "../json.js";
import { decodeMap, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CreditScope, CreditScopeSerializer } from "./creditScope.js";
import { type OfferGrantId, OfferGrantIdSerializer } from "./offerGrantId.js";
import { type OfferGrantWindow, OfferGrantWindowSerializer } from "./offerGrantWindow.js";
/** Promotional credit, spendable for the window. */
export interface OfferCreditGrant {
  /** In the major unit of `currency`. */
  amountDecimal: string;
  /** The amount in other currencies, by ISO 4217 code: a subscription in a currency with no amount is not given it. */
  amountsDecimal?: { [key: string]: string } | undefined;
  /**
   * ISO 4217. A subscription in a currency with no amount is not given it when the offer is
   * its plan's asked by default, and refused it when the offer is named or given by a code.
   */
  currency: string;
  id: OfferGrantId;
  scope: CreditScope;
  /** `credit`: names this variant of `OfferGrant`. */
  type: "credit";
  window: OfferGrantWindow;
}

/** Converts `OfferCreditGrant` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferCreditGrantSerializer = {
  parse(json: any, path = "$"): OfferCreditGrant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount_decimal",
        "amounts_decimal",
        "currency",
        "id",
        "scope",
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
      currency: decodeString(json["currency"], path, "currency"),
      id: OfferGrantIdSerializer.parse(json["id"], decodePath(path, "id")),
      scope: CreditScopeSerializer.parse(json["scope"], decodePath(path, "scope")),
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

  serialize(value: OfferCreditGrant): any {
    return {
      ...extraProperties(value, [
        "amountDecimal",
        "amountsDecimal",
        "currency",
        "id",
        "scope",
        "type",
        "window",
      ]),
      amount_decimal: value.amountDecimal,
      amounts_decimal: value.amountsDecimal,
      currency: value.currency,
      id: OfferGrantIdSerializer.serialize(value.id),
      scope: CreditScopeSerializer.serialize(value.scope),
      type: value.type ?? "credit",
      window: OfferGrantWindowSerializer.serialize(value.window),
    };
  },
};
