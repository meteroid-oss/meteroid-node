// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type Money, MoneySerializer } from "./money.js";
import { type RenewalMode, RenewalModeSerializer } from "./renewalMode.js";
import { type RenewalSource, RenewalSourceSerializer } from "./renewalSource.js";
import { type RenewalTerm, RenewalTermSerializer } from "./renewalTerm.js";
import { type Subscription, SubscriptionSerializer } from "./subscription.js";
/**
 * A subscription reached a notice checkpoint before it renews, its term ends or it cancels
 * (`subscription.renewal_upcoming`, R-157).
 */
export interface RenewalUpcomingEventData {
  customer: CustomerRef;
  /** The checkpoint reached: how many days before the opt-out deadline, else the date. */
  daysBefore: number;
  mode: RenewalMode;
  /** The subscription's monthly recurring revenue when the notice was made, tax excluded. */
  mrr: Money;
  notifiedAt: Date;
  /** The last day the renewal can be opted out of, for a term renewing with notice. */
  optOutDeadline?: string | undefined;
  /** The day the subscription renews, ends or cancels. */
  renewalDate: string;
  source: RenewalSource;
  /** The subscription, as `GET /subscriptions/{id}` reads it. */
  subscription: Subscription;
  /** The contract term, for a subscription under one. */
  term?: RenewalTerm | undefined;
}

/** Converts `RenewalUpcomingEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const RenewalUpcomingEventDataSerializer = {
  parse(json: any, path = "$"): RenewalUpcomingEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "customer",
        "days_before",
        "mode",
        "mrr",
        "notified_at",
        "opt_out_deadline",
        "renewal_date",
        "source",
        "subscription",
        "term",
      ]),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      daysBefore: decodeInteger(json["days_before"], path, "days_before"),
      mode: RenewalModeSerializer.parse(json["mode"], decodePath(path, "mode")),
      mrr: MoneySerializer.parse(json["mrr"], decodePath(path, "mrr")),
      notifiedAt: decodeDateTime(json["notified_at"], path, "notified_at"),
      optOutDeadline:
        json["opt_out_deadline"] != null
          ? decodeString(json["opt_out_deadline"], path, "opt_out_deadline")
          : undefined,
      renewalDate: decodeString(json["renewal_date"], path, "renewal_date"),
      source: RenewalSourceSerializer.parse(json["source"], decodePath(path, "source")),
      subscription: SubscriptionSerializer.parse(
        json["subscription"],
        decodePath(path, "subscription")
      ),
      term:
        json["term"] != null
          ? RenewalTermSerializer.parse(json["term"], decodePath(path, "term"))
          : undefined,
    };
  },

  serialize(value: RenewalUpcomingEventData): any {
    return {
      ...extraProperties(value, [
        "customer",
        "daysBefore",
        "mode",
        "mrr",
        "notifiedAt",
        "optOutDeadline",
        "renewalDate",
        "source",
        "subscription",
        "term",
      ]),
      customer: CustomerRefSerializer.serialize(value.customer),
      days_before: value.daysBefore,
      mode: RenewalModeSerializer.serialize(value.mode),
      mrr: MoneySerializer.serialize(value.mrr),
      notified_at: value.notifiedAt,
      opt_out_deadline: value.optOutDeadline,
      renewal_date: value.renewalDate,
      source: RenewalSourceSerializer.serialize(value.source),
      subscription: SubscriptionSerializer.serialize(value.subscription),
      term: value.term != null ? RenewalTermSerializer.serialize(value.term) : undefined,
    };
  },
};
