// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import {
  type CreateSubscriptionAddOn,
  CreateSubscriptionAddOnSerializer,
} from "./createSubscriptionAddOn.js";
import {
  type CreateSubscriptionComponents,
  CreateSubscriptionComponentsSerializer,
} from "./createSubscriptionComponents.js";
import {
  type PaymentMethodsConfig,
  PaymentMethodsConfigSerializer,
} from "./paymentMethodsConfig.js";
import { type PlanId, PlanIdSerializer } from "./planId.js";
import { type ResourceId, ResourceIdSerializer } from "./resourceId.js";
import {
  type SubscriptionActivationConditionEnum,
  SubscriptionActivationConditionEnumSerializer,
} from "./subscriptionActivationConditionEnum.js";
import { type UsageFilter, UsageFilterSerializer } from "./usageFilter.js";

export interface SubscriptionCreateRequest {
  activationCondition: SubscriptionActivationConditionEnum;
  addOns?: CreateSubscriptionAddOn[] | undefined;
  autoAdvanceInvoices?: boolean | undefined;
  /**
   * Historical import mode: when true, invoices finalized for this subscription keep their
   * billing-period date as the invoice date instead of being stamped with the emission date.
   */
  backdateInvoices?: boolean | undefined;
  billingDayAnchor?: number | null | undefined;
  chargeAutomatically?: boolean | undefined;
  /**
   * Codes of the coupons to apply. A code matches whatever the case of its ASCII letters; when
   * several coupons differ from it only in that case, the one with exactly that code applies. A
   * code that names no live coupon, or several differing only in case, refuses the request with
   * 400 listing the codes (unknown codes used to be ignored silently).
   */
  couponCodes?: string[] | undefined;
  /**
   * User-defined custom property values, keyed by definition `key`. Validated against the
   * tenant's subscription definitions.
   */
  customProperties?: unknown | undefined;
  customerIdOrAlias: string;
  endDate?: string | undefined;
  invoiceMemo?: string | undefined;
  netTerms?: number | undefined;
  /**
   * The plan option bought, by its alias (e.g. `annual`, as the plan names it) or id; one sold
   * in the customer's currency. Omitted: the plan's default option sold in that currency, or
   * the option whose prices bill on the `billing_period`s given in `price_components`.
   */
  option?: string | undefined;
  /** Payment methods configuration. If not specified, inherits from the invoicing entity. */
  paymentMethodsConfig?: PaymentMethodsConfig | undefined;
  planId: PlanId;
  priceComponents?: CreateSubscriptionComponents | undefined;
  purchaseOrder?: string | null | undefined;
  /** A stored resource of the customer to subscribe for. Omit for the whole customer. */
  resourceId?: ResourceId | undefined;
  /**
   * Migration mode: when true with a past start_date, skip creating invoices for past cycles.
   * The subscription will be set to the current billing period with correct cycle_index.
   */
  skipPastInvoices?: boolean | undefined;
  startDate: string;
  trialDays?: number | undefined;
  /**
   * Deprecated, use `resource_id`: the customer's resource of the type keyed by `property`
   * alone, with `value` as its key value, created when missing. Refused (400) when a usage
   * metric the plan prices is not attributed to that type.
   */
  usageFilter?: UsageFilter | undefined;
  version?: number | undefined;
}

