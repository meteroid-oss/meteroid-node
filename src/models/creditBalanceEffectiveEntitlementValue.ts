// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodeString } from "../decode.js";
/** A limit counted from a credit balance: whether it may draw on the balance, and what is left. */
export interface CreditBalanceEffectiveEntitlementValue {
  enabled: boolean;
  /** The credit in the feature's unit the deciding subscription can spend, never below 0. */
  remaining?: string | null | undefined;
  type: "CREDIT_BALANCE";
}

/** Converts `CreditBalanceEffectiveEntitlementValue` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditBalanceEffectiveEntitlementValueSerializer = {
  parse(json: any, path = "$"): CreditBalanceEffectiveEntitlementValue {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["enabled", "remaining", "type"]),
      enabled: decodeBoolean(json["enabled"], path, "enabled"),
      remaining:
        json["remaining"] != null
          ? decodeString(json["remaining"], path, "remaining")
          : json["remaining"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "CREDIT_BALANCE")
          : "CREDIT_BALANCE",
    };
  },

  serialize(value: CreditBalanceEffectiveEntitlementValue): any {
    return {
      ...extraProperties(value, ["enabled", "remaining", "type"]),
      enabled: value.enabled,
      remaining: value.remaining,
      type: value.type ?? "CREDIT_BALANCE",
    };
  },
};
