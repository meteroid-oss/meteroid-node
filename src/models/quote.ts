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
import { type ConversionError, ConversionErrorSerializer } from "./conversionError.js";
import { type CouponRef, CouponRefSerializer } from "./couponRef.js";
import { type CustomerActions, CustomerActionsSerializer } from "./customerActions.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type Minimum, MinimumSerializer } from "./minimum.js";
import { type PaymentMethods, PaymentMethodsSerializer } from "./paymentMethods.js";
import { type PlanRef, PlanRefSerializer } from "./planRef.js";
import { type QuoteApproval, QuoteApprovalSerializer } from "./quoteApproval.js";
import { type QuoteCharge, QuoteChargeSerializer } from "./quoteCharge.js";
import { type QuoteId, QuoteIdSerializer } from "./quoteId.js";
import { type QuoteInvoicing, QuoteInvoicingSerializer } from "./quoteInvoicing.js";
import { type QuoteOfferGrants, QuoteOfferGrantsSerializer } from "./quoteOfferGrants.js";
import { type QuotePhase, QuotePhaseSerializer } from "./quotePhase.js";
import { type QuoteSection, QuoteSectionSerializer } from "./quoteSection.js";
import { type QuoteSignature, QuoteSignatureSerializer } from "./quoteSignature.js";
import { type QuoteSigners, QuoteSignersSerializer } from "./quoteSigners.js";
import { type QuoteStatus, QuoteStatusSerializer } from "./quoteStatus.js";
import { type QuoteTerm, QuoteTermSerializer } from "./quoteTerm.js";
import { type QuoteTotals, QuoteTotalsSerializer } from "./quoteTotals.js";
import { type QuoteTrial, QuoteTrialSerializer } from "./quoteTrial.js";
import { type QuotedAddOn, QuotedAddOnSerializer } from "./quotedAddOn.js";
import {
  type SubscriptionOfferInput,
  SubscriptionOfferInputSerializer,
} from "./subscriptionOfferInput.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
import {
  type VolumeAgreementRef,
  VolumeAgreementRefSerializer,
} from "./volumeAgreementRef.js";
/**
 * A quote. Lists carry what the quote itself holds; `charges`, `add_ons`, `coupons`,
 * `minimum`, `phases`, `term`, `signatures` and `totals` are read on a single one.
 */
export interface Quote {
  acceptedAt?: Date | undefined;
  activation: Activation;
  addOns?: QuotedAddOn[] | undefined;
  approval: QuoteApproval;
  billingDayAnchor?: number | undefined;
  charges?: QuoteCharge[] | undefined;
  conversionError?: ConversionError | undefined;
  convertedAt?: Date | undefined;
  coupons?: CouponRef[] | undefined;
  /** Accepted, it converts into its subscription at once. */
  createSubscriptionOnAcceptance: boolean;
  createdAt: Date;
  currency: string;
  /** Values of the tenant's quote properties, by key. */
  customProperties: { [key: string]: unknown };
  customer: CustomerRef;
  customerActions: CustomerActions;
  declineReason?: string | undefined;
  declinedAt?: Date | undefined;
  endDate?: string | undefined;
  expiresAt?: Date | undefined;
  hubspotDealId?: string | undefined;
  /** The quote's id, `quo_…`. */
  id: QuoteId;
  /** Never shown to the customer. */
  internalNotes?: string | undefined;
  invoicing: QuoteInvoicing;
  /**
   * The level of each usage-levels charge, by product code, as the usage it includes:
   * `{"api": "10000"}`.
   */
  levels?: { [key: string]: string } | undefined;
  minimum?: Minimum | undefined;
  number: string;
  /**
   * The offer it states, as written: its plan's start offer (`plan`), `none`, or a catalog
   * offer. Read on a single one.
   */
  offer?: SubscriptionOfferInput | undefined;
  /**
   * What its offer gives the subscription: frozen when the quote is sent, else as the offer
   * stands. Absent when it states none; read on a single one.
   */
  offerGrants?: QuoteOfferGrants | undefined;
  /** Markdown before the pricing. */
  overview?: string | undefined;
  /** How its subscription's invoices are paid; absent: as its invoicing entity offers. */
  paymentMethods?: PaymentMethods | undefined;
  /** Its price schedule. */
  phases?: QuotePhase[] | undefined;
  /** The plan, with the version and option it sells. */
  plan: PlanRef;
  /**
   * The starting count of each managed quantity its seat charges count, by code:
   * `{"users": "12"}`.
   */
  quantities?: { [key: string]: string } | undefined;
  sections: QuoteSection[];
  sentAt?: Date | undefined;
  signatures?: QuoteSignature[] | undefined;
  signers: QuoteSigners;
  /** The day its subscription starts; the acceptance's when absent. */
  startDate?: string | undefined;
  status: QuoteStatus;
  /** The subscription it converted to. */
  subscription?: SubscriptionRef | undefined;
  term?: QuoteTerm | undefined;
  /** Markdown after the pricing. */
  terms?: string | undefined;
  totals?: QuoteTotals | undefined;
  trial?: QuoteTrial | undefined;
  updatedAt: Date;
  /** The volume agreement its subscription joins; read on a single one. */
  volumeAgreement?: VolumeAgreementRef | undefined;
  /**
   * What its subscription would be accepted with, as created or replaced:
   * `plan_sold_for_mismatch`, `metric_not_attributed`.
   */
  warnings?: string[] | undefined;
}

