// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AfterTrial, AfterTrialSerializer } from "./afterTrial.js";
import { type CheckoutAddOn, CheckoutAddOnSerializer } from "./checkoutAddOn.js";
import {
  type CheckoutInvoicing,
  CheckoutInvoicingSerializer,
} from "./checkoutInvoicing.js";
import { type CheckoutKind, CheckoutKindSerializer } from "./checkoutKind.js";
import {
  type CheckoutSessionId,
  CheckoutSessionIdSerializer,
} from "./checkoutSessionId.js";
import { type CheckoutStatus, CheckoutStatusSerializer } from "./checkoutStatus.js";
import { type CouponRef, CouponRefSerializer } from "./couponRef.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type PlanRef, PlanRefSerializer } from "./planRef.js";
import { type ResourceRef, ResourceRefSerializer } from "./resourceRef.js";
import {
  type SubscriptionOfferInput,
  SubscriptionOfferInputSerializer,
} from "./subscriptionOfferInput.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
import {
  type SubscriptionTrialInput,
  SubscriptionTrialInputSerializer,
} from "./subscriptionTrialInput.js";
/**
 * A hosted checkout: the customer pays on `url`, which creates (or changes) the subscription.
 * The quantities, levels and charges asked are the page's and the subscription's, not read back
 * here; a list item carries no `url` (read it on the session).
 */
export interface CheckoutSession {
  /** The add-ons bought with it. */
  addOns: CheckoutAddOn[];
  /**
   * What the subscription bills each period once its trial ends; read on a single session
   * with a trial.
   */
  afterTrial?: AfterTrial | undefined;
  /** The day of the month periods start on; the start date's when absent. */
  billingDayAnchor?: number | undefined;
  /** Where the customer may leave to without paying. */
  cancelUrl?: string | undefined;
  /** When it was paid. */
  completedAt?: Date | undefined;
  /** A coupon deleted since the session was created is left out. */
  coupons: CouponRef[];
  /** When it was created. */
  createdAt: Date;
  /** The customer checking out. */
  customer: CustomerRef;
  /** The day the subscription stops renewing; it renews until cancelled when absent. */
  endDate?: string | undefined;
  /** Absent: it never expires. */
  expiresAt?: Date | undefined;
  /** The session's id. */
  id: CheckoutSessionId;
  /** The invoicing terms of the subscription it creates. */
  invoicing: CheckoutInvoicing;
  /** The integrator's own key-value data, as sent. */
  metadata?: { [key: string]: unknown } | undefined;
  /**
   * With `metric_not_attributed`: the codes of the metrics it prices that are not attributed
   * to its resource's type, so its subscription would bill none of their usage.
   */
  metricsNotAttributed?: string[] | undefined;
  /**
   * What the subscription it creates is given beside its plan, as asked; absent when left out
   * (the plan's start offer, nothing when the customer already had it).
   */
  offer?: SubscriptionOfferInput | undefined;
  /** The plan bought, with its version and option. */
  plan: PlanRef;
  /** The resource the subscription is for; none: the whole customer. */
  resource?: ResourceRef | undefined;
  /** When billing starts; the day it is paid when absent. */
  startDate?: string | undefined;
  /** Where it stands. */
  status: CheckoutStatus;
  /** The subscription created (or changed) by the checkout. */
  subscription?: SubscriptionRef | undefined;
  /** Where the customer is sent once paid, `checkout_session_id` appended. */
  successUrl?: string | undefined;
  /**
   * The trial the subscription it creates asks for, as sent, its plans by code; absent when
   * left out (the chosen offer's).
   */
  trial?: SubscriptionTrialInput | undefined;
  /** What it buys. */
  type: CheckoutKind;
  /** The hosted page, while the customer can pay. */
  url?: string | undefined;
  /**
   * On creation, what its subscription would be accepted with: `plan_sold_for_mismatch` (the
   * plan is sold for another target), `metric_not_attributed` (its resource would never bill
   * some metrics it prices).
   */
  warnings?: string[] | undefined;
}

