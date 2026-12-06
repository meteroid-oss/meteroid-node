// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type Activation, ActivationSerializer } from "./activation.js";
import { type CreateCharges, CreateChargesSerializer } from "./createCharges.js";
import { type CreatePhase, CreatePhaseSerializer } from "./createPhase.js";
import {
  type CreateSubscriptionAddOn,
  CreateSubscriptionAddOnSerializer,
} from "./createSubscriptionAddOn.js";
import { type EntitlementInput, EntitlementInputSerializer } from "./entitlementInput.js";
import { type InvoicingInput, InvoicingInputSerializer } from "./invoicingInput.js";
import { type PaymentMethods, PaymentMethodsSerializer } from "./paymentMethods.js";
import { type QuoteTerm, QuoteTermSerializer } from "./quoteTerm.js";
import { type ResourceName, ResourceNameSerializer } from "./resourceName.js";
import {
  type SubscriptionMinimumInput,
  SubscriptionMinimumInputSerializer,
} from "./subscriptionMinimumInput.js";
import {
  type SubscriptionOfferInput,
  SubscriptionOfferInputSerializer,
} from "./subscriptionOfferInput.js";
import {
  type SubscriptionPortalInput,
  SubscriptionPortalInputSerializer,
} from "./subscriptionPortalInput.js";
import {
  type SubscriptionTrialInput,
  SubscriptionTrialInputSerializer,
} from "./subscriptionTrialInput.js";
/**
 * A subscription to create: a customer on a published version of a plan, in one of its
 * options, with its seats, levels, price overrides, own charges, add-ons and coupons.
 */
export interface CreateSubscription {
  /** What starts it; `on_start` when left out. */
  activation?: Activation | undefined;
  /** Add-ons bought with it, 100 at most. */
  addOns?: CreateSubscriptionAddOn[] | undefined;
  /** The day of the month periods start on, 1 to 31; the start date's when left out. */
  billingDayAnchor?: number | null | undefined;
  /** How its charges differ from its plan's: prices overridden, charges added or left out. */
  charges?: CreateCharges | undefined;
  /**
   * Coupons, by id (`cou_…`) or code, 20 at most, each checked as a creation redeems it
   * (a refusal at `/coupons/*`).
   */
  coupons?: string[] | undefined;
  /**
   * What it is sold in (ISO 4217): its customer's, another refused (no need to send it). A
   * customer without one buys in the one sent, required unless the plan bills nothing, and
   * adopts it once billed.
   */
  currency?: string | null | undefined;
  /** Validated against the tenant's custom property definitions. */
  customProperties?: { [key: string]: unknown } | null | undefined;
  /** The customer's id, or its external id. */
  customer: string;
  /** The day it stops renewing and completes; it renews until cancelled when left out. */
  endDate?: string | null | undefined;
  /** The subscription's own entitlement rows, above its plan's (`set` only). */
  entitlementOverrides?: EntitlementInput[] | undefined;
  /**
   * The integrator's own id, unique per tenant, 1 to 255 bytes; paths take it in place of the
   * id. One taken answers `409 code_taken`.
   */
  externalId?: string | null | undefined;
  /** How it is invoiced. */
  invoicing?: InvoicingInput | undefined;
  /**
   * The level of each usage-levels charge, by product code, as the usage it includes:
   * `{"api": "10000"}`. The lowest when left out.
   */
  levels?: { [key: string]: string } | undefined;
  /** Its minimum: the plan's when left out, none, or its own (Enterprise). */
  minimum?: SubscriptionMinimumInput | null | undefined;
  /**
   * What it is given beside its plan: its trial and grants. Left out, the plan's start offer,
   * nothing when the customer already had it; `plan` or a catalog offer the
   * customer already had is refused (`already_redeemed` at `/offer`).
   */
  offer?: SubscriptionOfferInput | null | undefined;
  /** The option's alias; the first the currency sells when left out. */
  option?: string | null | undefined;
  /** How its invoices are paid; as its invoicing entity offers when left out. */
  paymentMethods?: PaymentMethods | null | undefined;
  /**
   * Its phases, in place of its plan version's: the plan's when left out, none when empty.
   * Phases of its own are Enterprise.
   */
  phases?: CreatePhase[] | null | undefined;
  /** The plan, by code or id. */
  plan: string;
  /**
   * How the customer portal treats it (a plan feature): a portal policy in place of its
   * plan's default, and actions set over the policy. Left out, it follows its plan's default.
   */
  portal?: SubscriptionPortalInput | null | undefined;
  /** The starting count of each managed quantity its seat charges count, by code: `{"users": "12"}`. */
  quantities?: { [key: string]: string } | undefined;
  /**
   * A stored resource of the customer to subscribe for, `{"id": …}` or
   * `{"type": …, "key": …}`; the whole customer when left out.
   */
  resource?: ResourceName | null | undefined;
  /**
   * With a past `start_date`: no invoice for the periods before the current one, which it
   * starts in (a subscription moved from another system). False when left out.
   */
  skipPastInvoices?: boolean | undefined;
  /**
   * The day it starts; today when left out. A past date bills the periods since, unless
   * `skip_past_invoices`.
   */
  startDate?: string | null | undefined;
  /**
   * Its contract term, in place of its plan version's default (Enterprise): the plan's when
   * left out, none when `null`.
   */
  term?: QuoteTerm | null | undefined;
  /**
   * A trial in place of the chosen offer's: none, or one of its own terms. Left out (or
   * `null`), the chosen offer's.
   */
  trial?: SubscriptionTrialInput | null | undefined;
  /** A published version's number; the active one when left out. */
  version?: number | null | undefined;
}