/** Converts `SubscriptionCreateRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionCreateRequestSerializer = {
  parse(json: any, path = "$"): SubscriptionCreateRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "activation_condition",
        "add_ons",
        "auto_advance_invoices",
        "backdate_invoices",
        "billing_day_anchor",
        "charge_automatically",
        "coupon_codes",
        "custom_properties",
        "customer_id_or_alias",
        "end_date",
        "invoice_memo",
        "net_terms",
        "option",
        "payment_methods_config",
        "plan_id",
        "price_components",
        "purchase_order",
        "resource_id",
        "skip_past_invoices",
        "start_date",
        "trial_days",
        "usage_filter",
        "version",
      ]),
      activationCondition: SubscriptionActivationConditionEnumSerializer.parse(
        json["activation_condition"],
        decodePath(path, "activation_condition")
      ),
      addOns:
        json["add_ons"] != null
          ? decodeList(
              json["add_ons"],
              path,
              "add_ons",
              (item: any, p: string, i: number) =>
                CreateSubscriptionAddOnSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      autoAdvanceInvoices:
        json["auto_advance_invoices"] != null
          ? decodeBoolean(json["auto_advance_invoices"], path, "auto_advance_invoices")
          : undefined,
      backdateInvoices:
        json["backdate_invoices"] != null
          ? decodeBoolean(json["backdate_invoices"], path, "backdate_invoices")
          : undefined,
      billingDayAnchor:
        json["billing_day_anchor"] != null
          ? decodeInteger(json["billing_day_anchor"], path, "billing_day_anchor")
          : json["billing_day_anchor"],
      chargeAutomatically:
        json["charge_automatically"] != null
          ? decodeBoolean(json["charge_automatically"], path, "charge_automatically")
          : undefined,
      couponCodes:
        json["coupon_codes"] != null
          ? decodeList(
              json["coupon_codes"],
              path,
              "coupon_codes",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      customProperties: json["custom_properties"],
      customerIdOrAlias: decodeString(
        json["customer_id_or_alias"],
        path,
        "customer_id_or_alias"
      ),
      endDate:
        json["end_date"] != null
          ? decodeString(json["end_date"], path, "end_date")
          : undefined,
      invoiceMemo:
        json["invoice_memo"] != null
          ? decodeString(json["invoice_memo"], path, "invoice_memo")
          : undefined,
      netTerms:
        json["net_terms"] != null
          ? decodeInteger(json["net_terms"], path, "net_terms")
          : undefined,
      option:
        json["option"] != null ? decodeString(json["option"], path, "option") : undefined,
      paymentMethodsConfig:
        json["payment_methods_config"] != null
          ? PaymentMethodsConfigSerializer.parse(
              json["payment_methods_config"],
              decodePath(path, "payment_methods_config")
            )
          : undefined,
      planId: PlanIdSerializer.parse(json["plan_id"], decodePath(path, "plan_id")),
      priceComponents:
        json["price_components"] != null
          ? CreateSubscriptionComponentsSerializer.parse(
              json["price_components"],
              decodePath(path, "price_components")
            )
          : undefined,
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
          : undefined,
      skipPastInvoices:
        json["skip_past_invoices"] != null
          ? decodeBoolean(json["skip_past_invoices"], path, "skip_past_invoices")
          : undefined,
      startDate: decodeString(json["start_date"], path, "start_date"),
      trialDays:
        json["trial_days"] != null
          ? decodeInteger(json["trial_days"], path, "trial_days")
          : undefined,
      usageFilter:
        json["usage_filter"] != null
          ? UsageFilterSerializer.parse(
              json["usage_filter"],
              decodePath(path, "usage_filter")
            )
          : undefined,
      version:
        json["version"] != null
          ? decodeInteger(json["version"], path, "version")
          : undefined,
    };
  },

  serialize(value: SubscriptionCreateRequest): any {
    return {
      ...extraProperties(value, [
        "activationCondition",
        "addOns",
        "autoAdvanceInvoices",
        "backdateInvoices",
        "billingDayAnchor",
        "chargeAutomatically",
        "couponCodes",
        "customProperties",
        "customerIdOrAlias",
        "endDate",
        "invoiceMemo",
        "netTerms",
        "option",
        "paymentMethodsConfig",
        "planId",
        "priceComponents",
        "purchaseOrder",
        "resourceId",
        "skipPastInvoices",
        "startDate",
        "trialDays",
        "usageFilter",
        "version",
      ]),
      activation_condition: SubscriptionActivationConditionEnumSerializer.serialize(
        value.activationCondition
      ),
      add_ons:
        value.addOns != null
          ? value.addOns.map((item: any) =>
              CreateSubscriptionAddOnSerializer.serialize(item)
            )
          : undefined,
      auto_advance_invoices: value.autoAdvanceInvoices,
      backdate_invoices: value.backdateInvoices,
      billing_day_anchor: value.billingDayAnchor,
      charge_automatically: value.chargeAutomatically,
      coupon_codes: value.couponCodes,
      custom_properties: value.customProperties,
      customer_id_or_alias: value.customerIdOrAlias,
      end_date: value.endDate,
      invoice_memo: value.invoiceMemo,
      net_terms: value.netTerms,
      option: value.option,
      payment_methods_config:
        value.paymentMethodsConfig != null
          ? PaymentMethodsConfigSerializer.serialize(value.paymentMethodsConfig)
          : undefined,
      plan_id: PlanIdSerializer.serialize(value.planId),
      price_components:
        value.priceComponents != null
          ? CreateSubscriptionComponentsSerializer.serialize(value.priceComponents)
          : undefined,
      purchase_order: value.purchaseOrder,
      resource_id:
        value.resourceId != null
          ? ResourceIdSerializer.serialize(value.resourceId)
          : undefined,
      skip_past_invoices: value.skipPastInvoices,
      start_date: value.startDate,
      trial_days: value.trialDays,
      usage_filter:
        value.usageFilter != null
          ? UsageFilterSerializer.serialize(value.usageFilter)
          : undefined,
      version: value.version,
    };
  },
};
