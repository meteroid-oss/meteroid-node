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
import { type Entitlement, EntitlementSerializer } from "./entitlement.js";
import { type Minimum, MinimumSerializer } from "./minimum.js";
import { type PlanOption, PlanOptionSerializer } from "./planOption.js";
import { type PlanPhase, PlanPhaseSerializer } from "./planPhase.js";
import { type QuoteTerm, QuoteTermSerializer } from "./quoteTerm.js";
import { type VersionAddOn, VersionAddOnSerializer } from "./versionAddOn.js";
import { type VersionStatus, VersionStatusSerializer } from "./versionStatus.js";
/**
 * A version of a plan: its options, charges, terms and rows. A published version never
 * changes; a change is written in the draft and published as the next version.
 */
export interface PlanVersion {
  /** The add-ons a subscription to the version may hold. */
  addOns: VersionAddOn[];
  /** How many periods a subscription runs; none: until cancelled. */
  billingCycles?: number | undefined;
  /** What the version bills, in the order written, each charge in its canonical composition. */
  charges: Charge[];
  /**
   * What usage priced in each credit unit its prices refer to does once the customer's credit
   * in it runs out. Read only.
   */
  creditRules?: CreditRule[] | undefined;
  /**
   * The version's default currency: its minimum's, and what it is shown in first. Unused
   * for a plan that bills nothing (free, or nothing priced): it is sold in every currency.
   */
  currency: string;
  /** The version's rows, canonical. */
  entitlements: Entitlement[];
  /** A floor on what a subscription is billed each period; none: no floor. */
  minimum?: Minimum | undefined;
  /** Days an invoice is due after it is issued. */
  netTerms: number;
  /** 1 for the first version, counting up. */
  number: number;
  /** By position; the first is the default. */
  options: PlanOption[];
  /**
   * Its phase template: the price schedule a subscription to it follows from its billing
   * start, unless its creation states its own phases. Absent when none. Written with
   * `PUT /plans/{id_or_code}/draft/phases`.
   */
  phases?: PlanPhase[] | undefined;
  /** Draft, active or superseded. */
  status: VersionStatus;
  /** Its prices include tax. */
  taxInclusive: boolean;
  /**
   * The contract term a subscription to it signs, unless its creation states its own. Absent
   * when none. Written with `PUT /plans/{id_or_code}/draft/term`.
   */
  term?: QuoteTerm | undefined;
}

/** Converts `PlanVersion` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanVersionSerializer = {
  parse(json: any, path = "$"): PlanVersion {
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
      addOns: decodeList(
        json["add_ons"],
        path,
        "add_ons",
        (item: any, p: string, i: number) =>
          VersionAddOnSerializer.parse(item, decodePath(p, i))
      ),
      billingCycles:
        json["billing_cycles"] != null
          ? decodeInteger(json["billing_cycles"], path, "billing_cycles")
          : undefined,
      charges: decodeList(
        json["charges"],
        path,
        "charges",
        (item: any, p: string, i: number) =>
          ChargeSerializer.parse(item, decodePath(p, i))
      ),
      creditRules:
        json["credit_rules"] != null
          ? decodeList(
              json["credit_rules"],
              path,
              "credit_rules",
              (item: any, p: string, i: number) =>
                CreditRuleSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      currency: decodeString(json["currency"], path, "currency"),
      entitlements: decodeList(
        json["entitlements"],
        path,
        "entitlements",
        (item: any, p: string, i: number) =>
          EntitlementSerializer.parse(item, decodePath(p, i))
      ),
      minimum:
        json["minimum"] != null
          ? MinimumSerializer.parse(json["minimum"], decodePath(path, "minimum"))
          : undefined,
      netTerms: decodeInteger(json["net_terms"], path, "net_terms"),
      number: decodeInteger(json["number"], path, "number"),
      options: decodeList(
        json["options"],
        path,
        "options",
        (item: any, p: string, i: number) =>
          PlanOptionSerializer.parse(item, decodePath(p, i))
      ),
      phases:
        json["phases"] != null
          ? decodeList(
              json["phases"],
              path,
              "phases",
              (item: any, p: string, i: number) =>
                PlanPhaseSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      status: VersionStatusSerializer.parse(json["status"], decodePath(path, "status")),
      taxInclusive: decodeBoolean(json["tax_inclusive"], path, "tax_inclusive"),
      term:
        json["term"] != null
          ? QuoteTermSerializer.parse(json["term"], decodePath(path, "term"))
          : undefined,
    };
  },

  serialize(value: PlanVersion): any {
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
      add_ons: value.addOns.map((item: any) => VersionAddOnSerializer.serialize(item)),
      billing_cycles: value.billingCycles,
      charges: value.charges.map((item: any) => ChargeSerializer.serialize(item)),
      credit_rules:
        value.creditRules != null
          ? value.creditRules.map((item: any) => CreditRuleSerializer.serialize(item))
          : undefined,
      currency: value.currency,
      entitlements: value.entitlements.map((item: any) =>
        EntitlementSerializer.serialize(item)
      ),
      minimum:
        value.minimum != null ? MinimumSerializer.serialize(value.minimum) : undefined,
      net_terms: value.netTerms,
      number: value.number,
      options: value.options.map((item: any) => PlanOptionSerializer.serialize(item)),
      phases:
        value.phases != null
          ? value.phases.map((item: any) => PlanPhaseSerializer.serialize(item))
          : undefined,
      status: VersionStatusSerializer.serialize(value.status),
      tax_inclusive: value.taxInclusive,
      term: value.term != null ? QuoteTermSerializer.serialize(value.term) : undefined,
    };
  },
};
