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
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
import { type SpendLimitId, SpendLimitIdSerializer } from "./spendLimitId.js";
import {
  type WebhookOutSpendLimitAction,
  WebhookOutSpendLimitActionSerializer,
} from "./webhookOutSpendLimitAction.js";
import {
  type WebhookOutSpendLimitSetBy,
  WebhookOutSpendLimitSetBySerializer,
} from "./webhookOutSpendLimitSetBy.js";

export interface SpendLimitAlertEventData {
  action: WebhookOutSpendLimitAction | (string & {});
  /** The limit, in minor units of its currency. */
  amount: number;
  asOf: Date;
  /** ISO 4217 code of the limit's currency. */
  currency: string;
  customerAlias?: string | null | undefined;
  customerId: CustomerId;
  /** Always false: spend is computed from usage aggregated asynchronously. */
  exact: boolean;
  /** When the earliest current billing period ends, resetting part or all of the spend. */
  resetsAt?: string | null | undefined;
  setBy: WebhookOutSpendLimitSetBy | (string & {});
  spendLimitId: SpendLimitId;
  /**
   * Percentage of the limit the notification is for; 100 is the limit itself, and on
   * `spend_limit.cleared` the limit the spend fell back under.
   */
  thresholdPct: number;
  /**
   * Usage charges of the current billing periods, in minor units, including usage not
   * invoiced yet.
   */
  used: number;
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
        "customer_alias",
        "customer_id",
        "exact",
        "resets_at",
        "set_by",
        "spend_limit_id",
        "threshold_pct",
        "used",
      ]),
      action: WebhookOutSpendLimitActionSerializer.parse(
        json["action"],
        decodePath(path, "action")
      ),
      amount: decodeInteger(json["amount"], path, "amount"),
      asOf: decodeDateTime(json["as_of"], path, "as_of"),
      currency: decodeString(json["currency"], path, "currency"),
      customerAlias:
        json["customer_alias"] != null
          ? decodeString(json["customer_alias"], path, "customer_alias")
          : json["customer_alias"],
      customerId: CustomerIdSerializer.parse(
        json["customer_id"],
        decodePath(path, "customer_id")
      ),
      exact: decodeBoolean(json["exact"], path, "exact"),
      resetsAt:
        json["resets_at"] != null
          ? decodeString(json["resets_at"], path, "resets_at")
          : json["resets_at"],
      setBy: WebhookOutSpendLimitSetBySerializer.parse(
        json["set_by"],
        decodePath(path, "set_by")
      ),
      spendLimitId: SpendLimitIdSerializer.parse(
        json["spend_limit_id"],
        decodePath(path, "spend_limit_id")
      ),
      thresholdPct: decodeInteger(json["threshold_pct"], path, "threshold_pct"),
      used: decodeInteger(json["used"], path, "used"),
    };
  },

  serialize(value: SpendLimitAlertEventData): any {
    return {
      ...extraProperties(value, [
        "action",
        "amount",
        "asOf",
        "currency",
        "customerAlias",
        "customerId",
        "exact",
        "resetsAt",
        "setBy",
        "spendLimitId",
        "thresholdPct",
        "used",
      ]),
      action: WebhookOutSpendLimitActionSerializer.serialize(value.action),
      amount: value.amount,
      as_of: value.asOf,
      currency: value.currency,
      customer_alias: value.customerAlias,
      customer_id: CustomerIdSerializer.serialize(value.customerId),
      exact: value.exact,
      resets_at: value.resetsAt,
      set_by: WebhookOutSpendLimitSetBySerializer.serialize(value.setBy),
      spend_limit_id: SpendLimitIdSerializer.serialize(value.spendLimitId),
      threshold_pct: value.thresholdPct,
      used: value.used,
    };
  },
};
