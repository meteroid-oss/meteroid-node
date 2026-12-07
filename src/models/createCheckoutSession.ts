// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AddOnPurchase, AddOnPurchaseSerializer } from "./addOnPurchase.js";
import { type CreateCharges, CreateChargesSerializer } from "./createCharges.js";
import { type InvoicingInput, InvoicingInputSerializer } from "./invoicingInput.js";
import { type ResourceName, ResourceNameSerializer } from "./resourceName.js";
import {
  type SubscriptionOfferInput,
  SubscriptionOfferInputSerializer,
} from "./subscriptionOfferInput.js";
import {
  type SubscriptionTrialInput,
  SubscriptionTrialInputSerializer,
} from "./subscriptionTrialInput.js";
/** A hosted checkout of a plan to create, its purchase named as `POST /subscriptions` names it. */
export interface CreateCheckoutSession {
  /** Add-ons bought with it, 100 at most. */
  addOns?: AddOnPurchase[] | undefined;
  /** The day of the month periods start on, 1 to 31; the start date's when left out. */
  billingDayAnchor?: number | null | undefined;
  /** Absolute http(s) URL offered to the customer to leave without paying. */
  cancelUrl?: string | null | undefined;
  /** How its charges differ from its plan's: prices overridden, charges added or left out. */
  charges?: CreateCharges | undefined;
  /**
   * Coupons, by id (`cou_…`) or code, 20 at most, each checked at `/coupons/*` and redeemed
   * when it is paid.
   */
  coupons?: string[] | undefined;
  /**
   * What it is sold in (ISO 4217): its customer's, another refused (no need to send it). A
   * customer without one buys in the one sent, required unless the plan bills nothing, and
   * takes it on with the session.
   */
  currency?: string | null | undefined;
  /** The customer's id, or its external id. */
  customer: string;
  /** The day the subscription stops renewing; it renews until cancelled when left out. */
  endDate?: string | null | undefined;
  /** Hours before it expires, 1 to 8760: 1 by default, 0 for never. */
  expiresInHours?: number | null | undefined;
  /** How the subscription it creates is invoiced. */
  invoicing?: InvoicingInput | undefined;
  /** The level of each usage-levels charge, by product code, as the usage it includes. */
  levels?: { [key: string]: string } | undefined;
  /** The integrator's own key-value data, kept with the session and read back as sent. */
  metadata?: { [key: string]: unknown } | null | undefined;
  /**
   * What the subscription it creates is given beside its plan: its trial and grants. Left
   * out, the plan's start offer, nothing when the customer already had it; `plan` or a
   * catalog offer the customer already had is refused (`already_redeemed`).
   */
  offer?: SubscriptionOfferInput | null | undefined;
  /** The option's alias; the first the currency sells when left out. */
  option?: string | null | undefined;
  /** The plan, by code or id. */
  plan: string;
  /** The starting count of each managed quantity its seat charges count, by code. */
  quantities?: { [key: string]: string } | undefined;
  /**
   * A stored resource of the customer the subscription is for, `{"id": …}` or
   * `{"type": …, "key": …}`; the whole customer when left out.
   */
  resource?: ResourceName | null | undefined;
  /** When billing starts, today or later; the day it is paid when left out or passed by then. */
  startDate?: string | null | undefined;
  /** Absolute http(s) URL the customer is sent to once paid, `checkout_session_id` appended. */
  successUrl?: string | null | undefined;
  /**
   * A trial in place of the chosen offer's: none, or one of its own terms. Left out, the
   * chosen offer's.
   */
  trial?: SubscriptionTrialInput | null | undefined;
  /** A published version's number; the active one when left out. */
  version?: number | null | undefined;
}

