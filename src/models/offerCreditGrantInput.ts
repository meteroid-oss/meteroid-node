// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type CreditScope, CreditScopeSerializer } from "./creditScope.js";
import {
  type OfferGrantWindowInput,
  OfferGrantWindowInputSerializer,
} from "./offerGrantWindowInput.js";
/** Promotional credit for the window, as written. */
export interface OfferCreditGrantInput {
  /** Positive, in the major unit of `currency`. */
  amountDecimal: string;
  /** ISO 4217. */
  currency: string;
  /** `customer` when left out. */
  scope?: CreditScope | null | undefined;
  /** `credit`: names this variant of `OfferGrantInput`. */
  type: "credit";
  window: OfferGrantWindowInput;
}

/** Converts `OfferCreditGrantInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferCreditGrantInputSerializer = {
  parse(json: any, path = "$"): OfferCreditGrantInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount_decimal", "currency", "scope", "type", "window"]),
      amountDecimal: decodeString(json["amount_decimal"], path, "amount_decimal"),
      currency: decodeString(json["currency"], path, "currency"),
      scope:
        json["scope"] != null
          ? CreditScopeSerializer.parse(json["scope"], decodePath(path, "scope"))
          : json["scope"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "credit")
          : "credit",
      window: OfferGrantWindowInputSerializer.parse(
        json["window"],
        decodePath(path, "window")
      ),
    };
  },

  serialize(value: OfferCreditGrantInput): any {
    return {
      ...extraProperties(value, ["amountDecimal", "currency", "scope", "type", "window"]),
      amount_decimal: value.amountDecimal,
      currency: value.currency,
      scope:
        value.scope != null ? CreditScopeSerializer.serialize(value.scope) : value.scope,
      type: value.type ?? "credit",
      window: OfferGrantWindowInputSerializer.serialize(value.window),
    };
  },
};
