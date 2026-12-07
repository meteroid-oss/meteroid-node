// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type PriceChangeLine, PriceChangeLineSerializer } from "./priceChangeLine.js";
/**
 * A rollout's price change on a subscription: its date, its prices before and after, and a
 * billing period's recurring amount before and after (coupons taken off, usage aside).
 */
export interface PriceChange {
  afterAmount?: number | undefined;
  /** In minor units; absent when the date is past what can be projected. */
  beforeAmount?: number | undefined;
  /** ISO 4217: the prices' and the amounts'. */
  currency: string;
  /** When the whole change is in force: a renewal, or a contract's term end. */
  effectiveDate: string;
  /** A ramp's first step, in minor units. */
  firstStepAmount?: number | undefined;
  lines: PriceChangeLine[];
  /** Months in the billing period the amounts are of. */
  periodMonths: number;
  /** A ramp's first step, half of each price change, before `effective_date`. */
  rampFrom?: string | undefined;
  /** The rollout's id. */
  rollout: string;
}

/** Converts `PriceChange` values from (`parse`) and to (`serialize`) their JSON form. */
export const PriceChangeSerializer = {
  parse(json: any, path = "$"): PriceChange {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "after_amount",
        "before_amount",
        "currency",
        "effective_date",
        "first_step_amount",
        "lines",
        "period_months",
        "ramp_from",
        "rollout",
      ]),
      afterAmount:
        json["after_amount"] != null
          ? decodeInteger(json["after_amount"], path, "after_amount")
          : undefined,
      beforeAmount:
        json["before_amount"] != null
          ? decodeInteger(json["before_amount"], path, "before_amount")
          : undefined,
      currency: decodeString(json["currency"], path, "currency"),
      effectiveDate: decodeString(json["effective_date"], path, "effective_date"),
      firstStepAmount:
        json["first_step_amount"] != null
          ? decodeInteger(json["first_step_amount"], path, "first_step_amount")
          : undefined,
      lines: decodeList(json["lines"], path, "lines", (item: any, p: string, i: number) =>
        PriceChangeLineSerializer.parse(item, decodePath(p, i))
      ),
      periodMonths: decodeInteger(json["period_months"], path, "period_months"),
      rampFrom:
        json["ramp_from"] != null
          ? decodeString(json["ramp_from"], path, "ramp_from")
          : undefined,
      rollout: decodeString(json["rollout"], path, "rollout"),
    };
  },

  serialize(value: PriceChange): any {
    return {
      ...extraProperties(value, [
        "afterAmount",
        "beforeAmount",
        "currency",
        "effectiveDate",
        "firstStepAmount",
        "lines",
        "periodMonths",
        "rampFrom",
        "rollout",
      ]),
      after_amount: value.afterAmount,
      before_amount: value.beforeAmount,
      currency: value.currency,
      effective_date: value.effectiveDate,
      first_step_amount: value.firstStepAmount,
      lines: value.lines.map((item: any) => PriceChangeLineSerializer.serialize(item)),
      period_months: value.periodMonths,
      ramp_from: value.rampFrom,
      rollout: value.rollout,
    };
  },
};
