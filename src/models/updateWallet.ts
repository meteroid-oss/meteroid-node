// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AutoTopUpInput, AutoTopUpInputSerializer } from "./autoTopUpInput.js";
import { type UsageAtZero, UsageAtZeroSerializer } from "./usageAtZero.js";
/**
 * A merge patch of a wallet's settings: a field left out is unchanged. `null` clears the
 * thresholds, turns automatic top-up off (removing its terms) and returns the customer to the
 * unit's list price; an `auto_top_up` object replaces the terms whole.
 */
export interface UpdateWallet {
  /** The terms of its automatic top-up, replaced whole; `null` turns it off and removes them. */
  autoTopUp?: AutoTopUpInput | null | undefined;
  /** Ascending, distinct, non-negative, at most 5. */
  lowBalanceThresholds?: number[] | null | undefined;
  /** Credit unit wallets: a decimal string, in major units of the customer's currency. */
  unitPrice?: string | null | undefined;
  /** What the customer's usage does once the credit runs out. */
  usageAtZero?: UsageAtZero | null | undefined;
}

/** Converts `UpdateWallet` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateWalletSerializer = {
  parse(json: any, path = "$"): UpdateWallet {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "auto_top_up",
        "low_balance_thresholds",
        "unit_price",
        "usage_at_zero",
      ]),
      autoTopUp:
        json["auto_top_up"] != null
          ? AutoTopUpInputSerializer.parse(
              json["auto_top_up"],
              decodePath(path, "auto_top_up")
            )
          : json["auto_top_up"],
      lowBalanceThresholds:
        json["low_balance_thresholds"] != null
          ? decodeList(
              json["low_balance_thresholds"],
              path,
              "low_balance_thresholds",
              (item: any, p: string, i: number) => decodeInteger(item, p, i)
            )
          : json["low_balance_thresholds"],
      unitPrice:
        json["unit_price"] != null
          ? decodeString(json["unit_price"], path, "unit_price")
          : json["unit_price"],
      usageAtZero:
        json["usage_at_zero"] != null
          ? UsageAtZeroSerializer.parse(
              json["usage_at_zero"],
              decodePath(path, "usage_at_zero")
            )
          : json["usage_at_zero"],
    };
  },

  serialize(value: UpdateWallet): any {
    return {
      ...extraProperties(value, [
        "autoTopUp",
        "lowBalanceThresholds",
        "unitPrice",
        "usageAtZero",
      ]),
      auto_top_up:
        value.autoTopUp != null
          ? AutoTopUpInputSerializer.serialize(value.autoTopUp)
          : value.autoTopUp,
      low_balance_thresholds: value.lowBalanceThresholds,
      unit_price: value.unitPrice,
      usage_at_zero:
        value.usageAtZero != null
          ? UsageAtZeroSerializer.serialize(value.usageAtZero)
          : value.usageAtZero,
    };
  },
};
