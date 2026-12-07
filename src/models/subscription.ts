// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import {
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AppliedCoupon, AppliedCouponSerializer } from "./appliedCoupon.js";
import { type Cancellation, CancellationSerializer } from "./cancellation.js";
import { type ContractCharge, ContractChargeSerializer } from "./contractCharge.js";
import { type Entitlement, EntitlementSerializer } from "./entitlement.js";
import { type Minimum, MinimumSerializer } from "./minimum.js";
import { type QuantityState, QuantityStateSerializer } from "./quantityState.js";
import { type ScheduledChange, ScheduledChangeSerializer } from "./scheduledChange.js";
import { type SubscribedAddOn, SubscribedAddOnSerializer } from "./subscribedAddOn.js";
import {
  type SubscriptionCharge,
  SubscriptionChargeSerializer,
} from "./subscriptionCharge.js";
import {
  type SubscriptionCheckout,
  SubscriptionCheckoutSerializer,
} from "./subscriptionCheckout.js";
import {
  type SubscriptionPortal,
  SubscriptionPortalSerializer,
} from "./subscriptionPortal.js";
import {
  type SubscriptionSummary,
  SubscriptionSummarySerializer,
} from "./subscriptionSummary.js";
/** A subscription read whole. */
export interface Subscription extends SubscriptionSummary {
  /** The add-ons it holds. */
  addOns: SubscribedAddOn[];
  /** The cancellation waiting for its date; absent when none is scheduled. */
  cancellation?: Cancellation | undefined;
  /** The charges it bills: its plan's, its add-ons' and those added to it. */
  charges: SubscriptionCharge[];
  /**
   * Answered by `POST /subscriptions` with `activation: on_checkout`: the checkout session
   * the customer pays on, which activates it. Absent otherwise.
   */
  checkoutSession?: SubscriptionCheckout | undefined;
  /**
   * What its contract bills once, apart from its charges: an early-termination fee, a
   * milestone of its payment schedule billed or billed by its ending. Absent when none.
   */
  contractCharges?: ContractCharge[] | undefined;
  /** The codes redeemed on it, oldest first: a code's own discount, or the offer it gives. */
  coupons: AppliedCoupon[];
  /** Its own entitlement rows, the subscription tier (`set` only). */
  entitlementOverrides: Entitlement[];
  /**
   * The level of each usage-levels charge, by product code, as the usage it includes:
   * `{"api": "10000"}`, its free level too (whose charge reads as an allowance, a `usage`
   * charge with `included` and its overage price).
   */
  levels: { [key: string]: string };
  /**
   * With `metric_not_attributed`: the codes of the metrics it prices that are not attributed
   * to its resource's type, so it bills none of their usage.
   */
  metricsNotAttributed: string[];
  /** The floor on what it is billed each period; absent when it has none. */
  minimum?: Minimum | undefined;
  /**
   * How the customer portal treats it: its own portal policy and the actions it sets over the
   * policy it follows.
   */
  portal?: SubscriptionPortal | undefined;
  /** The managed quantities it holds (seats), by code. */
  quantities: { [key: string]: QuantityState };
  /** The changes waiting for their date, soonest first. */
  schedule: ScheduledChange[];
  /**
   * Read whole, what it is sold with as it stands: `plan_sold_for_mismatch` (the plan is sold
   * for another resource type than the subscription's resource, or for the customer),
   * `metric_not_attributed` (its resource never bills some metrics it prices).
   */
  warnings: string[];
}

