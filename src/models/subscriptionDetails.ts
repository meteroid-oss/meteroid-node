// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import {
  type AppliedCouponDetailed,
  AppliedCouponDetailedSerializer,
} from "./appliedCouponDetailed.js";
import {
  type BillingPeriodEnum,
  BillingPeriodEnumSerializer,
} from "./billingPeriodEnum.js";
import { type Currency, CurrencySerializer } from "./currency.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
import { type Entitlement, EntitlementSerializer } from "./entitlement.js";
import {
  type MinimumCommitment,
  MinimumCommitmentSerializer,
} from "./minimumCommitment.js";
import {
  type PaymentMethodsConfig,
  PaymentMethodsConfigSerializer,
} from "./paymentMethodsConfig.js";
import {
  type PendingScheduledEvent,
  PendingScheduledEventSerializer,
} from "./pendingScheduledEvent.js";
import { type PlanId, PlanIdSerializer } from "./planId.js";
import { type PlanOptionId, PlanOptionIdSerializer } from "./planOptionId.js";
import { type PlanVersionId, PlanVersionIdSerializer } from "./planVersionId.js";
import { type ResourceId, ResourceIdSerializer } from "./resourceId.js";
import {
  type SubscriptionAddOn,
  SubscriptionAddOnSerializer,
} from "./subscriptionAddOn.js";
import {
  type SubscriptionComponent,
  SubscriptionComponentSerializer,
} from "./subscriptionComponent.js";
import { type SubscriptionId, SubscriptionIdSerializer } from "./subscriptionId.js";
import {
  type SubscriptionStatusEnum,
  SubscriptionStatusEnumSerializer,
} from "./subscriptionStatusEnum.js";
import { type UsageFilter, UsageFilterSerializer } from "./usageFilter.js";

export interface SubscriptionDetails {
  /** When the subscription was activated (first payment or activation condition met) */
  activatedAt?: Date | null | undefined;
  addOns: SubscriptionAddOn[];
  appliedCoupons: AppliedCouponDetailed[];
  autoAdvanceInvoices: boolean;
  billingDayAnchor: number;
  /** When billing started (after any trial period) */
  billingStartDate?: string | null | undefined;
  chargeAutomatically: boolean;
  checkoutUrl?: string | null | undefined;
  components: SubscriptionComponent[];
  /** When the subscription was created */
  createdAt: Date;
  currency: Currency | (string & {});
  /** Current billing period end date */
  currentPeriodEnd?: string | null | undefined;
  /** Current billing period start date */
  currentPeriodStart: string;
  /** User-defined custom property values, keyed by definition `key`. */
  customProperties: unknown;
  customerAlias?: string | null | undefined;
  customerId: CustomerId;
  customerName: string;
  /** When the subscription ends (if set) */
  endDate?: string | null | undefined;
  entitlements?: Entitlement[] | undefined;
  id: SubscriptionId;
  /** Default memo for invoices */
  invoiceMemo?: string | null | undefined;
  /**
   * With `metric_not_attributed`: the codes of the metrics it prices that are not attributed
   * to its resource's type, so it bills none of their usage.
   */
  metricsNotAttributed?: string[] | undefined;
  /**
   * Materialized minimum-commitment floor on this subscription (plan snapshot or operator
   * override). Read-only here — set it at creation, or change it via a subscription amendment.
   */
  minimumCommitment?: MinimumCommitment | null | undefined;
  /** Monthly recurring revenue in cents */
  mrrCents: number;
  /** Payment terms in days (0 = due on issue) */
  netTerms: number;
  paymentMethodsConfig?: PaymentMethodsConfig | null | undefined;
  /** Changes scheduled to apply later: cancellation, plan change or amendment. */
  pendingEvents?: PendingScheduledEvent[] | undefined;
  /** Billing period (monthly, annual, etc.) */
  period: BillingPeriodEnum | (string & {});
  planId: PlanId;
  planName: string;
  /** The plan option it bought; absent for a subscription made before plan options. */
  planOptionId?: PlanOptionId | null | undefined;
  planVersion: number;
  planVersionId: PlanVersionId;
  purchaseOrder?: string | null | undefined;
  /**
   * The stored resource it is for: it bills the metrics attributed to that resource's type,
   * for the events carrying its key value. Absent for the whole customer.
   */
  resourceId?: ResourceId | null | undefined;
  /**
   * Date the subscription ends at the start of, when a cancellation is scheduled: its first
   * day without service. `end_date` is not affected by a scheduled cancellation.
   */
  scheduledCancellationDate?: string | null | undefined;
  /** When the subscription contract starts (benefits apply from this date) */
  startDate: string;
  status: SubscriptionStatusEnum | (string & {});
  /** The subscription's prices are quoted tax-included (snapshotted from its plan version). */
  taxInclusive: boolean;
  /** Trial duration in days */
  trialDuration?: number | null | undefined;
  /**
   * Deprecated, use `resource_id`: the resource as a filter, when its type has a single key
   * (the key as `property`, its key value as `value`).
   */
  usageFilter?: UsageFilter | null | undefined;
  /**
   * Deprecated: with `usage_filter`, the start date.
   *
   * @deprecated
   */
  usageFilterEffectiveFrom?: Date | null | undefined;
  /**
   * What it is sold with as it stands, worth showing: `plan_sold_for_mismatch` (the plan is
   * sold for another target), `metric_not_attributed` (its resource never bills some metrics
   * it prices, listed in `metrics_not_attributed`).
   */
  warnings?: string[] | undefined;
}

