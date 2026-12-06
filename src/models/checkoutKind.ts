// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What the checkout buys: `self_serve` a new subscription, created when it is paid
 * (`POST /checkout-sessions`); `subscription_activation` the activation of a subscription
 * waiting for its checkout; `plan_change` a plan change of a subscription, from the customer
 * portal or a plan change asking `checkout`; `add_on_purchase` an add-on bought for a
 * subscription, from the customer portal.
 */
export const CheckoutKind = {
  SelfServe: "self_serve",
  SubscriptionActivation: "subscription_activation",
  PlanChange: "plan_change",
  AddOnPurchase: "add_on_purchase",
} as const;
export type CheckoutKind =
  | (typeof CheckoutKind)[keyof typeof CheckoutKind]
  | (string & {});

/** Converts `CheckoutKind` values from (`parse`) and to (`serialize`) their JSON form. */
export const CheckoutKindSerializer = {
  parse(json: any, path = "$"): CheckoutKind {
    return decodeString(json, path);
  },

  serialize(value: CheckoutKind): any {
    return value;
  },
};
