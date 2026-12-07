// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CheckoutSession, CheckoutSessionSerializer } from "./checkoutSession.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import {
  type PaymentTransactionId,
  PaymentTransactionIdSerializer,
} from "./paymentTransactionId.js";
import { type PlanRef, PlanRefSerializer } from "./planRef.js";
import { type ResourceRef, ResourceRefSerializer } from "./resourceRef.js";
/**
 * A self-serve checkout was paid but its subscription could not be created (its resource was
 * sold meanwhile, or is no longer the customer's): the payment is kept as the customer's credit
 * and the session is cancelled.
 */
export interface CheckoutPaymentKeptAsCreditEventData {
  /** Credited to the customer, in minor units of `currency`. */
  amount: number;
  /** The checkout session, cancelled, as `GET /checkout-sessions/{id}` reads it. */
  checkoutSession: CheckoutSession;
  currency: string;
  customer: CustomerRef;
  /** The payment kept as credit. */
  payment: PaymentTransactionId;
  /** The plan the session sold, with its version. */
  plan?: PlanRef | undefined;
  /** Why the subscription was refused. */
  reason: string;
  /** The resource the subscription was for; absent for the whole customer. */
  resource?: ResourceRef | undefined;
}

/** Converts `CheckoutPaymentKeptAsCreditEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const CheckoutPaymentKeptAsCreditEventDataSerializer = {
  parse(json: any, path = "$"): CheckoutPaymentKeptAsCreditEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount",
        "checkout_session",
        "currency",
        "customer",
        "payment",
        "plan",
        "reason",
        "resource",
      ]),
      amount: decodeInteger(json["amount"], path, "amount"),
      checkoutSession: CheckoutSessionSerializer.parse(
        json["checkout_session"],
        decodePath(path, "checkout_session")
      ),
      currency: decodeString(json["currency"], path, "currency"),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      payment: PaymentTransactionIdSerializer.parse(
        json["payment"],
        decodePath(path, "payment")
      ),
      plan:
        json["plan"] != null
          ? PlanRefSerializer.parse(json["plan"], decodePath(path, "plan"))
          : undefined,
      reason: decodeString(json["reason"], path, "reason"),
      resource:
        json["resource"] != null
          ? ResourceRefSerializer.parse(json["resource"], decodePath(path, "resource"))
          : undefined,
    };
  },

  serialize(value: CheckoutPaymentKeptAsCreditEventData): any {
    return {
      ...extraProperties(value, [
        "amount",
        "checkoutSession",
        "currency",
        "customer",
        "payment",
        "plan",
        "reason",
        "resource",
      ]),
      amount: value.amount,
      checkout_session: CheckoutSessionSerializer.serialize(value.checkoutSession),
      currency: value.currency,
      customer: CustomerRefSerializer.serialize(value.customer),
      payment: PaymentTransactionIdSerializer.serialize(value.payment),
      plan: value.plan != null ? PlanRefSerializer.serialize(value.plan) : undefined,
      reason: value.reason,
      resource:
        value.resource != null
          ? ResourceRefSerializer.serialize(value.resource)
          : undefined,
    };
  },
};