/** Converts `CreateCheckoutSession` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateCheckoutSessionSerializer = {
  parse(json: any, path = "$"): CreateCheckoutSession {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_ons",
        "billing_day_anchor",
        "cancel_url",
        "charges",
        "coupons",
        "currency",
        "customer",
        "end_date",
        "expires_in_hours",
        "invoicing",
        "levels",
        "metadata",
        "offer",
        "option",
        "plan",
        "quantities",
        "resource",
        "start_date",
        "success_url",
        "trial",
        "version",
      ]),
      addOns:
        json["add_ons"] != null
          ? decodeList(
              json["add_ons"],
              path,
              "add_ons",
              (item: any, p: string, i: number) =>
                AddOnPurchaseSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      billingDayAnchor:
        json["billing_day_anchor"] != null
          ? decodeInteger(json["billing_day_anchor"], path, "billing_day_anchor")
          : json["billing_day_anchor"],
      cancelUrl:
        json["cancel_url"] != null
          ? decodeString(json["cancel_url"], path, "cancel_url")
          : json["cancel_url"],
      charges:
        json["charges"] != null
          ? CreateChargesSerializer.parse(json["charges"], decodePath(path, "charges"))
          : undefined,
      coupons:
        json["coupons"] != null
          ? decodeList(
              json["coupons"],
              path,
              "coupons",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : json["currency"],
      customer: decodeString(json["customer"], path, "customer"),
      endDate:
        json["end_date"] != null
          ? decodeString(json["end_date"], path, "end_date")
          : json["end_date"],
      expiresInHours:
        json["expires_in_hours"] != null
          ? decodeInteger(json["expires_in_hours"], path, "expires_in_hours")
          : json["expires_in_hours"],
      invoicing:
        json["invoicing"] != null
          ? InvoicingInputSerializer.parse(
              json["invoicing"],
              decodePath(path, "invoicing")
            )
          : undefined,
      levels:
        json["levels"] != null
          ? decodeMap(
              json["levels"],
              path,
              "levels",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : undefined,
      metadata:
        json["metadata"] != null
          ? decodeMap(json["metadata"], path, "metadata", (entry: any) => entry)
          : json["metadata"],
      offer:
        json["offer"] != null
          ? SubscriptionOfferInputSerializer.parse(
              json["offer"],
              decodePath(path, "offer")
            )
          : json["offer"],
      option:
        json["option"] != null
          ? decodeString(json["option"], path, "option")
          : json["option"],
      plan: decodeString(json["plan"], path, "plan"),
      quantities:
        json["quantities"] != null
          ? decodeMap(
              json["quantities"],
              path,
              "quantities",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : undefined,
      resource:
        json["resource"] != null
          ? ResourceNameSerializer.parse(json["resource"], decodePath(path, "resource"))
          : json["resource"],
      startDate:
        json["start_date"] != null
          ? decodeString(json["start_date"], path, "start_date")
          : json["start_date"],
      successUrl:
        json["success_url"] != null
          ? decodeString(json["success_url"], path, "success_url")
          : json["success_url"],
      trial:
        json["trial"] != null
          ? SubscriptionTrialInputSerializer.parse(
              json["trial"],
              decodePath(path, "trial")
            )
          : json["trial"],
      version:
        json["version"] != null
          ? decodeInteger(json["version"], path, "version")
          : json["version"],
    };
  },

  serialize(value: CreateCheckoutSession): any {
    return {
      ...extraProperties(value, [
        "addOns",
        "billingDayAnchor",
        "cancelUrl",
        "charges",
        "coupons",
        "currency",
        "customer",
        "endDate",
        "expiresInHours",
        "invoicing",
        "levels",
        "metadata",
        "offer",
        "option",
        "plan",
        "quantities",
        "resource",
        "startDate",
        "successUrl",
        "trial",
        "version",
      ]),
      add_ons:
        value.addOns != null
          ? value.addOns.map((item: any) => AddOnPurchaseSerializer.serialize(item))
          : undefined,
      billing_day_anchor: value.billingDayAnchor,
      cancel_url: value.cancelUrl,
      charges:
        value.charges != null
          ? CreateChargesSerializer.serialize(value.charges)
          : undefined,
      coupons: value.coupons,
      currency: value.currency,
      customer: value.customer,
      end_date: value.endDate,
      expires_in_hours: value.expiresInHours,
      invoicing:
        value.invoicing != null
          ? InvoicingInputSerializer.serialize(value.invoicing)
          : undefined,
      levels: value.levels,
      metadata: value.metadata,
      offer:
        value.offer != null
          ? SubscriptionOfferInputSerializer.serialize(value.offer)
          : value.offer,
      option: value.option,
      plan: value.plan,
      quantities: value.quantities,
      resource:
        value.resource != null
          ? ResourceNameSerializer.serialize(value.resource)
          : value.resource,
      start_date: value.startDate,
      success_url: value.successUrl,
      trial:
        value.trial != null
          ? SubscriptionTrialInputSerializer.serialize(value.trial)
          : value.trial,
      version: value.version,
    };
  },
};
