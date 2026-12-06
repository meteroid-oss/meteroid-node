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
import { type Cadence, CadenceSerializer } from "./cadence.js";
import { type CurrentPeriod, CurrentPeriodSerializer } from "./currentPeriod.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type Dates, DatesSerializer } from "./dates.js";
import { type Invoicing, InvoicingSerializer } from "./invoicing.js";
import { type Money, MoneySerializer } from "./money.js";
import { type PaymentMethods, PaymentMethodsSerializer } from "./paymentMethods.js";
import { type PlanRef, PlanRefSerializer } from "./planRef.js";
import { type ResourceRef, ResourceRefSerializer } from "./resourceRef.js";
import {
  type SubscriptionGrant,
  SubscriptionGrantSerializer,
} from "./subscriptionGrant.js";
import { type SubscriptionId, SubscriptionIdSerializer } from "./subscriptionId.js";
import {
  type SubscriptionStatus,
  SubscriptionStatusSerializer,
} from "./subscriptionStatus.js";
import {
  type SubscriptionTrial,
  SubscriptionTrialSerializer,
} from "./subscriptionTrial.js";
/**
 * A subscription as lists read it: what the subscription itself holds. A single read adds
 * its charges, levels, quantities, add-ons, coupons, schedule, cancellation, minimum and portal
 * (`Subscription`).
 */
export interface SubscriptionSummary {
  /** What starts it. */
  activation: Activation;
  /**
   * The day of the month its periods start on, 1 to 31 (a shorter month starts its period on
   * its last day).
   */
  billingDayAnchor: number;
  /** How often it renews. */
  cadence: Cadence;
  /** When it was created. */
  createdAt: Date;
  /**
   * What it is billed in (ISO 4217). A subscription billing nothing follows its customer's
   * currency until it bills (`currency_provisional`).
   */
  currency: string;
  /**
   * Its currency follows its customer's: it bills nothing yet, and the first money it bills
   * fixes it (ADR-0028).
   */
  currencyProvisional: boolean;
  /** The billing period it is in. */
  currentPeriod: CurrentPeriod;
  /** Values of the tenant's subscription properties, by key. */
  customProperties: { [key: string]: unknown };
  /** The customer billed. */
  customer: CustomerRef;
  /** Its start, end, billing start, activation and ending. */
  dates: Dates;
  /** The integrator's own id, unique per tenant; paths take it in place of the id. */
  externalId?: string | undefined;
  /**
   * What the offers applied to it give: each grant with its window, where it came from and
   * what it wrote.
   */
  grants: SubscriptionGrant[];
  /** The subscription's id, `sub_…`. */
  id: SubscriptionId;
  /** How it is invoiced. */
  invoicing: Invoicing;
  /** Monthly recurring revenue, tax excluded. */
  mrr: Money;
  /** How its invoices are paid; absent: as its invoicing entity offers. */
  paymentMethods?: PaymentMethods | undefined;
  /** The plan, with the version and option it is on. */
  plan: PlanRef;
  /**
   * The stored resource it is for (a workspace, a project), fixed once active: it bills the
   * metrics attributed to that resource's type, for the events carrying its key value. Absent:
   * the whole customer.
   */
  resource?: ResourceRef | undefined;
  /** Where it is in its life. */
  status: SubscriptionStatus;
  /** Its prices are quoted tax included (its plan version's, when it was created). */
  taxInclusive: boolean;
  /** Its trial; absent when it has none. */
  trial?: SubscriptionTrial | undefined;
  /** When it, or anything read of it, last changed. */
  updatedAt: Date;
}

