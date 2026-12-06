// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CreditScope, CreditScopeSerializer } from "./creditScope.js";

export interface PhaseCredit {
  /** In the major unit of `currency`, as a decimal string. */
  amountDecimal: string;
  currency: string;
  months?: number | undefined;
  scope: CreditScope;
  /** `credit`: names this variant of `PhasePromotion`. */
  type: "credit";
}

/** Converts `PhaseCredit` values from (`parse`) and to (`serialize`) their JSON form. */
export const PhaseCreditSerializer = {
  parse(json: any, path = "$"): PhaseCredit {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount_decimal", "currency", "months", "scope", "type"]),
      amountDecimal: decodeString(json["amount_decimal"], path, "amount_decimal"),
      currency: decodeString(json["currency"], path, "currency"),
      months:
        json["months"] != null
          ? decodeInteger(json["months"], path, "months")
          : undefined,
      scope: CreditScopeSerializer.parse(json["scope"], decodePath(path, "scope")),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "credit")
          : "credit",
    };
  },

  serialize(value: PhaseCredit): any {
    return {
      ...extraProperties(value, ["amountDecimal", "currency", "months", "scope", "type"]),
      amount_decimal: value.amountDecimal,
      currency: value.currency,
      months: value.months,
      scope: CreditScopeSerializer.serialize(value.scope),
      type: value.type ?? "credit",
    };
  },
};
