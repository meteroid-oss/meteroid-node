// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
import { type RenewalMode, RenewalModeSerializer } from "./renewalMode.js";
import { type RenewalSource, RenewalSourceSerializer } from "./renewalSource.js";
import { type SubscriptionId, SubscriptionIdSerializer } from "./subscriptionId.js";

export interface RenewalUpcomingEventData {
  /** The term's renewal, for a subscription under a contract term. */
  autoRenew?: boolean | null | undefined;
  currency: string;
  customerId: CustomerId;
  /** The checkpoint reached: how many days before the opt-out deadline, else the date. */
  daysBefore: number;
  mode: RenewalMode | (string & {});
  mrrCents: number;
  noticeDays?: number | null | undefined;
  /** The last day the renewal can be opted out of, for a term renewing with notice. */
  optOutDeadline?: string | null | undefined;
  planName: string;
  /** The day the subscription renews, ends or cancels. */
  renewalDate: string;
  renewalMonths?: number | null | undefined;
  source: RenewalSource | (string & {});
  subscriptionId: SubscriptionId;
  /** Percent added at the renewal to each fee priced by one amount, as a decimal string. */
  upliftPercent?: string | null | undefined;
}

/** Converts `RenewalUpcomingEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const RenewalUpcomingEventDataSerializer = {
  parse(json: any, path = "$"): RenewalUpcomingEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "auto_renew",
        "currency",
        "customer_id",
        "days_before",
        "mode",
        "mrr_cents",
        "notice_days",
        "opt_out_deadline",
        "plan_name",
        "renewal_date",
        "renewal_months",
        "source",
        "subscription_id",
        "uplift_percent",
      ]),
      autoRenew:
        json["auto_renew"] != null
          ? decodeBoolean(json["auto_renew"], path, "auto_renew")
          : json["auto_renew"],
      currency: decodeString(json["currency"], path, "currency"),
      customerId: CustomerIdSerializer.parse(
        json["customer_id"],
        decodePath(path, "customer_id")
      ),
      daysBefore: decodeInteger(json["days_before"], path, "days_before"),
      mode: RenewalModeSerializer.parse(json["mode"], decodePath(path, "mode")),
      mrrCents: decodeInteger(json["mrr_cents"], path, "mrr_cents"),
      noticeDays:
        json["notice_days"] != null
          ? decodeInteger(json["notice_days"], path, "notice_days")
          : json["notice_days"],
      optOutDeadline:
        json["opt_out_deadline"] != null
          ? decodeString(json["opt_out_deadline"], path, "opt_out_deadline")
          : json["opt_out_deadline"],
      planName: decodeString(json["plan_name"], path, "plan_name"),
      renewalDate: decodeString(json["renewal_date"], path, "renewal_date"),
      renewalMonths:
        json["renewal_months"] != null
          ? decodeInteger(json["renewal_months"], path, "renewal_months")
          : json["renewal_months"],
      source: RenewalSourceSerializer.parse(json["source"], decodePath(path, "source")),
      subscriptionId: SubscriptionIdSerializer.parse(
        json["subscription_id"],
        decodePath(path, "subscription_id")
      ),
      upliftPercent:
        json["uplift_percent"] != null
          ? decodeString(json["uplift_percent"], path, "uplift_percent")
          : json["uplift_percent"],
    };
  },

  serialize(value: RenewalUpcomingEventData): any {
    return {
      ...extraProperties(value, [
        "autoRenew",
        "currency",
        "customerId",
        "daysBefore",
        "mode",
        "mrrCents",
        "noticeDays",
        "optOutDeadline",
        "planName",
        "renewalDate",
        "renewalMonths",
        "source",
        "subscriptionId",
        "upliftPercent",
      ]),
      auto_renew: value.autoRenew,
      currency: value.currency,
      customer_id: CustomerIdSerializer.serialize(value.customerId),
      days_before: value.daysBefore,
      mode: RenewalModeSerializer.serialize(value.mode),
      mrr_cents: value.mrrCents,
      notice_days: value.noticeDays,
      opt_out_deadline: value.optOutDeadline,
      plan_name: value.planName,
      renewal_date: value.renewalDate,
      renewal_months: value.renewalMonths,
      source: RenewalSourceSerializer.serialize(value.source),
      subscription_id: SubscriptionIdSerializer.serialize(value.subscriptionId),
      uplift_percent: value.upliftPercent,
    };
  },
};
