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
import { type CouponId, CouponIdSerializer } from "./couponId.js";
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
import { type PlanVersionId, PlanVersionIdSerializer } from "./planVersionId.js";

export interface CreateCheckoutSessionRequest {
  addOns?: CreateSubscriptionAddOn[] | null | undefined;
  /** If false, invoices will stay in Draft until manually reviewed and finalized. Default is true. */
  autoAdvanceInvoices?: boolean | null | undefined;
  billingDayAnchor?: number | null | undefined;
  billingStartDate?: string | null | undefined;
  /** Absolute http(s) URL offered to the customer to leave the checkout without paying. */
  cancelUrl?: string | null | undefined;
  /** Automatically try to charge the customer's configured payment method on finalize. Default is true. */
  chargeAutomatically?: boolean | null | undefined;
  components?: CreateSubscriptionComponents | null | undefined;
  /**
   * Code of the coupon to apply, used only when `coupon_ids` is empty. It names the coupon with
   * exactly that code, else the only live coupon equal to it ignoring the case of ASCII
   * letters. An unknown or ambiguous code is refused with 400. If the code no longer names a
   * usable coupon when the customer pays, the payment is refused and nothing is charged.
   */
  couponCode?: string | null | undefined;
  couponIds?: CouponId[] | undefined;
  /** Customer ID or alias */
  customerId: string;
  endDate?: string | null | undefined;
  /** Session expiry time in hours. Default is 1 hour for self-serve checkout. */
  expiresInHours?: number | null | undefined;
  invoiceMemo?: string | null | undefined;
  invoiceThreshold?: string | null | undefined;
  metadata?: unknown | undefined;
  netTerms?: number | null | undefined;
  /**
   * The plan option bought, by alias (e.g. `annual`, as the plan names it) or id; one the plan
   * sells in the customer's currency, else refused with 400. Defaults to the plan's default
   * option sold in that currency.
   */
  option?: string | null | undefined;
  /** Payment methods configuration. If not specified, inherits from the invoicing entity. */
  paymentMethodsConfig?: PaymentMethodsConfig | null | undefined;
  planVersionId: PlanVersionId;
  purchaseOrder?: string | null | undefined;
  /** One of the customer's stored resources the subscription is for; omit for the customer. */
  resourceId?: string | null | undefined;
  /**
   * Absolute http(s) URL the customer is sent to after a successful checkout.
   * `checkout_session_id` is appended as a query parameter. Without it the customer stays on
   * the hosted confirmation page.
   */
  successUrl?: string | null | undefined;
  trialDurationDays?: number | null | undefined;
}