/** Converts `Quote` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteSerializer = {
  parse(json: any, path = "$"): Quote {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "accepted_at",
        "activation",
        "add_ons",
        "approval",
        "billing_day_anchor",
        "charges",
        "conversion_error",
        "converted_at",
        "coupons",
        "create_subscription_on_acceptance",
        "created_at",
        "currency",
        "custom_properties",
        "customer",
        "customer_actions",
        "decline_reason",
        "declined_at",
        "end_date",
        "expires_at",
        "hubspot_deal_id",
        "id",
        "internal_notes",
        "invoicing",
        "levels",
        "minimum",
        "number",
        "offer",
        "offer_grants",
        "overview",
        "payment_methods",
        "phases",
        "plan",
        "quantities",
        "sections",
        "sent_at",
        "signatures",
        "signers",
        "start_date",
        "status",
        "subscription",
        "term",
        "terms",
        "totals",
        "trial",
        "updated_at",
        "volume_agreement",
        "warnings",
      ]),
      acceptedAt:
        json["accepted_at"] != null
          ? decodeDateTime(json["accepted_at"], path, "accepted_at")
          : undefined,
      activation: ActivationSerializer.parse(
        json["activation"],
        decodePath(path, "activation")
      ),
      addOns:
        json["add_ons"] != null
          ? decodeList(
              json["add_ons"],
              path,
              "add_ons",
              (item: any, p: string, i: number) =>
                QuotedAddOnSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      approval: QuoteApprovalSerializer.parse(
        json["approval"],
        decodePath(path, "approval")
      ),
      billingDayAnchor:
        json["billing_day_anchor"] != null
          ? decodeInteger(json["billing_day_anchor"], path, "billing_day_anchor")
          : undefined,
      charges:
        json["charges"] != null
          ? decodeList(
              json["charges"],
              path,
              "charges",
              (item: any, p: string, i: number) =>
                QuoteChargeSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      conversionError:
        json["conversion_error"] != null
          ? ConversionErrorSerializer.parse(
              json["conversion_error"],
              decodePath(path, "conversion_error")
            )
          : undefined,
      convertedAt:
        json["converted_at"] != null
          ? decodeDateTime(json["converted_at"], path, "converted_at")
          : undefined,
      coupons:
        json["coupons"] != null
          ? decodeList(
              json["coupons"],
              path,
              "coupons",
              (item: any, p: string, i: number) =>
                CouponRefSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      createSubscriptionOnAcceptance: decodeBoolean(
        json["create_subscription_on_acceptance"],
        path,
        "create_subscription_on_acceptance"
      ),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      currency: decodeString(json["currency"], path, "currency"),
      customProperties: decodeMap(
        json["custom_properties"],
        path,
        "custom_properties",
        (entry: any) => entry
      ),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      customerActions: CustomerActionsSerializer.parse(
        json["customer_actions"],
        decodePath(path, "customer_actions")
      ),
      declineReason:
        json["decline_reason"] != null
          ? decodeString(json["decline_reason"], path, "decline_reason")
          : undefined,
      declinedAt:
        json["declined_at"] != null
          ? decodeDateTime(json["declined_at"], path, "declined_at")
          : undefined,
      endDate:
        json["end_date"] != null
          ? decodeString(json["end_date"], path, "end_date")
          : undefined,
      expiresAt:
        json["expires_at"] != null
          ? decodeDateTime(json["expires_at"], path, "expires_at")
          : undefined,
      hubspotDealId:
        json["hubspot_deal_id"] != null
          ? decodeString(json["hubspot_deal_id"], path, "hubspot_deal_id")
          : undefined,
      id: QuoteIdSerializer.parse(json["id"], decodePath(path, "id")),
      internalNotes:
        json["internal_notes"] != null
          ? decodeString(json["internal_notes"], path, "internal_notes")
          : undefined,
      invoicing: QuoteInvoicingSerializer.parse(
        json["invoicing"],
        decodePath(path, "invoicing")
      ),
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
          ? MinimumSerializer.parse(json["minimum"], decodePath(path, "minimum"))
          : undefined,
      number: decodeString(json["number"], path, "number"),
      offer:
        json["offer"] != null
          ? SubscriptionOfferInputSerializer.parse(
              json["offer"],
              decodePath(path, "offer")
            )
          : undefined,
      offerGrants:
        json["offer_grants"] != null
          ? QuoteOfferGrantsSerializer.parse(
              json["offer_grants"],
              decodePath(path, "offer_grants")
            )
          : undefined,
      overview:
        json["overview"] != null
          ? decodeString(json["overview"], path, "overview")
          : undefined,
      paymentMethods:
        json["payment_methods"] != null
          ? PaymentMethodsSerializer.parse(
              json["payment_methods"],
              decodePath(path, "payment_methods")
            )
          : undefined,
      phases:
        json["phases"] != null
          ? decodeList(
              json["phases"],
              path,
              "phases",
              (item: any, p: string, i: number) =>
                QuotePhaseSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      plan: PlanRefSerializer.parse(json["plan"], decodePath(path, "plan")),
      quantities:
        json["quantities"] != null
          ? decodeMap(
              json["quantities"],
              path,
              "quantities",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : undefined,
      sections: decodeList(
        json["sections"],
        path,
        "sections",
        (item: any, p: string, i: number) =>
          QuoteSectionSerializer.parse(item, decodePath(p, i))
      ),
      sentAt:
        json["sent_at"] != null
          ? decodeDateTime(json["sent_at"], path, "sent_at")
          : undefined,
      signatures:
        json["signatures"] != null
          ? decodeList(
              json["signatures"],
              path,
              "signatures",
              (item: any, p: string, i: number) =>
                QuoteSignatureSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      signers: QuoteSignersSerializer.parse(json["signers"], decodePath(path, "signers")),
      startDate:
        json["start_date"] != null
          ? decodeString(json["start_date"], path, "start_date")
          : undefined,
      status: QuoteStatusSerializer.parse(json["status"], decodePath(path, "status")),
      subscription:
        json["subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["subscription"],
              decodePath(path, "subscription")
            )
          : undefined,
      term:
        json["term"] != null
          ? QuoteTermSerializer.parse(json["term"], decodePath(path, "term"))
          : undefined,
      terms:
        json["terms"] != null ? decodeString(json["terms"], path, "terms") : undefined,
      totals:
        json["totals"] != null
          ? QuoteTotalsSerializer.parse(json["totals"], decodePath(path, "totals"))
          : undefined,
      trial:
        json["trial"] != null
          ? QuoteTrialSerializer.parse(json["trial"], decodePath(path, "trial"))
          : undefined,
      updatedAt: decodeDateTime(json["updated_at"], path, "updated_at"),
      volumeAgreement:
        json["volume_agreement"] != null
          ? VolumeAgreementRefSerializer.parse(
              json["volume_agreement"],
              decodePath(path, "volume_agreement")
            )
          : undefined,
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

  serialize(value: Quote): any {
    return {
      ...extraProperties(value, [
        "acceptedAt",
        "activation",
        "addOns",
        "approval",
        "billingDayAnchor",
        "charges",
        "conversionError",
        "convertedAt",
        "coupons",
        "createSubscriptionOnAcceptance",
        "createdAt",
        "currency",
        "customProperties",
        "customer",
        "customerActions",
        "declineReason",
        "declinedAt",
        "endDate",
        "expiresAt",
        "hubspotDealId",
        "id",
        "internalNotes",
        "invoicing",
        "levels",
        "minimum",
        "number",
        "offer",
        "offerGrants",
        "overview",
        "paymentMethods",
        "phases",
        "plan",
        "quantities",
        "sections",
        "sentAt",
        "signatures",
        "signers",
        "startDate",
        "status",
        "subscription",
        "term",
        "terms",
        "totals",
        "trial",
        "updatedAt",
        "volumeAgreement",
        "warnings",
      ]),
      accepted_at: value.acceptedAt,
      activation: ActivationSerializer.serialize(value.activation),
      add_ons:
        value.addOns != null
          ? value.addOns.map((item: any) => QuotedAddOnSerializer.serialize(item))
          : undefined,
      approval: QuoteApprovalSerializer.serialize(value.approval),
      billing_day_anchor: value.billingDayAnchor,
      charges:
        value.charges != null
          ? value.charges.map((item: any) => QuoteChargeSerializer.serialize(item))
          : undefined,
      conversion_error:
        value.conversionError != null
          ? ConversionErrorSerializer.serialize(value.conversionError)
          : undefined,
      converted_at: value.convertedAt,
      coupons:
        value.coupons != null
          ? value.coupons.map((item: any) => CouponRefSerializer.serialize(item))
          : undefined,
      create_subscription_on_acceptance: value.createSubscriptionOnAcceptance,
      created_at: value.createdAt,
      currency: value.currency,
      custom_properties: value.customProperties,
      customer: CustomerRefSerializer.serialize(value.customer),
      customer_actions: CustomerActionsSerializer.serialize(value.customerActions),
      decline_reason: value.declineReason,
      declined_at: value.declinedAt,
      end_date: value.endDate,
      expires_at: value.expiresAt,
      hubspot_deal_id: value.hubspotDealId,
      id: QuoteIdSerializer.serialize(value.id),
      internal_notes: value.internalNotes,
      invoicing: QuoteInvoicingSerializer.serialize(value.invoicing),
      levels: value.levels,
      minimum:
        value.minimum != null ? MinimumSerializer.serialize(value.minimum) : undefined,
      number: value.number,
      offer:
        value.offer != null
          ? SubscriptionOfferInputSerializer.serialize(value.offer)
          : undefined,
      offer_grants:
        value.offerGrants != null
          ? QuoteOfferGrantsSerializer.serialize(value.offerGrants)
          : undefined,
      overview: value.overview,
      payment_methods:
        value.paymentMethods != null
          ? PaymentMethodsSerializer.serialize(value.paymentMethods)
          : undefined,
      phases:
        value.phases != null
          ? value.phases.map((item: any) => QuotePhaseSerializer.serialize(item))
          : undefined,
      plan: PlanRefSerializer.serialize(value.plan),
      quantities: value.quantities,
      sections: value.sections.map((item: any) => QuoteSectionSerializer.serialize(item)),
      sent_at: value.sentAt,
      signatures:
        value.signatures != null
          ? value.signatures.map((item: any) => QuoteSignatureSerializer.serialize(item))
          : undefined,
      signers: QuoteSignersSerializer.serialize(value.signers),
      start_date: value.startDate,
      status: QuoteStatusSerializer.serialize(value.status),
      subscription:
        value.subscription != null
          ? SubscriptionRefSerializer.serialize(value.subscription)
          : undefined,
      term: value.term != null ? QuoteTermSerializer.serialize(value.term) : undefined,
      terms: value.terms,
      totals:
        value.totals != null ? QuoteTotalsSerializer.serialize(value.totals) : undefined,
      trial:
        value.trial != null ? QuoteTrialSerializer.serialize(value.trial) : undefined,
      updated_at: value.updatedAt,
      volume_agreement:
        value.volumeAgreement != null
          ? VolumeAgreementRefSerializer.serialize(value.volumeAgreement)
          : undefined,
      warnings: value.warnings,
    };
  },
};
