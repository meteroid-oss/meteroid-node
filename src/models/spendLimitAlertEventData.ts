// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type SpendLimitId, SpendLimitIdSerializer } from "./spendLimitId.js";
/**
 * A customer's usage charges reached a percentage of a spend limit
 * (`spend_limit.threshold_reached`), the limit itself (`spend_limit.reached`), or fell back under
 * it (`spend_limit.cleared`). Amounts in minor units of `currency`. Meteroid never stops usage:
 * `action` says what the limit's owner wants your product to do.
 */
export interface SpendLimitAlertEventData {
  action: string;
  amount: number;
  asOf: Date;
  currency: string;
  customer: CustomerRef;
  exact: boolean;
  /** When the earliest current billing period ends; absent without an active subscription. */
  resetsAt?: string | undefined;
  setBy: string;
  /** Usage charges of the current billing periods, usage not invoiced yet included. */
  spend: number;
  spendLimit: SpendLimitId;
  /** The percent of the limit reached, `"100"` the limit itself. */
  thresholdPercent: string;
}

/** Converts `SpendLimitAlertEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const SpendLimitAlertEventDataSerializer = {
  parse(json: any, path = "$"): SpendLimitAlertEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "action",
        "amount",
        "as_of",
        "currency",
        "customer",
        "exact",
        "resets_at",
        "set_by",
        "spend",
        "spend_limit",
        "threshold_percent",
      ]),
      action: decodeString(json["action"], path, "action"),
      amount: decodeInteger(json["amount"], path, "amount"),
      asOf: decodeDateTime(json["as_of"], path, "as_of"),
      currency: decodeString(json["currency"], path, "currency"),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      exact: decodeBoolean(json["exact"], path, "exact"),
      resetsAt:
        json["resets_at"] != null
          ? decodeString(json["resets_at"], path, "resets_at")
          : undefined,
      setBy: decodeString(json["set_by"], path, "set_by"),
      spend: decodeInteger(json["spend"], path, "spend"),
      spendLimit: SpendLimitIdSerializer.parse(
        json["spend_limit"],
        decodePath(path, "spend_limit")
      ),
      thresholdPercent: decodeString(
        json["threshold_percent"],
        path,
        "threshold_percent"
      ),
    };
  },

  serialize(value: SpendLimitAlertEventData): any {
    return {
      ...extraProperties(value, [
        "action",
        "amount",
        "asOf",
        "currency",
        "customer",
        "exact",
        "resetsAt",
        "setBy",
        "spend",
        "spendLimit",
        "thresholdPercent",
      ]),
      action: value.action,
      amount: value.amount,
      as_of: value.asOf,
      currency: value.currency,
      customer: CustomerRefSerializer.serialize(value.customer),
      exact: value.exact,
      resets_at: value.resetsAt,
      set_by: value.setBy,
      spend: value.spend,
      spend_limit: SpendLimitIdSerializer.serialize(value.spendLimit),
      threshold_percent: value.thresholdPercent,
    };
  },
};