/** Converts `CreateCheckoutSessionRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateCheckoutSessionRequestSerializer = {
  parse(json: any, path = "$"): CreateCheckoutSessionRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_ons",
        "auto_advance_invoices",
        "billing_day_anchor",
        "billing_start_date",
        "cancel_url",
        "charge_automatically",
        "components",
        "coupon_code",
        "coupon_ids",
        "customer_id",
        "end_date",
        "expires_in_hours",
        "invoice_memo",
        "invoice_threshold",
        "metadata",
        "net_terms",
        "option",
        "payment_methods_config",
        "plan_version_id",
        "purchase_order",
        "resource_id",
        "success_url",
        "trial_duration_days",
      ]),
      addOns:
        json["add_ons"] != null
          ? decodeList(
              json["add_ons"],
              path,
              "add_ons",
              (item: any, p: string, i: number) =>
                CreateSubscriptionAddOnSerializer.parse(item, decodePath(p, i))
            )
          : json["add_ons"],
      autoAdvanceInvoices:
        json["auto_advance_invoices"] != null
          ? decodeBoolean(json["auto_advance_invoices"], path, "auto_advance_invoices")
          : json["auto_advance_invoices"],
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
      chargeAutomatically:
        json["charge_automatically"] != null
          ? decodeBoolean(json["charge_automatically"], path, "charge_automatically")
          : json["charge_automatically"],
      components:
        json["components"] != null
          ? CreateSubscriptionComponentsSerializer.parse(
              json["components"],
              decodePath(path, "components")
            )
          : json["components"],
      couponCode:
        json["coupon_code"] != null
          ? decodeString(json["coupon_code"], path, "coupon_code")
          : json["coupon_code"],
      couponIds:
        json["coupon_ids"] != null
          ? decodeList(
              json["coupon_ids"],
              path,
              "coupon_ids",
              (item: any, p: string, i: number) =>
                CouponIdSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      customerId: decodeString(json["customer_id"], path, "customer_id"),
      endDate:
        json["end_date"] != null
          ? decodeString(json["end_date"], path, "end_date")
          : json["end_date"],
      expiresInHours:
        json["expires_in_hours"] != null
          ? decodeInteger(json["expires_in_hours"], path, "expires_in_hours")
          : json["expires_in_hours"],
      invoiceMemo:
        json["invoice_memo"] != null
          ? decodeString(json["invoice_memo"], path, "invoice_memo")
          : json["invoice_memo"],
      invoiceThreshold:
        json["invoice_threshold"] != null
          ? decodeString(json["invoice_threshold"], path, "invoice_threshold")
          : json["invoice_threshold"],
      metadata: json["metadata"],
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
      purchaseOrder:
        json["purchase_order"] != null
          ? decodeString(json["purchase_order"], path, "purchase_order")
          : json["purchase_order"],
      resourceId:
        json["resource_id"] != null
          ? decodeString(json["resource_id"], path, "resource_id")
          : json["resource_id"],
      successUrl:
        json["success_url"] != null
          ? decodeString(json["success_url"], path, "success_url")
          : json["success_url"],
      trialDurationDays:
        json["trial_duration_days"] != null
          ? decodeInteger(json["trial_duration_days"], path, "trial_duration_days")
          : json["trial_duration_days"],
    };
  },

  serialize(value: CreateCheckoutSessionRequest): any {
    return {
      ...extraProperties(value, [
        "addOns",
        "autoAdvanceInvoices",
        "billingDayAnchor",
        "billingStartDate",
        "cancelUrl",
        "chargeAutomatically",
        "components",
        "couponCode",
        "couponIds",
        "customerId",
        "endDate",
        "expiresInHours",
        "invoiceMemo",
        "invoiceThreshold",
        "metadata",
        "netTerms",
        "option",
        "paymentMethodsConfig",
        "planVersionId",
        "purchaseOrder",
        "resourceId",
        "successUrl",
        "trialDurationDays",
      ]),
      add_ons:
        value.addOns != null
          ? value.addOns.map((item: any) =>
              CreateSubscriptionAddOnSerializer.serialize(item)
            )
          : value.addOns,
      auto_advance_invoices: value.autoAdvanceInvoices,
      billing_day_anchor: value.billingDayAnchor,
      billing_start_date: value.billingStartDate,
      cancel_url: value.cancelUrl,
      charge_automatically: value.chargeAutomatically,
      components:
        value.components != null
          ? CreateSubscriptionComponentsSerializer.serialize(value.components)
          : value.components,
      coupon_code: value.couponCode,
      coupon_ids:
        value.couponIds != null
          ? value.couponIds.map((item: any) => CouponIdSerializer.serialize(item))
          : undefined,
      customer_id: value.customerId,
      end_date: value.endDate,
      expires_in_hours: value.expiresInHours,
      invoice_memo: value.invoiceMemo,
      invoice_threshold: value.invoiceThreshold,
      metadata: value.metadata,
      net_terms: value.netTerms,
      option: value.option,
      payment_methods_config:
        value.paymentMethodsConfig != null
          ? PaymentMethodsConfigSerializer.serialize(value.paymentMethodsConfig)
          : value.paymentMethodsConfig,
      plan_version_id: PlanVersionIdSerializer.serialize(value.planVersionId),
      purchase_order: value.purchaseOrder,
      resource_id: value.resourceId,
      success_url: value.successUrl,
      trial_duration_days: value.trialDurationDays,
    };
  },
};
