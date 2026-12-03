// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
import { type PriceChangeLine, PriceChangeLineSerializer } from "./priceChangeLine.js";
import { type RolloutId, RolloutIdSerializer } from "./rolloutId.js";
import { type SubscriptionId, SubscriptionIdSerializer } from "./subscriptionId.js";
/**
 * A rollout's price change on a subscription: written on it to apply on `effective_date`
 * (`.scheduled`), in force (`.applied`), or withdrawn before its date (`.withdrawn`).
 */
export interface PriceChangeEventData {
  /** The same after the change. */
  afterAmount?: number | null | undefined;
  /**
   * A billing period's recurring amount before the change, in minor units, coupons taken off
   * and usage aside; absent when the date is past what can be projected.
   */
  beforeAmount?: number | null | undefined;
  currency: string;
  customerId: CustomerId;
  /** When the whole change is in force: a renewal, or a contract's term end. */
  effectiveDate: string;
  /** The same at a ramp's first step. */
  firstStepAmount?: number | null | undefined;
  lines: PriceChangeLine[];
  occurredAt: Date;
  /** Months in the billing period the amounts are of. */
  periodMonths: number;
  /** A ramp's first step, half of each price change, before `effective_date`. */
  rampFrom?: string | null | undefined;
  rolloutId: RolloutId;
  subscriptionId: SubscriptionId;
}

/** Converts `PriceChangeEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const PriceChangeEventDataSerializer = {
  parse(json: any, path = "$"): PriceChangeEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "after_amount",
        "before_amount",
        "currency",
        "customer_id",
        "effective_date",
        "first_step_amount",
        "lines",
        "occurred_at",
        "period_months",
        "ramp_from",
        "rollout_id",
        "subscription_id",
      ]),
      afterAmount:
        json["after_amount"] != null
          ? decodeInteger(json["after_amount"], path, "after_amount")
          : json["after_amount"],
      beforeAmount:
        json["before_amount"] != null
          ? decodeInteger(json["before_amount"], path, "before_amount")
          : json["before_amount"],
      currency: decodeString(json["currency"], path, "currency"),
      customerId: CustomerIdSerializer.parse(
        json["customer_id"],
        decodePath(path, "customer_id")
      ),
      effectiveDate: decodeString(json["effective_date"], path, "effective_date"),
      firstStepAmount:
        json["first_step_amount"] != null
          ? decodeInteger(json["first_step_amount"], path, "first_step_amount")
          : json["first_step_amount"],
      lines: decodeList(json["lines"], path, "lines", (item: any, p: string, i: number) =>
        PriceChangeLineSerializer.parse(item, decodePath(p, i))
      ),
      occurredAt: decodeDateTime(json["occurred_at"], path, "occurred_at"),
      periodMonths: decodeInteger(json["period_months"], path, "period_months"),
      rampFrom:
        json["ramp_from"] != null
          ? decodeString(json["ramp_from"], path, "ramp_from")
          : json["ramp_from"],
      rolloutId: RolloutIdSerializer.parse(
        json["rollout_id"],
        decodePath(path, "rollout_id")
      ),
      subscriptionId: SubscriptionIdSerializer.parse(
        json["subscription_id"],
        decodePath(path, "subscription_id")
      ),
    };
  },

  serialize(value: PriceChangeEventData): any {
    return {
      ...extraProperties(value, [
        "afterAmount",
        "beforeAmount",
        "currency",
        "customerId",
        "effectiveDate",
        "firstStepAmount",
        "lines",
        "occurredAt",
        "periodMonths",
        "rampFrom",
        "rolloutId",
        "subscriptionId",
      ]),
      after_amount: value.afterAmount,
      before_amount: value.beforeAmount,
      currency: value.currency,
      customer_id: CustomerIdSerializer.serialize(value.customerId),
      effective_date: value.effectiveDate,
      first_step_amount: value.firstStepAmount,
      lines: value.lines.map((item: any) => PriceChangeLineSerializer.serialize(item)),
      occurred_at: value.occurredAt,
      period_months: value.periodMonths,
      ramp_from: value.rampFrom,
      rollout_id: RolloutIdSerializer.serialize(value.rolloutId),
      subscription_id: SubscriptionIdSerializer.serialize(value.subscriptionId),
    };
  },
};
