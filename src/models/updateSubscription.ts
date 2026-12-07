// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type EntitlementInput, EntitlementInputSerializer } from "./entitlementInput.js";
import { type InvoicingPatch, InvoicingPatchSerializer } from "./invoicingPatch.js";
import { type PaymentMethods, PaymentMethodsSerializer } from "./paymentMethods.js";
import { type ResourceName, ResourceNameSerializer } from "./resourceName.js";
/** A merge patch: a field left out is unchanged, `null` clears it. */
export interface UpdateSubscription {
  /**
   * Merged into the subscription's, validated against the tenant's custom property
   * definitions.
   */
  customProperties?: { [key: string]: unknown } | null | undefined;
  /**
   * The day it stops renewing and completes; `null`: it renews until cancelled. Only what is
   * not billed yet moves: a date after today that cuts no period already billed (a date inside
   * one is a cancellation on that date: `POST …/cancel`). Refused while a cancellation is
   * scheduled, or a change on or after the date.
   */
  endDate?: string | null | undefined;
  /**
   * The subscription's own entitlement rows, written whole (`set` only): a row read back the
   * same keeps its id and history, one changed gets a successor, one left out is revoked.
   * `[]` revokes them all.
   */
  entitlementOverrides?: EntitlementInput[] | null | undefined;
  /** The integrator's own id, unique per tenant; `null` clears it. */
  externalId?: string | null | undefined;
  /** Its invoicing terms from now on, merged field by field. */
  invoicing?: InvoicingPatch | null | undefined;
  /**
   * How its invoices are paid from now on, replaced whole; `null`: as its invoicing entity
   * offers.
   */
  paymentMethods?: PaymentMethods | null | undefined;
  /**
   * A stored resource of the customer to subscribe for, `{"id": …}` or
   * `{"type": …, "key": …}`; `null`: the whole customer. Only before the subscription is active.
   */
  resource?: ResourceName | null | undefined;
}

/** Converts `UpdateSubscription` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateSubscriptionSerializer = {
  parse(json: any, path = "$"): UpdateSubscription {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "custom_properties",
        "end_date",
        "entitlement_overrides",
        "external_id",
        "invoicing",
        "payment_methods",
        "resource",
      ]),
      customProperties:
        json["custom_properties"] != null
          ? decodeMap(
              json["custom_properties"],
              path,
              "custom_properties",
              (entry: any) => entry
            )
          : json["custom_properties"],
      endDate:
        json["end_date"] != null
          ? decodeString(json["end_date"], path, "end_date")
          : json["end_date"],
      entitlementOverrides:
        json["entitlement_overrides"] != null
          ? decodeList(
              json["entitlement_overrides"],
              path,
              "entitlement_overrides",
              (item: any, p: string, i: number) =>
                EntitlementInputSerializer.parse(item, decodePath(p, i))
            )
          : json["entitlement_overrides"],
      externalId:
        json["external_id"] != null
          ? decodeString(json["external_id"], path, "external_id")
          : json["external_id"],
      invoicing:
        json["invoicing"] != null
          ? InvoicingPatchSerializer.parse(
              json["invoicing"],
              decodePath(path, "invoicing")
            )
          : json["invoicing"],
      paymentMethods:
        json["payment_methods"] != null
          ? PaymentMethodsSerializer.parse(
              json["payment_methods"],
              decodePath(path, "payment_methods")
            )
          : json["payment_methods"],
      resource:
        json["resource"] != null
          ? ResourceNameSerializer.parse(json["resource"], decodePath(path, "resource"))
          : json["resource"],
    };
  },

  serialize(value: UpdateSubscription): any {
    return {
      ...extraProperties(value, [
        "customProperties",
        "endDate",
        "entitlementOverrides",
        "externalId",
        "invoicing",
        "paymentMethods",
        "resource",
      ]),
      custom_properties: value.customProperties,
      end_date: value.endDate,
      entitlement_overrides:
        value.entitlementOverrides != null
          ? value.entitlementOverrides.map((item: any) =>
              EntitlementInputSerializer.serialize(item)
            )
          : value.entitlementOverrides,
      external_id: value.externalId,
      invoicing:
        value.invoicing != null
          ? InvoicingPatchSerializer.serialize(value.invoicing)
          : value.invoicing,
      payment_methods:
        value.paymentMethods != null
          ? PaymentMethodsSerializer.serialize(value.paymentMethods)
          : value.paymentMethods,
      resource:
        value.resource != null
          ? ResourceNameSerializer.serialize(value.resource)
          : value.resource,
    };
  },
};
