// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type CheckoutSessionId,
  CheckoutSessionIdSerializer,
} from "./checkoutSessionId.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
import {
  type PaymentTransactionId,
  PaymentTransactionIdSerializer,
} from "./paymentTransactionId.js";
import { type PlanVersionId, PlanVersionIdSerializer } from "./planVersionId.js";
import { type ResourceId, ResourceIdSerializer } from "./resourceId.js";
/**
 * A self-serve checkout was paid but its subscription could not be created (its resource was
 * sold meanwhile, or is no longer the customer's): the payment is kept as the customer's credit
 * and the checkout is cancelled.
 */
export interface CheckoutPaymentKeptAsCreditEventData {
  /** Credited to the customer, in the currency's minor units. */
  amount: number;
  checkoutSessionId: CheckoutSessionId;
  currency: string;
  customerId: CustomerId;
  /** The payment kept as credit. */
  paymentId: PaymentTransactionId;
  /** The plan version the checkout sold. */
  planVersionId?: PlanVersionId | null | undefined;
  /** Why the subscription was refused. */
  reason: string;
  /** The resource the subscription was for; absent for the whole customer. */
  resourceId?: ResourceId | null | undefined;
}

/** Converts `CheckoutPaymentKeptAsCreditEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const CheckoutPaymentKeptAsCreditEventDataSerializer = {
  parse(json: any, path = "$"): CheckoutPaymentKeptAsCreditEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount",
        "checkout_session_id",
        "currency",
        "customer_id",
        "payment_id",
        "plan_version_id",
        "reason",
        "resource_id",
      ]),
      amount: decodeInteger(json["amount"], path, "amount"),
      checkoutSessionId: CheckoutSessionIdSerializer.parse(
        json["checkout_session_id"],
        decodePath(path, "checkout_session_id")
      ),
      currency: decodeString(json["currency"], path, "currency"),
      customerId: CustomerIdSerializer.parse(
        json["customer_id"],
        decodePath(path, "customer_id")
      ),
      paymentId: PaymentTransactionIdSerializer.parse(
        json["payment_id"],
        decodePath(path, "payment_id")
      ),
      planVersionId:
        json["plan_version_id"] != null
          ? PlanVersionIdSerializer.parse(
              json["plan_version_id"],
              decodePath(path, "plan_version_id")
            )
          : json["plan_version_id"],
      reason: decodeString(json["reason"], path, "reason"),
      resourceId:
        json["resource_id"] != null
          ? ResourceIdSerializer.parse(
              json["resource_id"],
              decodePath(path, "resource_id")
            )
          : json["resource_id"],
    };
  },

  serialize(value: CheckoutPaymentKeptAsCreditEventData): any {
    return {
      ...extraProperties(value, [
        "amount",
        "checkoutSessionId",
        "currency",
        "customerId",
        "paymentId",
        "planVersionId",
        "reason",
        "resourceId",
      ]),
      amount: value.amount,
      checkout_session_id: CheckoutSessionIdSerializer.serialize(value.checkoutSessionId),
      currency: value.currency,
      customer_id: CustomerIdSerializer.serialize(value.customerId),
      payment_id: PaymentTransactionIdSerializer.serialize(value.paymentId),
      plan_version_id:
        value.planVersionId != null
          ? PlanVersionIdSerializer.serialize(value.planVersionId)
          : value.planVersionId,
      reason: value.reason,
      resource_id:
        value.resourceId != null
          ? ResourceIdSerializer.serialize(value.resourceId)
          : value.resourceId,
    };
  },
};
