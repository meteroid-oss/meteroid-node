// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import {
  type FirstChargeEstimate,
  FirstChargeEstimateSerializer,
} from "./firstChargeEstimate.js";
import { type Subscription, SubscriptionSerializer } from "./subscription.js";
/**
 * A subscription's trial ends within 7 days, once per trial end (at its start when it is
 * shorter).
 */
export interface TrialEndingEventData {
  /**
   * When billing starts, the trial converting at its end; absent when its end cancels the
   * subscription, switches plan or waits for a decision.
   */
  billingStartDate?: string | undefined;
  customer: CustomerRef;
  /** The trial's end, exclusive. */
  endDate: string;
  /** What the trial's end is estimated to charge first, when it converts. */
  firstChargeEstimate?: FirstChargeEstimate | undefined;
  /** Whether the subscription has a payment method it is charged or invoiced with. */
  hasPaymentMethod: boolean;
  /** The subscription, as `GET /subscriptions/{id}` reads it. */
  subscription: Subscription;
}

/** Converts `TrialEndingEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialEndingEventDataSerializer = {
  parse(json: any, path = "$"): TrialEndingEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "billing_start_date",
        "customer",
        "end_date",
        "first_charge_estimate",
        "has_payment_method",
        "subscription",
      ]),
      billingStartDate:
        json["billing_start_date"] != null
          ? decodeString(json["billing_start_date"], path, "billing_start_date")
          : undefined,
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      endDate: decodeString(json["end_date"], path, "end_date"),
      firstChargeEstimate:
        json["first_charge_estimate"] != null
          ? FirstChargeEstimateSerializer.parse(
              json["first_charge_estimate"],
              decodePath(path, "first_charge_estimate")
            )
          : undefined,
      hasPaymentMethod: decodeBoolean(
        json["has_payment_method"],
        path,
        "has_payment_method"
      ),
      subscription: SubscriptionSerializer.parse(
        json["subscription"],
        decodePath(path, "subscription")
      ),
    };
  },

  serialize(value: TrialEndingEventData): any {
    return {
      ...extraProperties(value, [
        "billingStartDate",
        "customer",
        "endDate",
        "firstChargeEstimate",
        "hasPaymentMethod",
        "subscription",
      ]),
      billing_start_date: value.billingStartDate,
      customer: CustomerRefSerializer.serialize(value.customer),
      end_date: value.endDate,
      first_charge_estimate:
        value.firstChargeEstimate != null
          ? FirstChargeEstimateSerializer.serialize(value.firstChargeEstimate)
          : undefined,
      has_payment_method: value.hasPaymentMethod,
      subscription: SubscriptionSerializer.serialize(value.subscription),
    };
  },
};
