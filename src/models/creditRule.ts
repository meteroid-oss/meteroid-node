// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type AtZero, AtZeroSerializer } from "./atZero.js";
/**
 * The rule in effect for usage priced in one credit unit: the version's own, or the one a feature
 * counted from the unit sets with its `at_limit` (`allow_and_bill` keeps the version's cap on
 * the unit). A customer's wallet can override it.
 */
export interface CreditRule {
  /** What the usage does once the credit runs out. */
  atZero: AtZero;
  /**
   * `allow_and_bill` only: credits invoiced past zero per billing period, then refused;
   * absent: no cap.
   */
  cap?: string | undefined;
  /** The credit unit, by code. */
  creditUnit: string;
  /** The feature counted from the unit that sets the rule, by code; absent: the version's own. */
  setBy?: string | undefined;
}

/** Converts `CreditRule` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditRuleSerializer = {
  parse(json: any, path = "$"): CreditRule {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["at_zero", "cap", "credit_unit", "set_by"]),
      atZero: AtZeroSerializer.parse(json["at_zero"], decodePath(path, "at_zero")),
      cap: json["cap"] != null ? decodeString(json["cap"], path, "cap") : undefined,
      creditUnit: decodeString(json["credit_unit"], path, "credit_unit"),
      setBy:
        json["set_by"] != null ? decodeString(json["set_by"], path, "set_by") : undefined,
    };
  },

  serialize(value: CreditRule): any {
    return {
      ...extraProperties(value, ["atZero", "cap", "creditUnit", "setBy"]),
      at_zero: AtZeroSerializer.serialize(value.atZero),
      cap: value.cap,
      credit_unit: value.creditUnit,
      set_by: value.setBy,
    };
  },
};
