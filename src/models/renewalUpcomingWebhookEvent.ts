// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import { type EventType, EventTypeSerializer } from "./eventType.js";
import {
  type RenewalUpcomingEventData,
  RenewalUpcomingEventDataSerializer,
} from "./renewalUpcomingEventData.js";

export interface RenewalUpcomingWebhookEvent extends RenewalUpcomingEventData {
  id: EventId;
  timestamp: Date;
  type: EventType | (string & {});
}

/** Converts `RenewalUpcomingWebhookEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const RenewalUpcomingWebhookEventSerializer = {
  parse(json: any, path = "$"): RenewalUpcomingWebhookEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "id",
        "timestamp",
        "type",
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
      ...pickProperties(RenewalUpcomingEventDataSerializer.parse(json, path), [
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
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
      type: EventTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: RenewalUpcomingWebhookEvent): any {
    return {
      ...extraProperties(value, [
        "id",
        "timestamp",
        "type",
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
      ...pickProperties(RenewalUpcomingEventDataSerializer.serialize(value), [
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
      id: EventIdSerializer.serialize(value.id),
      timestamp: value.timestamp,
      type: EventTypeSerializer.serialize(value.type),
    };
  },
};
