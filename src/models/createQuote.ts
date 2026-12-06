// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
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
import { type CustomerActions, CustomerActionsSerializer } from "./customerActions.js";
import { type PaymentMethods, PaymentMethodsSerializer } from "./paymentMethods.js";
import {
  type QuoteInvoicingInput,
  QuoteInvoicingInputSerializer,
} from "./quoteInvoicingInput.js";
import {
  type QuoteMinimumInput,
  QuoteMinimumInputSerializer,
} from "./quoteMinimumInput.js";
import { type QuoteSection, QuoteSectionSerializer } from "./quoteSection.js";
import { type QuoteSigners, QuoteSignersSerializer } from "./quoteSigners.js";
import { type QuoteTerm, QuoteTermSerializer } from "./quoteTerm.js";
import { type QuoteTrial, QuoteTrialSerializer } from "./quoteTrial.js";
import {
  type SubscriptionOfferInput,
  SubscriptionOfferInputSerializer,
} from "./subscriptionOfferInput.js";
/**
 * A quote written whole: on create, and to replace a draft or a pending quote nobody signed.
 * What it sells is named as `POST /subscriptions` names it.
 */
export interface CreateQuote {
  activation?: Activation | undefined;
  /** Add-ons, each at its catalog price or its own (`override`), 100 at most. */
  addOns?: CreateSubscriptionAddOn[] | undefined;
  /** 1 to 31. */
  billingDayAnchor?: number | null | undefined;
  /** How its charges differ from its plan's. */
  charges?: CreateCharges | undefined;
  /** Coupon codes, 20 at most. */
  coupons?: string[] | undefined;
  /**
   * Accepted, it converts into its subscription at once; true when left out. False: it is
   * converted by `POST /quotes/{id}/convert`.
   */
  createSubscriptionOnAcceptance?: boolean | undefined;
  /**
   * Checked when sent: a quote is in its plan's currency; of a plan that bills nothing, in its
   * customer's currency, else the tenant's.
   */
  currency?: string | null | undefined;
  /** Validated against the tenant's quote property definitions. */
  customProperties?: { [key: string]: unknown } | null | undefined;
  /** The customer's id or external id. */
  customer: string;
  customerActions?: CustomerActions | null | undefined;
  endDate?: string | null | undefined;
  /** Past it, an unsigned quote expires. */
  expiresAt?: Date | null | undefined;
  /** The HubSpot deal it is linked to, by id (advanced quoting). */
  hubspotDealId?: string | null | undefined;
  internalNotes?: string | null | undefined;
  invoicing?: QuoteInvoicingInput | undefined;
  /** The level of each usage-levels charge, by product code. */
  levels?: { [key: string]: string } | undefined;
  /** Its own minimum in place of the plan's (Enterprise); the plan's when left out. */
  minimum?: QuoteMinimumInput | null | undefined;
  /** Its number; the next of the tenant's when left out. */
  number?: string | null | undefined;
  /**
   * The offer it gives with its subscription: its plan's start offer when left out; `none`
   * for none; a catalog offer by id.
   */
  offer?: SubscriptionOfferInput | null | undefined;
  /** The option's alias; the first the plan's currency sells when left out. */
  option?: string | null | undefined;
  /** Markdown before the pricing. */
  overview?: string | null | undefined;
  /**
   * How its subscription's invoices are paid, as `POST /subscriptions` takes it; as the
   * invoicing entity offers when left out on create. A replace keeps the quote's when left
   * out, and clears it on `null`.
   */
  paymentMethods?: PaymentMethods | null | undefined;
  /** Its price schedule (Enterprise), as a subscription's creation names it. */
  phases?: CreatePhase[] | null | undefined;
  /** The plan, by code or id. */
  plan: string;
  /** The starting count of each managed quantity its seat charges count, by code. */
  quantities?: { [key: string]: string } | undefined;
  sections?: QuoteSection[] | undefined;
  signers?: QuoteSigners | undefined;
  /** The day its subscription starts; the acceptance's when left out. */
  startDate?: string | null | undefined;
  /**
   * Its contract term (Enterprise); a quote with a term has no end date. A lock-in or an
   * early-termination fee (`cancellation`) is Enterprise's full contract terms.
   */
  term?: QuoteTerm | null | undefined;
  /** Markdown after the pricing. */
  terms?: string | null | undefined;
  trial?: QuoteTrial | null | undefined;
  /** A published version's number; the active one when left out. */
  version?: number | null | undefined;
  /**
   * The volume agreement its subscription joins on conversion, by id (Enterprise); none when
   * left out or `null`.
   */
  volumeAgreement?: string | null | undefined;
}

