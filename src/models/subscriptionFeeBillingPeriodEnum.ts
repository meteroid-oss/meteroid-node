// this file is @generated
import { decodeString } from "../decode.js";

export const SubscriptionFeeBillingPeriodEnum = {
  OneTime: "ONE_TIME",
  Monthly: "MONTHLY",
  Quarterly: "QUARTERLY",
  Semiannual: "SEMIANNUAL",
  Annual: "ANNUAL",
} as const;
export type SubscriptionFeeBillingPeriodEnum =
  (typeof SubscriptionFeeBillingPeriodEnum)[keyof typeof SubscriptionFeeBillingPeriodEnum];

/** Converts `SubscriptionFeeBillingPeriodEnum` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionFeeBillingPeriodEnumSerializer = {
  parse(json: any, path = "$"): SubscriptionFeeBillingPeriodEnum {
    return decodeString(json, path) as SubscriptionFeeBillingPeriodEnum;
  },

  serialize(value: SubscriptionFeeBillingPeriodEnum | (string & {})): any {
    return value;
  },
};
