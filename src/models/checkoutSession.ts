// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import {
  type CheckoutSessionId,
  CheckoutSessionIdSerializer,
} from "./checkoutSessionId.js";
import {
  type CheckoutSessionStatus,
  CheckoutSessionStatusSerializer,
} from "./checkoutSessionStatus.js";
import { type CheckoutType, CheckoutTypeSerializer } from "./checkoutType.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
import {
  type PaymentMethodsConfig,
  PaymentMethodsConfigSerializer,
} from "./paymentMethodsConfig.js";
import { type PlanVersionId, PlanVersionIdSerializer } from "./planVersionId.js";
import { type SubscriptionId, SubscriptionIdSerializer } from "./subscriptionId.js";

export interface CheckoutSession {
  billingDayAnchor?: number | null | undefined;
  billingStartDate?: string | null | undefined;
  cancelUrl?: string | null | undefined;
  checkoutType: CheckoutType | (string & {});
  checkoutUrl?: string | null | undefined;
  completedAt?: Date | null | undefined;
  couponCode?: string | null | undefined;
  createdAt: Date;
  customerId: CustomerId;
  /** When the session expires. None means the session never expires. */
  expiresAt?: Date | null | undefined;
  id: CheckoutSessionId;
  /**
   * With `metric_not_attributed`: the codes of the metrics it prices that are not attributed
   * to its resource's type, so its subscription would bill none of their usage.
   */
  metricsNotAttributed?: string[] | undefined;
  netTerms?: number | null | undefined;
  /** The alias of the plan option bought. */
  option?: string | null | undefined;
  paymentMethodsConfig?: PaymentMethodsConfig | null | undefined;
  planVersionId: PlanVersionId;
  /** The stored resource the subscription is for; absent for the customer. */
  resourceId?: string | null | undefined;
  status: CheckoutSessionStatus | (string & {});
  subscriptionId?: SubscriptionId | null | undefined;
  successUrl?: string | null | undefined;
  trialDurationDays?: number | null | undefined;
  /**
   * On creation, what its subscription would be accepted with: `plan_sold_for_mismatch` (the
   * plan is sold for another target), `metric_not_attributed` (its resource would never bill
   * some metrics it prices, listed in `metrics_not_attributed`).
   */
  warnings?: string[] | undefined;
}

