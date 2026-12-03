// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeDateTime, decodeObject, decodeString } from "../decode.js";
/**
 * A limit counted from a credit balance: the credit in its unit the deciding subscription can
 * spend, as the check read it.
 */
export interface CreditBalanceExplain {
  asOf: Date;
  /**
   * Below 0 once the subscription's usage not invoiced yet exceeds its credit (`live` only);
   * the level's `remaining` never reads below 0.
   */
  balance: string;
  /** The usage not invoiced yet is taken out (Enterprise); else the balance as invoiced. */
  live: boolean;
  /** Absent without a wallet in the unit, which reads 0. */
  walletId?: string | null | undefined;
}

/** Converts `CreditBalanceExplain` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditBalanceExplainSerializer = {
  parse(json: any, path = "$"): CreditBalanceExplain {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["as_of", "balance", "live", "wallet_id"]),
      asOf: decodeDateTime(json["as_of"], path, "as_of"),
      balance: decodeString(json["balance"], path, "balance"),
      live: decodeBoolean(json["live"], path, "live"),
      walletId:
        json["wallet_id"] != null
          ? decodeString(json["wallet_id"], path, "wallet_id")
          : json["wallet_id"],
    };
  },

  serialize(value: CreditBalanceExplain): any {
    return {
      ...extraProperties(value, ["asOf", "balance", "live", "walletId"]),
      as_of: value.asOf,
      balance: value.balance,
      live: value.live,
      wallet_id: value.walletId,
    };
  },
};
