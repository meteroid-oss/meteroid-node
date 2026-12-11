// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CreditScope, CreditScopeSerializer } from "./creditScope.js";

export interface PhaseCredit {
  /** In the major unit of `currency`, as a decimal string. */
  amountDecimal: string;
  /** The amount in other currencies, by ISO 4217 code: a subscription in a currency with no amount is not given it. */
  amountsDecimal?: { [key: string]: string } | undefined;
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
      ...extraProperties(json, [
        "amount_decimal",
        "amounts_decimal",
        "currency",
        "months",
        "scope",
        "type",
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
      ...extraProperties(value, [
        "amountDecimal",
        "amountsDecimal",
        "currency",
        "months",
        "scope",
        "type",
      ]),
      amount_decimal: value.amountDecimal,
      amounts_decimal: value.amountsDecimal,
      currency: value.currency,
      months: value.months,
      scope: CreditScopeSerializer.serialize(value.scope),
      type: value.type ?? "credit",
    };
  },
};
