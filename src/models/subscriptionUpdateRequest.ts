// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import {
  type PaymentMethodsConfig,
  PaymentMethodsConfigSerializer,
} from "./paymentMethodsConfig.js";
import { type UsageFilter, UsageFilterSerializer } from "./usageFilter.js";

export interface SubscriptionUpdateRequest {
  /** If false, invoices will stay in Draft until manually reviewed and finalized. */
  autoAdvanceInvoices?: boolean | null | undefined;
  /** Automatically try to charge the customer's configured payment method on finalize. */
  chargeAutomatically?: boolean | null | undefined;
  /**
   * Partial update of custom property values (merge; send a key with `null` to remove it).
   * Validated against the tenant's `SUBSCRIPTION` property definitions. Omit to leave unchanged.
   */
  customProperties?: unknown | undefined;
  /** Default memo for invoices */
  invoiceMemo?: string | null | undefined;
  /** Payment terms in days (0 = due on issue) */
  netTerms?: number | null | undefined;
  /** Payment methods configuration (Online, BankTransfer, or External) */
  paymentMethodsConfig?: PaymentMethodsConfig | null | undefined;
  /** Purchase order number */
  purchaseOrder?: string | null | undefined;
  /**
   * Omit to leave the resource unchanged; `null` subscribes for the whole customer. Only
   * before the subscription is active.
   */
  resourceId?: string | null | undefined;
  /**
   * Deprecated, use `resource_id`: the resource as a filter, as on create; `null` for the
   * whole customer. Only changed before the subscription is active.
   */
  usageFilter?: UsageFilter | null | undefined;
}

/** Converts `SubscriptionUpdateRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionUpdateRequestSerializer = {
  parse(json: any, path = "$"): SubscriptionUpdateRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "auto_advance_invoices",
        "charge_automatically",
        "custom_properties",
        "invoice_memo",
        "net_terms",
        "payment_methods_config",
        "purchase_order",
        "resource_id",
        "usage_filter",
      ]),
      autoAdvanceInvoices:
        json["auto_advance_invoices"] != null
          ? decodeBoolean(json["auto_advance_invoices"], path, "auto_advance_invoices")
          : json["auto_advance_invoices"],
      chargeAutomatically:
        json["charge_automatically"] != null
          ? decodeBoolean(json["charge_automatically"], path, "charge_automatically")
          : json["charge_automatically"],
      customProperties: json["custom_properties"],
      invoiceMemo:
        json["invoice_memo"] != null
          ? decodeString(json["invoice_memo"], path, "invoice_memo")
          : json["invoice_memo"],
      netTerms:
        json["net_terms"] != null
          ? decodeInteger(json["net_terms"], path, "net_terms")
          : json["net_terms"],
      paymentMethodsConfig:
        json["payment_methods_config"] != null
          ? PaymentMethodsConfigSerializer.parse(
              json["payment_methods_config"],
              decodePath(path, "payment_methods_config")
            )
          : json["payment_methods_config"],
      purchaseOrder:
        json["purchase_order"] != null
          ? decodeString(json["purchase_order"], path, "purchase_order")
          : json["purchase_order"],
      resourceId:
        json["resource_id"] != null
          ? decodeString(json["resource_id"], path, "resource_id")
          : json["resource_id"],
      usageFilter:
        json["usage_filter"] != null
          ? UsageFilterSerializer.parse(
              json["usage_filter"],
              decodePath(path, "usage_filter")
            )
          : json["usage_filter"],
    };
  },

  serialize(value: SubscriptionUpdateRequest): any {
    return {
      ...extraProperties(value, [
        "autoAdvanceInvoices",
        "chargeAutomatically",
        "customProperties",
        "invoiceMemo",
        "netTerms",
        "paymentMethodsConfig",
        "purchaseOrder",
        "resourceId",
        "usageFilter",
      ]),
      auto_advance_invoices: value.autoAdvanceInvoices,
      charge_automatically: value.chargeAutomatically,
      custom_properties: value.customProperties,
      invoice_memo: value.invoiceMemo,
      net_terms: value.netTerms,
      payment_methods_config:
        value.paymentMethodsConfig != null
          ? PaymentMethodsConfigSerializer.serialize(value.paymentMethodsConfig)
          : value.paymentMethodsConfig,
      purchase_order: value.purchaseOrder,
      resource_id: value.resourceId,
      usage_filter:
        value.usageFilter != null
          ? UsageFilterSerializer.serialize(value.usageFilter)
          : value.usageFilter,
    };
  },
};