/** Converts `SubscriptionDetails` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionDetailsSerializer = {
  parse(json: any, path = "$"): SubscriptionDetails {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "activated_at",
        "add_ons",
        "applied_coupons",
        "auto_advance_invoices",
        "billing_day_anchor",
        "billing_start_date",
        "charge_automatically",
        "checkout_url",
        "components",
        "created_at",
        "currency",
        "current_period_end",
        "current_period_start",
        "custom_properties",
        "customer_alias",
        "customer_id",
        "customer_name",
        "end_date",
        "entitlements",
        "id",
        "invoice_memo",
        "metrics_not_attributed",
        "minimum_commitment",
        "mrr_cents",
        "net_terms",
        "payment_methods_config",
        "pending_events",
        "period",
        "plan_id",
        "plan_name",
        "plan_option_id",
        "plan_version",
        "plan_version_id",
        "purchase_order",
        "resource_id",
        "scheduled_cancellation_date",
        "start_date",
        "status",
        "tax_inclusive",
        "trial_duration",
        "usage_filter",
        "usage_filter_effective_from",
        "warnings",
      ]),
      activatedAt:
        json["activated_at"] != null
          ? decodeDateTime(json["activated_at"], path, "activated_at")
          : json["activated_at"],
      addOns: decodeList(
        json["add_ons"],
        path,
        "add_ons",
        (item: any, p: string, i: number) =>
          SubscriptionAddOnSerializer.parse(item, decodePath(p, i))
      ),
      appliedCoupons: decodeList(
        json["applied_coupons"],
        path,
        "applied_coupons",
        (item: any, p: string, i: number) =>
          AppliedCouponDetailedSerializer.parse(item, decodePath(p, i))
      ),
      autoAdvanceInvoices: decodeBoolean(
        json["auto_advance_invoices"],
        path,
        "auto_advance_invoices"
      ),
      billingDayAnchor: decodeInteger(
        json["billing_day_anchor"],
        path,
        "billing_day_anchor"
      ),
      billingStartDate:
        json["billing_start_date"] != null
          ? decodeString(json["billing_start_date"], path, "billing_start_date")
          : json["billing_start_date"],
      chargeAutomatically: decodeBoolean(
        json["charge_automatically"],
        path,
        "charge_automatically"
      ),
      checkoutUrl:
        json["checkout_url"] != null
          ? decodeString(json["checkout_url"], path, "checkout_url")
          : json["checkout_url"],
      components: decodeList(
        json["components"],
        path,
        "components",
        (item: any, p: string, i: number) =>
          SubscriptionComponentSerializer.parse(item, decodePath(p, i))
      ),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      currency: CurrencySerializer.parse(json["currency"], decodePath(path, "currency")),
      currentPeriodEnd:
        json["current_period_end"] != null
          ? decodeString(json["current_period_end"], path, "current_period_end")
          : json["current_period_end"],
      currentPeriodStart: decodeString(
        json["current_period_start"],
        path,
        "current_period_start"
      ),
      customProperties: json["custom_properties"],
      customerAlias:
        json["customer_alias"] != null
          ? decodeString(json["customer_alias"], path, "customer_alias")
          : json["customer_alias"],
      customerId: CustomerIdSerializer.parse(
        json["customer_id"],
        decodePath(path, "customer_id")
      ),
      customerName: decodeString(json["customer_name"], path, "customer_name"),
      endDate:
        json["end_date"] != null
          ? decodeString(json["end_date"], path, "end_date")
          : json["end_date"],
      entitlements:
        json["entitlements"] != null
          ? decodeList(
              json["entitlements"],
              path,
              "entitlements",
              (item: any, p: string, i: number) =>
                EntitlementSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      id: SubscriptionIdSerializer.parse(json["id"], decodePath(path, "id")),
      invoiceMemo:
        json["invoice_memo"] != null
          ? decodeString(json["invoice_memo"], path, "invoice_memo")
          : json["invoice_memo"],
      metricsNotAttributed:
        json["metrics_not_attributed"] != null
          ? decodeList(
              json["metrics_not_attributed"],
              path,
              "metrics_not_attributed",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      minimumCommitment:
        json["minimum_commitment"] != null
          ? MinimumCommitmentSerializer.parse(
              json["minimum_commitment"],
              decodePath(path, "minimum_commitment")
            )
          : json["minimum_commitment"],
      mrrCents: decodeInteger(json["mrr_cents"], path, "mrr_cents"),
      netTerms: decodeInteger(json["net_terms"], path, "net_terms"),
      paymentMethodsConfig:
        json["payment_methods_config"] != null
          ? PaymentMethodsConfigSerializer.parse(
              json["payment_methods_config"],
              decodePath(path, "payment_methods_config")
            )
          : json["payment_methods_config"],
      pendingEvents:
        json["pending_events"] != null
          ? decodeList(
              json["pending_events"],
              path,
              "pending_events",
              (item: any, p: string, i: number) =>
                PendingScheduledEventSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      period: BillingPeriodEnumSerializer.parse(
        json["period"],
        decodePath(path, "period")
      ),
      planId: PlanIdSerializer.parse(json["plan_id"], decodePath(path, "plan_id")),
      planName: decodeString(json["plan_name"], path, "plan_name"),
      planOptionId:
        json["plan_option_id"] != null
          ? PlanOptionIdSerializer.parse(
              json["plan_option_id"],
              decodePath(path, "plan_option_id")
            )
          : json["plan_option_id"],
      planVersion: decodeInteger(json["plan_version"], path, "plan_version"),
      planVersionId: PlanVersionIdSerializer.parse(
        json["plan_version_id"],
        decodePath(path, "plan_version_id")
      ),
      purchaseOrder:
        json["purchase_order"] != null
          ? decodeString(json["purchase_order"], path, "purchase_order")
          : json["purchase_order"],
      resourceId:
        json["resource_id"] != null
          ? ResourceIdSerializer.parse(
              json["resource_id"],
              decodePath(path, "resource_id")
            )
          : json["resource_id"],
      scheduledCancellationDate:
        json["scheduled_cancellation_date"] != null
          ? decodeString(
              json["scheduled_cancellation_date"],
              path,
              "scheduled_cancellation_date"
            )
          : json["scheduled_cancellation_date"],
      startDate: decodeString(json["start_date"], path, "start_date"),
      status: SubscriptionStatusEnumSerializer.parse(
        json["status"],
        decodePath(path, "status")
      ),
      taxInclusive: decodeBoolean(json["tax_inclusive"], path, "tax_inclusive"),
      trialDuration:
        json["trial_duration"] != null
          ? decodeInteger(json["trial_duration"], path, "trial_duration")
          : json["trial_duration"],
      usageFilter:
        json["usage_filter"] != null
          ? UsageFilterSerializer.parse(
              json["usage_filter"],
              decodePath(path, "usage_filter")
            )
          : json["usage_filter"],
      usageFilterEffectiveFrom:
        json["usage_filter_effective_from"] != null
          ? decodeDateTime(
              json["usage_filter_effective_from"],
              path,
              "usage_filter_effective_from"
            )
          : json["usage_filter_effective_from"],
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

  serialize(value: SubscriptionDetails): any {
    return {
      ...extraProperties(value, [
        "activatedAt",
        "addOns",
        "appliedCoupons",
        "autoAdvanceInvoices",
        "billingDayAnchor",
        "billingStartDate",
        "chargeAutomatically",
        "checkoutUrl",
        "components",
        "createdAt",
        "currency",
        "currentPeriodEnd",
        "currentPeriodStart",
        "customProperties",
        "customerAlias",
        "customerId",
        "customerName",
        "endDate",
        "entitlements",
        "id",
        "invoiceMemo",
        "metricsNotAttributed",
        "minimumCommitment",
        "mrrCents",
        "netTerms",
        "paymentMethodsConfig",
        "pendingEvents",
        "period",
        "planId",
        "planName",
        "planOptionId",
        "planVersion",
        "planVersionId",
        "purchaseOrder",
        "resourceId",
        "scheduledCancellationDate",
        "startDate",
        "status",
        "taxInclusive",
        "trialDuration",
        "usageFilter",
        "usageFilterEffectiveFrom",
        "warnings",
      ]),
      activated_at: value.activatedAt,
      add_ons: value.addOns.map((item: any) =>
        SubscriptionAddOnSerializer.serialize(item)
      ),
      applied_coupons: value.appliedCoupons.map((item: any) =>
        AppliedCouponDetailedSerializer.serialize(item)
      ),
      auto_advance_invoices: value.autoAdvanceInvoices,
      billing_day_anchor: value.billingDayAnchor,
      billing_start_date: value.billingStartDate,
      charge_automatically: value.chargeAutomatically,
      checkout_url: value.checkoutUrl,
      components: value.components.map((item: any) =>
        SubscriptionComponentSerializer.serialize(item)
      ),
      created_at: value.createdAt,
      currency: CurrencySerializer.serialize(value.currency),
      current_period_end: value.currentPeriodEnd,
      current_period_start: value.currentPeriodStart,
      custom_properties: value.customProperties,
      customer_alias: value.customerAlias,
      customer_id: CustomerIdSerializer.serialize(value.customerId),
      customer_name: value.customerName,
      end_date: value.endDate,
      entitlements:
        value.entitlements != null
          ? value.entitlements.map((item: any) => EntitlementSerializer.serialize(item))
          : undefined,
      id: SubscriptionIdSerializer.serialize(value.id),
      invoice_memo: value.invoiceMemo,
      metrics_not_attributed: value.metricsNotAttributed,
      minimum_commitment:
        value.minimumCommitment != null
          ? MinimumCommitmentSerializer.serialize(value.minimumCommitment)
          : value.minimumCommitment,
      mrr_cents: value.mrrCents,
      net_terms: value.netTerms,
      payment_methods_config:
        value.paymentMethodsConfig != null
          ? PaymentMethodsConfigSerializer.serialize(value.paymentMethodsConfig)
          : value.paymentMethodsConfig,
      pending_events:
        value.pendingEvents != null
          ? value.pendingEvents.map((item: any) =>
              PendingScheduledEventSerializer.serialize(item)
            )
          : undefined,
      period: BillingPeriodEnumSerializer.serialize(value.period),
      plan_id: PlanIdSerializer.serialize(value.planId),
      plan_name: value.planName,
      plan_option_id:
        value.planOptionId != null
          ? PlanOptionIdSerializer.serialize(value.planOptionId)
          : value.planOptionId,
      plan_version: value.planVersion,
      plan_version_id: PlanVersionIdSerializer.serialize(value.planVersionId),
      purchase_order: value.purchaseOrder,
      resource_id:
        value.resourceId != null
          ? ResourceIdSerializer.serialize(value.resourceId)
          : value.resourceId,
      scheduled_cancellation_date: value.scheduledCancellationDate,
      start_date: value.startDate,
      status: SubscriptionStatusEnumSerializer.serialize(value.status),
      tax_inclusive: value.taxInclusive,
      trial_duration: value.trialDuration,
      usage_filter:
        value.usageFilter != null
          ? UsageFilterSerializer.serialize(value.usageFilter)
          : value.usageFilter,
      usage_filter_effective_from: value.usageFilterEffectiveFrom,
      warnings: value.warnings,
    };
  },
};
