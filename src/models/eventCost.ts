// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type CreditUnitRef, CreditUnitRefSerializer } from "./creditUnitRef.js";
/**
 * An event's cost at the price in force, unrounded: a decimal string in the currency's (or the
 * credit unit's) major unit.
 */
export interface EventCost {
  /** In the major unit of `currency` or `credit_unit`. */
  amountDecimal: string;
  /** The credit unit, for usage priced in credit. */
  creditUnit?: CreditUnitRef | undefined;
  /** ISO 4217, for a cost in money; absent beside `credit_unit`. */
  currency?: string | undefined;
}

/** Converts `EventCost` values from (`parse`) and to (`serialize`) their JSON form. */
export const EventCostSerializer = {
  parse(json: any, path = "$"): EventCost {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount_decimal", "credit_unit", "currency"]),
      amountDecimal: decodeString(json["amount_decimal"], path, "amount_decimal"),
      creditUnit:
        json["credit_unit"] != null
          ? CreditUnitRefSerializer.parse(
              json["credit_unit"],
              decodePath(path, "credit_unit")
            )
          : undefined,
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : undefined,
    };
  },

  serialize(value: EventCost): any {
    return {
      ...extraProperties(value, ["amountDecimal", "creditUnit", "currency"]),
      amount_decimal: value.amountDecimal,
      credit_unit:
        value.creditUnit != null
          ? CreditUnitRefSerializer.serialize(value.creditUnit)
          : undefined,
      currency: value.currency,
    };
  },
};
