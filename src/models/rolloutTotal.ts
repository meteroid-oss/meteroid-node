// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** The monthly recurring amounts of the subscriptions that move, in one currency. */
export interface RolloutTotal {
  afterMonthlyAmount: number;
  /** In minor units, coupons taken off and usage aside. */
  beforeMonthlyAmount: number;
  currency: string;
  subscriptions: number;
}

/** Converts `RolloutTotal` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutTotalSerializer = {
  parse(json: any, path = "$"): RolloutTotal {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "after_monthly_amount",
        "before_monthly_amount",
        "currency",
        "subscriptions",
      ]),
      afterMonthlyAmount: decodeInteger(
        json["after_monthly_amount"],
        path,
        "after_monthly_amount"
      ),
      beforeMonthlyAmount: decodeInteger(
        json["before_monthly_amount"],
        path,
        "before_monthly_amount"
      ),
      currency: decodeString(json["currency"], path, "currency"),
      subscriptions: decodeInteger(json["subscriptions"], path, "subscriptions"),
    };
  },

  serialize(value: RolloutTotal): any {
    return {
      ...extraProperties(value, [
        "afterMonthlyAmount",
        "beforeMonthlyAmount",
        "currency",
        "subscriptions",
      ]),
      after_monthly_amount: value.afterMonthlyAmount,
      before_monthly_amount: value.beforeMonthlyAmount,
      currency: value.currency,
      subscriptions: value.subscriptions,
    };
  },
};
