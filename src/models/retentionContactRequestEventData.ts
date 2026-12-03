// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
import {
  type RetentionSessionId,
  RetentionSessionIdSerializer,
} from "./retentionSessionId.js";
import { type SubscriptionId, SubscriptionIdSerializer } from "./subscriptionId.js";
/**
 * A customer took the cancel flow's contact offer: the subscription is kept, your team is to
 * reach out.
 */
export interface RetentionContactRequestEventData {
  comment?: string | null | undefined;
  currency: string;
  customerId: CustomerId;
  /** The subscription's MRR when the contact was requested, in minor units of `currency`. */
  mrrCents: number;
  /** The contact offer's title, as the customer was shown it. */
  offerTitle?: string | null | undefined;
  /** The reason the customer picked. */
  reason?: string | null | undefined;
  requestedAt: Date;
  sessionId: RetentionSessionId;
  subscriptionId: SubscriptionId;
}

/** Converts `RetentionContactRequestEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionContactRequestEventDataSerializer = {
  parse(json: any, path = "$"): RetentionContactRequestEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "comment",
        "currency",
        "customer_id",
        "mrr_cents",
        "offer_title",
        "reason",
        "requested_at",
        "session_id",
        "subscription_id",
      ]),
      comment:
        json["comment"] != null
          ? decodeString(json["comment"], path, "comment")
          : json["comment"],
      currency: decodeString(json["currency"], path, "currency"),
      customerId: CustomerIdSerializer.parse(
        json["customer_id"],
        decodePath(path, "customer_id")
      ),
      mrrCents: decodeInteger(json["mrr_cents"], path, "mrr_cents"),
      offerTitle:
        json["offer_title"] != null
          ? decodeString(json["offer_title"], path, "offer_title")
          : json["offer_title"],
      reason:
        json["reason"] != null
          ? decodeString(json["reason"], path, "reason")
          : json["reason"],
      requestedAt: decodeDateTime(json["requested_at"], path, "requested_at"),
      sessionId: RetentionSessionIdSerializer.parse(
        json["session_id"],
        decodePath(path, "session_id")
      ),
      subscriptionId: SubscriptionIdSerializer.parse(
        json["subscription_id"],
        decodePath(path, "subscription_id")
      ),
    };
  },

  serialize(value: RetentionContactRequestEventData): any {
    return {
      ...extraProperties(value, [
        "comment",
        "currency",
        "customerId",
        "mrrCents",
        "offerTitle",
        "reason",
        "requestedAt",
        "sessionId",
        "subscriptionId",
      ]),
      comment: value.comment,
      currency: value.currency,
      customer_id: CustomerIdSerializer.serialize(value.customerId),
      mrr_cents: value.mrrCents,
      offer_title: value.offerTitle,
      reason: value.reason,
      requested_at: value.requestedAt,
      session_id: RetentionSessionIdSerializer.serialize(value.sessionId),
      subscription_id: SubscriptionIdSerializer.serialize(value.subscriptionId),
    };
  },
};
