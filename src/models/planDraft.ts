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
import { type Charge, ChargeSerializer } from "./charge.js";
import { type CreditRule, CreditRuleSerializer } from "./creditRule.js";
import { type EntitlementInput, EntitlementInputSerializer } from "./entitlementInput.js";
import { type Minimum, MinimumSerializer } from "./minimum.js";
import { type OptionInput, OptionInputSerializer } from "./optionInput.js";
import { type PlanPhase, PlanPhaseSerializer } from "./planPhase.js";
import { type QuoteTerm, QuoteTermSerializer } from "./quoteTerm.js";
import { type VersionAddOn, VersionAddOnSerializer } from "./versionAddOn.js";
import { type VersionStatus, VersionStatusSerializer } from "./versionStatus.js";
/** The full desired state of a draft. */
export interface PlanDraft {
  /** The add-ons a subscription to the version may hold, 100 at most. */
  addOns?: VersionAddOn[] | undefined;
  /** 1 or more; none: until cancelled. */
  billingCycles?: number | null | undefined;
  /**
   * What the version bills, 100 charges at most. Each price names an option by alias, or
   * `*` for every one.
   */
  charges?: Charge[] | undefined;
  /** Read-only: taken and ignored, so a version read is written back as is. */
  creditRules?: CreditRule[] | null | undefined;
  /** The default currency; the first price's when left out. */
  currency?: string | null | undefined;
  /**
   * The version's rows (`set`); left out, those of the version replaced are carried over,
   * sent (even `[]`) they replace them.
   */
  entitlements?: EntitlementInput[] | null | undefined;
  /** A floor on what a subscription is billed each period, in the version's currency. */
  minimum?: Minimum | null | undefined;
  /** Days an invoice is due after it is issued, 0 to 365; 0 when left out. */
  netTerms?: number | undefined;
  /** The version's own, read-only: taken and ignored, so a version read is written back as is. */
  number?: number | null | undefined;
  /** One "Standard" option when left out; 20 at most. */
  options?: OptionInput[] | undefined;
  /**
   * Taken and ignored, so a version read is written back as is: written with
   * `PUT …/draft/phases`, and kept from the version the draft replaces.
   */
  phases?: PlanPhase[] | null | undefined;
  /** The version's own, read-only: taken and ignored, so a version read is written back as is. */
  status?: VersionStatus | null | undefined;
  /** Its prices include tax; `false` when left out. */
  taxInclusive?: boolean | undefined;
  /**
   * Taken and ignored, so a version read is written back as is: written with
   * `PUT …/draft/term`, and kept from the version the draft replaces.
   */
  term?: QuoteTerm | null | undefined;
}

/** Converts `PlanDraft` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanDraftSerializer = {
  parse(json: any, path = "$"): PlanDraft {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_ons",
        "billing_cycles",
        "charges",
        "credit_rules",
        "currency",
        "entitlements",
        "minimum",
        "net_terms",
        "number",
        "options",
        "phases",
        "status",
        "tax_inclusive",
        "term",
      ]),
      addOns:
        json["add_ons"] != null
          ? decodeList(
              json["add_ons"],
              path,
              "add_ons",
              (item: any, p: string, i: number) =>
                VersionAddOnSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      billingCycles:
        json["billing_cycles"] != null
          ? decodeInteger(json["billing_cycles"], path, "billing_cycles")
          : json["billing_cycles"],
      charges:
        json["charges"] != null
          ? decodeList(
              json["charges"],
              path,
              "charges",
              (item: any, p: string, i: number) =>
                ChargeSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      creditRules:
        json["credit_rules"] != null
          ? decodeList(
              json["credit_rules"],
              path,
              "credit_rules",
              (item: any, p: string, i: number) =>
                CreditRuleSerializer.parse(item, decodePath(p, i))
            )
          : json["credit_rules"],
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : json["currency"],
      entitlements:
        json["entitlements"] != null
          ? decodeList(
              json["entitlements"],
              path,
              "entitlements",
              (item: any, p: string, i: number) =>
                EntitlementInputSerializer.parse(item, decodePath(p, i))
            )
          : json["entitlements"],
      minimum:
        json["minimum"] != null
          ? MinimumSerializer.parse(json["minimum"], decodePath(path, "minimum"))
          : json["minimum"],
      netTerms:
        json["net_terms"] != null
          ? decodeInteger(json["net_terms"], path, "net_terms")
          : undefined,
      number:
        json["number"] != null
          ? decodeInteger(json["number"], path, "number")
          : json["number"],
      options:
        json["options"] != null
          ? decodeList(
              json["options"],
              path,
              "options",
              (item: any, p: string, i: number) =>
                OptionInputSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      phases:
        json["phases"] != null
          ? decodeList(
              json["phases"],
              path,
              "phases",
              (item: any, p: string, i: number) =>
                PlanPhaseSerializer.parse(item, decodePath(p, i))
            )
          : json["phases"],
      status:
        json["status"] != null
          ? VersionStatusSerializer.parse(json["status"], decodePath(path, "status"))
          : json["status"],
      taxInclusive:
        json["tax_inclusive"] != null
          ? decodeBoolean(json["tax_inclusive"], path, "tax_inclusive")
          : undefined,
      term:
        json["term"] != null
          ? QuoteTermSerializer.parse(json["term"], decodePath(path, "term"))
          : json["term"],
    };
  },

  serialize(value: PlanDraft): any {
    return {
      ...extraProperties(value, [
        "addOns",
        "billingCycles",
        "charges",
        "creditRules",
        "currency",
        "entitlements",
        "minimum",
        "netTerms",
        "number",
        "options",
        "phases",
        "status",
        "taxInclusive",
        "term",
      ]),
      add_ons:
        value.addOns != null
          ? value.addOns.map((item: any) => VersionAddOnSerializer.serialize(item))
          : undefined,
      billing_cycles: value.billingCycles,
      charges:
        value.charges != null
          ? value.charges.map((item: any) => ChargeSerializer.serialize(item))
          : undefined,
      credit_rules:
        value.creditRules != null
          ? value.creditRules.map((item: any) => CreditRuleSerializer.serialize(item))
          : value.creditRules,
      currency: value.currency,
      entitlements:
        value.entitlements != null
          ? value.entitlements.map((item: any) =>
              EntitlementInputSerializer.serialize(item)
            )
          : value.entitlements,
      minimum:
        value.minimum != null
          ? MinimumSerializer.serialize(value.minimum)
          : value.minimum,
      net_terms: value.netTerms,
      number: value.number,
      options:
        value.options != null
          ? value.options.map((item: any) => OptionInputSerializer.serialize(item))
          : undefined,
      phases:
        value.phases != null
          ? value.phases.map((item: any) => PlanPhaseSerializer.serialize(item))
          : value.phases,
      status:
        value.status != null
          ? VersionStatusSerializer.serialize(value.status)
          : value.status,
      tax_inclusive: value.taxInclusive,
      term: value.term != null ? QuoteTermSerializer.serialize(value.term) : value.term,
    };
  },
};
