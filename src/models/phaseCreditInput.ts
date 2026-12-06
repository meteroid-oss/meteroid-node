// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CreditScope, CreditScopeSerializer } from "./creditScope.js";

export interface PhaseCreditInput {
  /** Positive, in the major unit of `currency`, as a decimal string. */
  amountDecimal: string;
  /** ISO 4217. */
  currency: string;
  /** How long it is spendable; the whole phase when left out. */
  months?: number | null | undefined;
  /** `customer` when left out. */
  scope?: CreditScope | null | undefined;
  /** `credit`: names this variant of `PhasePromotionInput`. */
  type: "credit";
}

/** Converts `PhaseCreditInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhaseCreditInputSerializer = {
  parse(json: any, path = "$"): PhaseCreditInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount_decimal", "currency", "months", "scope", "type"]),
      amountDecimal: decodeString(json["amount_decimal"], path, "amount_decimal"),
      currency: decodeString(json["currency"], path, "currency"),
      months:
        json["months"] != null
          ? decodeInteger(json["months"], path, "months")
          : json["months"],
      scope:
        json["scope"] != null
          ? CreditScopeSerializer.parse(json["scope"], decodePath(path, "scope"))
          : json["scope"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "credit")
          : "credit",
    };
  },

  serialize(value: PhaseCreditInput): any {
    return {
      ...extraProperties(value, ["amountDecimal", "currency", "months", "scope", "type"]),
      amount_decimal: value.amountDecimal,
      currency: value.currency,
      months: value.months,
      scope:
        value.scope != null ? CreditScopeSerializer.serialize(value.scope) : value.scope,
      type: value.type ?? "credit",
    };
  },
};