/** Converts `CheckoutSession` values from (`parse`) and to (`serialize`) their JSON form. */
export const CheckoutSessionSerializer = {
  parse(json: any, path = "$"): CheckoutSession {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_ons",
        "after_trial",
        "billing_day_anchor",
        "cancel_url",
        "completed_at",
        "coupons",
        "created_at",
        "customer",
        "end_date",
        "expires_at",
        "id",
        "invoicing",
        "metadata",
        "metrics_not_attributed",
        "offer",
        "plan",
        "resource",
        "start_date",
        "status",
        "subscription",
        "success_url",
        "trial",
        "type",
        "url",
        "warnings",
      ]),
      addOns: decodeList(
        json["add_ons"],
        path,
        "add_ons",
        (item: any, p: string, i: number) =>
          CheckoutAddOnSerializer.parse(item, decodePath(p, i))
      ),
      afterTrial:
        json["after_trial"] != null
          ? AfterTrialSerializer.parse(
              json["after_trial"],
              decodePath(path, "after_trial")
            )
          : undefined,
      billingDayAnchor:
        json["billing_day_anchor"] != null
          ? decodeInteger(json["billing_day_anchor"], path, "billing_day_anchor")
          : undefined,
      cancelUrl:
        json["cancel_url"] != null
          ? decodeString(json["cancel_url"], path, "cancel_url")
          : undefined,
      completedAt:
        json["completed_at"] != null
          ? decodeDateTime(json["completed_at"], path, "completed_at")
          : undefined,
      coupons: decodeList(
        json["coupons"],
        path,
        "coupons",
        (item: any, p: string, i: number) =>
          CouponRefSerializer.parse(item, decodePath(p, i))
      ),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      endDate:
        json["end_date"] != null
          ? decodeString(json["end_date"], path, "end_date")
          : undefined,
      expiresAt:
        json["expires_at"] != null
          ? decodeDateTime(json["expires_at"], path, "expires_at")
          : undefined,
      id: CheckoutSessionIdSerializer.parse(json["id"], decodePath(path, "id")),
      invoicing: CheckoutInvoicingSerializer.parse(
        json["invoicing"],
        decodePath(path, "invoicing")
      ),
      metadata:
        json["metadata"] != null
          ? decodeMap(json["metadata"], path, "metadata", (entry: any) => entry)
          : undefined,
      metricsNotAttributed:
        json["metrics_not_attributed"] != null
          ? decodeList(
              json["metrics_not_attributed"],
              path,
              "metrics_not_attributed",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      offer:
        json["offer"] != null
          ? SubscriptionOfferInputSerializer.parse(
              json["offer"],
              decodePath(path, "offer")
            )
          : undefined,
      plan: PlanRefSerializer.parse(json["plan"], decodePath(path, "plan")),
      resource:
        json["resource"] != null
          ? ResourceRefSerializer.parse(json["resource"], decodePath(path, "resource"))
          : undefined,
      startDate:
        json["start_date"] != null
          ? decodeString(json["start_date"], path, "start_date")
          : undefined,
      status: CheckoutStatusSerializer.parse(json["status"], decodePath(path, "status")),
      subscription:
        json["subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["subscription"],
              decodePath(path, "subscription")
            )
          : undefined,
      successUrl:
        json["success_url"] != null
          ? decodeString(json["success_url"], path, "success_url")
          : undefined,
      trial:
        json["trial"] != null
          ? SubscriptionTrialInputSerializer.parse(
              json["trial"],
              decodePath(path, "trial")
            )
          : undefined,
      type: CheckoutKindSerializer.parse(json["type"], decodePath(path, "type")),
      url: json["url"] != null ? decodeString(json["url"], path, "url") : undefined,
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
        "addOns",
        "afterTrial",
        "billingDayAnchor",
        "cancelUrl",
        "completedAt",
        "coupons",
        "createdAt",
        "customer",
        "endDate",
        "expiresAt",
        "id",
        "invoicing",
        "metadata",
        "metricsNotAttributed",
        "offer",
        "plan",
        "resource",
        "startDate",
        "status",
        "subscription",
        "successUrl",
        "trial",
        "type",
        "url",
        "warnings",
      ]),
      add_ons: value.addOns.map((item: any) => CheckoutAddOnSerializer.serialize(item)),
      after_trial:
        value.afterTrial != null
          ? AfterTrialSerializer.serialize(value.afterTrial)
          : undefined,
      billing_day_anchor: value.billingDayAnchor,
      cancel_url: value.cancelUrl,
      completed_at: value.completedAt,
      coupons: value.coupons.map((item: any) => CouponRefSerializer.serialize(item)),
      created_at: value.createdAt,
      customer: CustomerRefSerializer.serialize(value.customer),
      end_date: value.endDate,
      expires_at: value.expiresAt,
      id: CheckoutSessionIdSerializer.serialize(value.id),
      invoicing: CheckoutInvoicingSerializer.serialize(value.invoicing),
      metadata: value.metadata,
      metrics_not_attributed: value.metricsNotAttributed,
      offer:
        value.offer != null
          ? SubscriptionOfferInputSerializer.serialize(value.offer)
          : undefined,
      plan: PlanRefSerializer.serialize(value.plan),
      resource:
        value.resource != null
          ? ResourceRefSerializer.serialize(value.resource)
          : undefined,
      start_date: value.startDate,
      status: CheckoutStatusSerializer.serialize(value.status),
      subscription:
        value.subscription != null
          ? SubscriptionRefSerializer.serialize(value.subscription)
          : undefined,
      success_url: value.successUrl,
      trial:
        value.trial != null
          ? SubscriptionTrialInputSerializer.serialize(value.trial)
          : undefined,
      type: CheckoutKindSerializer.serialize(value.type),
      url: value.url,
      warnings: value.warnings,
    };
  },
};