/** Converts `CreateQuote` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateQuoteSerializer = {
  parse(json: any, path = "$"): CreateQuote {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "activation",
        "add_ons",
        "billing_day_anchor",
        "charges",
        "coupons",
        "create_subscription_on_acceptance",
        "currency",
        "custom_properties",
        "customer",
        "customer_actions",
        "end_date",
        "expires_at",
        "hubspot_deal_id",
        "internal_notes",
        "invoicing",
        "levels",
        "minimum",
        "number",
        "offer",
        "option",
        "overview",
        "payment_methods",
        "phases",
        "plan",
        "quantities",
        "sections",
        "signers",
        "start_date",
        "term",
        "terms",
        "trial",
        "version",
        "volume_agreement",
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
      createSubscriptionOnAcceptance:
        json["create_subscription_on_acceptance"] != null
          ? decodeBoolean(
              json["create_subscription_on_acceptance"],
              path,
              "create_subscription_on_acceptance"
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
      customerActions:
        json["customer_actions"] != null
          ? CustomerActionsSerializer.parse(
              json["customer_actions"],
              decodePath(path, "customer_actions")
            )
          : json["customer_actions"],
      endDate:
        json["end_date"] != null
          ? decodeString(json["end_date"], path, "end_date")
          : json["end_date"],
      expiresAt:
        json["expires_at"] != null
          ? decodeDateTime(json["expires_at"], path, "expires_at")
          : json["expires_at"],
      hubspotDealId:
        json["hubspot_deal_id"] != null
          ? decodeString(json["hubspot_deal_id"], path, "hubspot_deal_id")
          : json["hubspot_deal_id"],
      internalNotes:
        json["internal_notes"] != null
          ? decodeString(json["internal_notes"], path, "internal_notes")
          : json["internal_notes"],
      invoicing:
        json["invoicing"] != null
          ? QuoteInvoicingInputSerializer.parse(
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
          ? QuoteMinimumInputSerializer.parse(
              json["minimum"],
              decodePath(path, "minimum")
            )
          : json["minimum"],
      number:
        json["number"] != null
          ? decodeString(json["number"], path, "number")
          : json["number"],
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
      overview:
        json["overview"] != null
          ? decodeString(json["overview"], path, "overview")
          : json["overview"],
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
      quantities:
        json["quantities"] != null
          ? decodeMap(
              json["quantities"],
              path,
              "quantities",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : undefined,
      sections:
        json["sections"] != null
          ? decodeList(
              json["sections"],
              path,
              "sections",
              (item: any, p: string, i: number) =>
                QuoteSectionSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      signers:
        json["signers"] != null
          ? QuoteSignersSerializer.parse(json["signers"], decodePath(path, "signers"))
          : undefined,
      startDate:
        json["start_date"] != null
          ? decodeString(json["start_date"], path, "start_date")
          : json["start_date"],
      term:
        json["term"] != null
          ? QuoteTermSerializer.parse(json["term"], decodePath(path, "term"))
          : json["term"],
      terms:
        json["terms"] != null
          ? decodeString(json["terms"], path, "terms")
          : json["terms"],
      trial:
        json["trial"] != null
          ? QuoteTrialSerializer.parse(json["trial"], decodePath(path, "trial"))
          : json["trial"],
      version:
        json["version"] != null
          ? decodeInteger(json["version"], path, "version")
          : json["version"],
      volumeAgreement:
        json["volume_agreement"] != null
          ? decodeString(json["volume_agreement"], path, "volume_agreement")
          : json["volume_agreement"],
    };
  },

  serialize(value: CreateQuote): any {
    return {
      ...extraProperties(value, [
        "activation",
        "addOns",
        "billingDayAnchor",
        "charges",
        "coupons",
        "createSubscriptionOnAcceptance",
        "currency",
        "customProperties",
        "customer",
        "customerActions",
        "endDate",
        "expiresAt",
        "hubspotDealId",
        "internalNotes",
        "invoicing",
        "levels",
        "minimum",
        "number",
        "offer",
        "option",
        "overview",
        "paymentMethods",
        "phases",
        "plan",
        "quantities",
        "sections",
        "signers",
        "startDate",
        "term",
        "terms",
        "trial",
        "version",
        "volumeAgreement",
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
      create_subscription_on_acceptance: value.createSubscriptionOnAcceptance,
      currency: value.currency,
      custom_properties: value.customProperties,
      customer: value.customer,
      customer_actions:
        value.customerActions != null
          ? CustomerActionsSerializer.serialize(value.customerActions)
          : value.customerActions,
      end_date: value.endDate,
      expires_at: value.expiresAt,
      hubspot_deal_id: value.hubspotDealId,
      internal_notes: value.internalNotes,
      invoicing:
        value.invoicing != null
          ? QuoteInvoicingInputSerializer.serialize(value.invoicing)
          : undefined,
      levels: value.levels,
      minimum:
        value.minimum != null
          ? QuoteMinimumInputSerializer.serialize(value.minimum)
          : value.minimum,
      number: value.number,
      offer:
        value.offer != null
          ? SubscriptionOfferInputSerializer.serialize(value.offer)
          : value.offer,
      option: value.option,
      overview: value.overview,
      payment_methods:
        value.paymentMethods != null
          ? PaymentMethodsSerializer.serialize(value.paymentMethods)
          : value.paymentMethods,
      phases:
        value.phases != null
          ? value.phases.map((item: any) => CreatePhaseSerializer.serialize(item))
          : value.phases,
      plan: value.plan,
      quantities: value.quantities,
      sections:
        value.sections != null
          ? value.sections.map((item: any) => QuoteSectionSerializer.serialize(item))
          : undefined,
      signers:
        value.signers != null
          ? QuoteSignersSerializer.serialize(value.signers)
          : undefined,
      start_date: value.startDate,
      term: value.term != null ? QuoteTermSerializer.serialize(value.term) : value.term,
      terms: value.terms,
      trial:
        value.trial != null ? QuoteTrialSerializer.serialize(value.trial) : value.trial,
      version: value.version,
      volume_agreement: value.volumeAgreement,
    };
  },
};