/** Converts `SubscriptionSummary` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionSummarySerializer = {
  parse(json: any, path = "$"): SubscriptionSummary {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "activation",
        "billing_day_anchor",
        "cadence",
        "created_at",
        "currency",
        "currency_provisional",
        "current_period",
        "custom_properties",
        "customer",
        "dates",
        "external_id",
        "grants",
        "id",
        "invoicing",
        "mrr",
        "payment_methods",
        "plan",
        "resource",
        "status",
        "tax_inclusive",
        "trial",
        "updated_at",
      ]),
      activation: ActivationSerializer.parse(
        json["activation"],
        decodePath(path, "activation")
      ),
      billingDayAnchor: decodeInteger(
        json["billing_day_anchor"],
        path,
        "billing_day_anchor"
      ),
      cadence: CadenceSerializer.parse(json["cadence"], decodePath(path, "cadence")),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      currency: decodeString(json["currency"], path, "currency"),
      currencyProvisional: decodeBoolean(
        json["currency_provisional"],
        path,
        "currency_provisional"
      ),
      currentPeriod: CurrentPeriodSerializer.parse(
        json["current_period"],
        decodePath(path, "current_period")
      ),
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
      dates: DatesSerializer.parse(json["dates"], decodePath(path, "dates")),
      externalId:
        json["external_id"] != null
          ? decodeString(json["external_id"], path, "external_id")
          : undefined,
      grants: decodeList(
        json["grants"],
        path,
        "grants",
        (item: any, p: string, i: number) =>
          SubscriptionGrantSerializer.parse(item, decodePath(p, i))
      ),
      id: SubscriptionIdSerializer.parse(json["id"], decodePath(path, "id")),
      invoicing: InvoicingSerializer.parse(
        json["invoicing"],
        decodePath(path, "invoicing")
      ),
      mrr: MoneySerializer.parse(json["mrr"], decodePath(path, "mrr")),
      paymentMethods:
        json["payment_methods"] != null
          ? PaymentMethodsSerializer.parse(
              json["payment_methods"],
              decodePath(path, "payment_methods")
            )
          : undefined,
      plan: PlanRefSerializer.parse(json["plan"], decodePath(path, "plan")),
      resource:
        json["resource"] != null
          ? ResourceRefSerializer.parse(json["resource"], decodePath(path, "resource"))
          : undefined,
      status: SubscriptionStatusSerializer.parse(
        json["status"],
        decodePath(path, "status")
      ),
      taxInclusive: decodeBoolean(json["tax_inclusive"], path, "tax_inclusive"),
      trial:
        json["trial"] != null
          ? SubscriptionTrialSerializer.parse(json["trial"], decodePath(path, "trial"))
          : undefined,
      updatedAt: decodeDateTime(json["updated_at"], path, "updated_at"),
    };
  },

  serialize(value: SubscriptionSummary): any {
    return {
      ...extraProperties(value, [
        "activation",
        "billingDayAnchor",
        "cadence",
        "createdAt",
        "currency",
        "currencyProvisional",
        "currentPeriod",
        "customProperties",
        "customer",
        "dates",
        "externalId",
        "grants",
        "id",
        "invoicing",
        "mrr",
        "paymentMethods",
        "plan",
        "resource",
        "status",
        "taxInclusive",
        "trial",
        "updatedAt",
      ]),
      activation: ActivationSerializer.serialize(value.activation),
      billing_day_anchor: value.billingDayAnchor,
      cadence: CadenceSerializer.serialize(value.cadence),
      created_at: value.createdAt,
      currency: value.currency,
      currency_provisional: value.currencyProvisional,
      current_period: CurrentPeriodSerializer.serialize(value.currentPeriod),
      custom_properties: value.customProperties,
      customer: CustomerRefSerializer.serialize(value.customer),
      dates: DatesSerializer.serialize(value.dates),
      external_id: value.externalId,
      grants: value.grants.map((item: any) =>
        SubscriptionGrantSerializer.serialize(item)
      ),
      id: SubscriptionIdSerializer.serialize(value.id),
      invoicing: InvoicingSerializer.serialize(value.invoicing),
      mrr: MoneySerializer.serialize(value.mrr),
      payment_methods:
        value.paymentMethods != null
          ? PaymentMethodsSerializer.serialize(value.paymentMethods)
          : undefined,
      plan: PlanRefSerializer.serialize(value.plan),
      resource:
        value.resource != null
          ? ResourceRefSerializer.serialize(value.resource)
          : undefined,
      status: SubscriptionStatusSerializer.serialize(value.status),
      tax_inclusive: value.taxInclusive,
      trial:
        value.trial != null
          ? SubscriptionTrialSerializer.serialize(value.trial)
          : undefined,
      updated_at: value.updatedAt,
    };
  },
};