/** Converts `CreateSubscription` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateSubscriptionSerializer = {
  parse(json: any, path = "$"): CreateSubscription {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "activation",
        "add_ons",
        "billing_day_anchor",
        "charges",
        "coupons",
        "currency",
        "custom_properties",
        "customer",
        "end_date",
        "entitlement_overrides",
        "external_id",
        "invoicing",
        "levels",
        "minimum",
        "offer",
        "option",
        "payment_methods",
        "phases",
        "plan",
        "portal",
        "quantities",
        "resource",
        "skip_past_invoices",
        "start_date",
        "term",
        "trial",
        "version",
      ]),
      activation:
        json["activation"] != null
          ? ActivationSerializer.parse(json["activation"], decodePath(path, "activation"))
          : undefined,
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
      billingDayAnchor:
        json["billing_day_anchor"] != null
          ? decodeInteger(json["billing_day_anchor"], path, "billing_day_anchor")
          : json["billing_day_anchor"],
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
      customProperties:
        json["custom_properties"] != null
          ? decodeMap(
              json["custom_properties"],
              path,
              "custom_properties",
              (entry: any) => entry
            )
          : json["custom_properties"],
      customer: decodeString(json["customer"], path, "customer"),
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
          : undefined,
      externalId:
        json["external_id"] != null
          ? decodeString(json["external_id"], path, "external_id")
          : json["external_id"],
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
      minimum:
        json["minimum"] != null
          ? SubscriptionMinimumInputSerializer.parse(
              json["minimum"],
              decodePath(path, "minimum")
            )
          : json["minimum"],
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
      paymentMethods:
        json["payment_methods"] != null
          ? PaymentMethodsSerializer.parse(
              json["payment_methods"],
              decodePath(path, "payment_methods")
            )
          : json["payment_methods"],
      phases:
        json["phases"] != null
          ? decodeList(
              json["phases"],
              path,
              "phases",
              (item: any, p: string, i: number) =>
                CreatePhaseSerializer.parse(item, decodePath(p, i))
            )
          : json["phases"],
      plan: decodeString(json["plan"], path, "plan"),
      portal:
        json["portal"] != null
          ? SubscriptionPortalInputSerializer.parse(
              json["portal"],
              decodePath(path, "portal")
            )
          : json["portal"],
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
      skipPastInvoices:
        json["skip_past_invoices"] != null
          ? decodeBoolean(json["skip_past_invoices"], path, "skip_past_invoices")
          : undefined,
      startDate:
        json["start_date"] != null
          ? decodeString(json["start_date"], path, "start_date")
          : json["start_date"],
      term:
        json["term"] != null
          ? QuoteTermSerializer.parse(json["term"], decodePath(path, "term"))
          : json["term"],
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

  serialize(value: CreateSubscription): any {
    return {
      ...extraProperties(value, [
        "activation",
        "addOns",
        "billingDayAnchor",
        "charges",
        "coupons",
        "currency",
        "customProperties",
        "customer",
        "endDate",
        "entitlementOverrides",
        "externalId",
        "invoicing",
        "levels",
        "minimum",
        "offer",
        "option",
        "paymentMethods",
        "phases",
        "plan",
        "portal",
        "quantities",
        "resource",
        "skipPastInvoices",
        "startDate",
        "term",
        "trial",
        "version",
      ]),
      activation:
        value.activation != null
          ? ActivationSerializer.serialize(value.activation)
          : undefined,
      add_ons:
        value.addOns != null
          ? value.addOns.map((item: any) =>
              CreateSubscriptionAddOnSerializer.serialize(item)
            )
          : undefined,
      billing_day_anchor: value.billingDayAnchor,
      charges:
        value.charges != null
          ? CreateChargesSerializer.serialize(value.charges)
          : undefined,
      coupons: value.coupons,
      currency: value.currency,
      custom_properties: value.customProperties,
      customer: value.customer,
      end_date: value.endDate,
      entitlement_overrides:
        value.entitlementOverrides != null
          ? value.entitlementOverrides.map((item: any) =>
              EntitlementInputSerializer.serialize(item)
            )
          : undefined,
      external_id: value.externalId,
      invoicing:
        value.invoicing != null
          ? InvoicingInputSerializer.serialize(value.invoicing)
          : undefined,
      levels: value.levels,
      minimum:
        value.minimum != null
          ? SubscriptionMinimumInputSerializer.serialize(value.minimum)
          : value.minimum,
      offer:
        value.offer != null
          ? SubscriptionOfferInputSerializer.serialize(value.offer)
          : value.offer,
      option: value.option,
      payment_methods:
        value.paymentMethods != null
          ? PaymentMethodsSerializer.serialize(value.paymentMethods)
          : value.paymentMethods,
      phases:
        value.phases != null
          ? value.phases.map((item: any) => CreatePhaseSerializer.serialize(item))
          : value.phases,
      plan: value.plan,
      portal:
        value.portal != null
          ? SubscriptionPortalInputSerializer.serialize(value.portal)
          : value.portal,
      quantities: value.quantities,
      resource:
        value.resource != null
          ? ResourceNameSerializer.serialize(value.resource)
          : value.resource,
      skip_past_invoices: value.skipPastInvoices,
      start_date: value.startDate,
      term: value.term != null ? QuoteTermSerializer.serialize(value.term) : value.term,
      trial:
        value.trial != null
          ? SubscriptionTrialInputSerializer.serialize(value.trial)
          : value.trial,
      version: value.version,
    };
  },
};