/** Converts `Subscription` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionSerializer = {
  parse(json: any, path = "$"): Subscription {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_ons",
        "cancellation",
        "charges",
        "checkout_session",
        "contract_charges",
        "coupons",
        "entitlement_overrides",
        "levels",
        "metrics_not_attributed",
        "minimum",
        "portal",
        "quantities",
        "schedule",
        "warnings",
        "activation",
        "billing_day_anchor",
        "cadence",
        "created_at",
        "currency",
        "currency_provisional",
        "current_period",
        "custom_properties",
        "customer",
        "dates",
        "external_id",
        "grants",
        "id",
        "invoicing",
        "mrr",
        "payment_methods",
        "plan",
        "resource",
        "status",
        "tax_inclusive",
        "trial",
        "updated_at",
      ]),
      ...pickProperties(SubscriptionSummarySerializer.parse(json, path), [
        "activation",
        "billingDayAnchor",
        "cadence",
        "createdAt",
        "currency",
        "currencyProvisional",
        "currentPeriod",
        "customProperties",
        "customer",
        "dates",
        "externalId",
        "grants",
        "id",
        "invoicing",
        "mrr",
        "paymentMethods",
        "plan",
        "resource",
        "status",
        "taxInclusive",
        "trial",
        "updatedAt",
      ]),
      addOns: decodeList(
        json["add_ons"],
        path,
        "add_ons",
        (item: any, p: string, i: number) =>
          SubscribedAddOnSerializer.parse(item, decodePath(p, i))
      ),
      cancellation:
        json["cancellation"] != null
          ? CancellationSerializer.parse(
              json["cancellation"],
              decodePath(path, "cancellation")
            )
          : undefined,
      charges: decodeList(
        json["charges"],
        path,
        "charges",
        (item: any, p: string, i: number) =>
          SubscriptionChargeSerializer.parse(item, decodePath(p, i))
      ),
      checkoutSession:
        json["checkout_session"] != null
          ? SubscriptionCheckoutSerializer.parse(
              json["checkout_session"],
              decodePath(path, "checkout_session")
            )
          : undefined,
      contractCharges:
        json["contract_charges"] != null
          ? decodeList(
              json["contract_charges"],
              path,
              "contract_charges",
              (item: any, p: string, i: number) =>
                ContractChargeSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      coupons: decodeList(
        json["coupons"],
        path,
        "coupons",
        (item: any, p: string, i: number) =>
          AppliedCouponSerializer.parse(item, decodePath(p, i))
      ),
      entitlementOverrides: decodeList(
        json["entitlement_overrides"],
        path,
        "entitlement_overrides",
        (item: any, p: string, i: number) =>
          EntitlementSerializer.parse(item, decodePath(p, i))
      ),
      levels: decodeMap(
        json["levels"],
        path,
        "levels",
        (entry: any, p: string, key: string) => decodeString(entry, p, key)
      ),
      metricsNotAttributed: decodeList(
        json["metrics_not_attributed"],
        path,
        "metrics_not_attributed",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      minimum:
        json["minimum"] != null
          ? MinimumSerializer.parse(json["minimum"], decodePath(path, "minimum"))
          : undefined,
      portal:
        json["portal"] != null
          ? SubscriptionPortalSerializer.parse(json["portal"], decodePath(path, "portal"))
          : undefined,
      quantities: decodeMap(
        json["quantities"],
        path,
        "quantities",
        (entry: any, p: string, key: string) =>
          QuantityStateSerializer.parse(entry, decodePath(p, key))
      ),
      schedule: decodeList(
        json["schedule"],
        path,
        "schedule",
        (item: any, p: string, i: number) =>
          ScheduledChangeSerializer.parse(item, decodePath(p, i))
      ),
      warnings: decodeList(
        json["warnings"],
        path,
        "warnings",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
    };
  },

  serialize(value: Subscription): any {
    return {
      ...extraProperties(value, [
        "addOns",
        "cancellation",
        "charges",
        "checkoutSession",
        "contractCharges",
        "coupons",
        "entitlementOverrides",
        "levels",
        "metricsNotAttributed",
        "minimum",
        "portal",
        "quantities",
        "schedule",
        "warnings",
        "activation",
        "billingDayAnchor",
        "cadence",
        "createdAt",
        "currency",
        "currencyProvisional",
        "currentPeriod",
        "customProperties",
        "customer",
        "dates",
        "externalId",
        "grants",
        "id",
        "invoicing",
        "mrr",
        "paymentMethods",
        "plan",
        "resource",
        "status",
        "taxInclusive",
        "trial",
        "updatedAt",
      ]),
      ...pickProperties(SubscriptionSummarySerializer.serialize(value), [
        "activation",
        "billing_day_anchor",
        "cadence",
        "created_at",
        "currency",
        "currency_provisional",
        "current_period",
        "custom_properties",
        "customer",
        "dates",
        "external_id",
        "grants",
        "id",
        "invoicing",
        "mrr",
        "payment_methods",
        "plan",
        "resource",
        "status",
        "tax_inclusive",
        "trial",
        "updated_at",
      ]),
      add_ons: value.addOns.map((item: any) => SubscribedAddOnSerializer.serialize(item)),
      cancellation:
        value.cancellation != null
          ? CancellationSerializer.serialize(value.cancellation)
          : undefined,
      charges: value.charges.map((item: any) =>
        SubscriptionChargeSerializer.serialize(item)
      ),
      checkout_session:
        value.checkoutSession != null
          ? SubscriptionCheckoutSerializer.serialize(value.checkoutSession)
          : undefined,
      contract_charges:
        value.contractCharges != null
          ? value.contractCharges.map((item: any) =>
              ContractChargeSerializer.serialize(item)
            )
          : undefined,
      coupons: value.coupons.map((item: any) => AppliedCouponSerializer.serialize(item)),
      entitlement_overrides: value.entitlementOverrides.map((item: any) =>
        EntitlementSerializer.serialize(item)
      ),
      levels: value.levels,
      metrics_not_attributed: value.metricsNotAttributed,
      minimum:
        value.minimum != null ? MinimumSerializer.serialize(value.minimum) : undefined,
      portal:
        value.portal != null
          ? SubscriptionPortalSerializer.serialize(value.portal)
          : undefined,
      quantities: Object.fromEntries(
        Object.entries(value.quantities).map(([key, entry]) => [
          key,
          QuantityStateSerializer.serialize(entry),
        ])
      ),
      schedule: value.schedule.map((item: any) =>
        ScheduledChangeSerializer.serialize(item)
      ),
      warnings: value.warnings,
    };
  },
};