/** Converts `CheckoutSession` values from (`parse`) and to (`serialize`) their JSON form. */
export const CheckoutSessionSerializer = {
  parse(json: any, path = "$"): CheckoutSession {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "billing_day_anchor",
        "billing_start_date",
        "cancel_url",
        "checkout_type",
        "checkout_url",
        "completed_at",
        "coupon_code",
        "created_at",
        "customer_id",
        "expires_at",
        "id",
        "metrics_not_attributed",
        "net_terms",
        "option",
        "payment_methods_config",
        "plan_version_id",
        "resource_id",
        "status",
        "subscription_id",
        "success_url",
        "trial_duration_days",
        "warnings",
      ]),
      billingDayAnchor:
        json["billing_day_anchor"] != null
          ? decodeInteger(json["billing_day_anchor"], path, "billing_day_anchor")
          : json["billing_day_anchor"],
      billingStartDate:
        json["billing_start_date"] != null
          ? decodeString(json["billing_start_date"], path, "billing_start_date")
          : json["billing_start_date"],
      cancelUrl:
        json["cancel_url"] != null
          ? decodeString(json["cancel_url"], path, "cancel_url")
          : json["cancel_url"],
      checkoutType: CheckoutTypeSerializer.parse(
        json["checkout_type"],
        decodePath(path, "checkout_type")
      ),
      checkoutUrl:
        json["checkout_url"] != null
          ? decodeString(json["checkout_url"], path, "checkout_url")
          : json["checkout_url"],
      completedAt:
        json["completed_at"] != null
          ? decodeDateTime(json["completed_at"], path, "completed_at")
          : json["completed_at"],
      couponCode:
        json["coupon_code"] != null
          ? decodeString(json["coupon_code"], path, "coupon_code")
          : json["coupon_code"],
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      customerId: CustomerIdSerializer.parse(
        json["customer_id"],
        decodePath(path, "customer_id")
      ),
      expiresAt:
        json["expires_at"] != null
          ? decodeDateTime(json["expires_at"], path, "expires_at")
          : json["expires_at"],
      id: CheckoutSessionIdSerializer.parse(json["id"], decodePath(path, "id")),
      metricsNotAttributed:
        json["metrics_not_attributed"] != null
          ? decodeList(
              json["metrics_not_attributed"],
              path,
              "metrics_not_attributed",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      netTerms:
        json["net_terms"] != null
          ? decodeInteger(json["net_terms"], path, "net_terms")
          : json["net_terms"],
      option:
        json["option"] != null
          ? decodeString(json["option"], path, "option")
          : json["option"],
      paymentMethodsConfig:
        json["payment_methods_config"] != null
          ? PaymentMethodsConfigSerializer.parse(
              json["payment_methods_config"],
              decodePath(path, "payment_methods_config")
            )
          : json["payment_methods_config"],
      planVersionId: PlanVersionIdSerializer.parse(
        json["plan_version_id"],
        decodePath(path, "plan_version_id")
      ),
      resourceId:
        json["resource_id"] != null
          ? decodeString(json["resource_id"], path, "resource_id")
          : json["resource_id"],
      status: CheckoutSessionStatusSerializer.parse(
        json["status"],
        decodePath(path, "status")
      ),
      subscriptionId:
        json["subscription_id"] != null
          ? SubscriptionIdSerializer.parse(
              json["subscription_id"],
              decodePath(path, "subscription_id")
            )
          : json["subscription_id"],
      successUrl:
        json["success_url"] != null
          ? decodeString(json["success_url"], path, "success_url")
          : json["success_url"],
      trialDurationDays:
        json["trial_duration_days"] != null
          ? decodeInteger(json["trial_duration_days"], path, "trial_duration_days")
          : json["trial_duration_days"],
      warnings:
        json["warnings"] != null
          ? decodeList(
              json["warnings"],
              path,
              "warnings",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
    };
  },

  serialize(value: CheckoutSession): any {
    return {
      ...extraProperties(value, [
        "billingDayAnchor",
        "billingStartDate",
        "cancelUrl",
        "checkoutType",
        "checkoutUrl",
        "completedAt",
        "couponCode",
        "createdAt",
        "customerId",
        "expiresAt",
        "id",
        "metricsNotAttributed",
        "netTerms",
        "option",
        "paymentMethodsConfig",
        "planVersionId",
        "resourceId",
        "status",
        "subscriptionId",
        "successUrl",
        "trialDurationDays",
        "warnings",
      ]),
      billing_day_anchor: value.billingDayAnchor,
      billing_start_date: value.billingStartDate,
      cancel_url: value.cancelUrl,
      checkout_type: CheckoutTypeSerializer.serialize(value.checkoutType),
      checkout_url: value.checkoutUrl,
      completed_at: value.completedAt,
      coupon_code: value.couponCode,
      created_at: value.createdAt,
      customer_id: CustomerIdSerializer.serialize(value.customerId),
      expires_at: value.expiresAt,
      id: CheckoutSessionIdSerializer.serialize(value.id),
      metrics_not_attributed: value.metricsNotAttributed,
      net_terms: value.netTerms,
      option: value.option,
      payment_methods_config:
        value.paymentMethodsConfig != null
          ? PaymentMethodsConfigSerializer.serialize(value.paymentMethodsConfig)
          : value.paymentMethodsConfig,
      plan_version_id: PlanVersionIdSerializer.serialize(value.planVersionId),
      resource_id: value.resourceId,
      status: CheckoutSessionStatusSerializer.serialize(value.status),
      subscription_id:
        value.subscriptionId != null
          ? SubscriptionIdSerializer.serialize(value.subscriptionId)
          : value.subscriptionId,
      success_url: value.successUrl,
      trial_duration_days: value.trialDurationDays,
      warnings: value.warnings,
    };
  },
};
