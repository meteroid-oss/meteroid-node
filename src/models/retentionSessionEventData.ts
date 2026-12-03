// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
import {
  type RetentionOfferKind,
  RetentionOfferKindSerializer,
} from "./retentionOfferKind.js";
import { type RetentionOutcome, RetentionOutcomeSerializer } from "./retentionOutcome.js";
import {
  type RetentionSessionId,
  RetentionSessionIdSerializer,
} from "./retentionSessionId.js";
import { type SubscriptionId, SubscriptionIdSerializer } from "./subscriptionId.js";

export interface RetentionSessionEventData {
  comment?: string | null | undefined;
  completedAt: Date;
  customerId: CustomerId;
  /** When the accepted offer or the cancellation takes effect. */
  effectiveDate?: string | null | undefined;
  /** The offer accepted, or the one declined before cancelling. */
  offerKind?: (RetentionOfferKind | (string & {})) | null | undefined;
  offerTitle?: string | null | undefined;
  outcome: RetentionOutcome | (string & {});
  /** The reason the customer picked. */
  reason?: string | null | undefined;
  sessionId: RetentionSessionId;
  subscriptionId: SubscriptionId;
}

/** Converts `RetentionSessionEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionSessionEventDataSerializer = {
  parse(json: any, path = "$"): RetentionSessionEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "comment",
        "completed_at",
        "customer_id",
        "effective_date",
        "offer_kind",
        "offer_title",
        "outcome",
        "reason",
        "session_id",
        "subscription_id",
      ]),
      comment:
        json["comment"] != null
          ? decodeString(json["comment"], path, "comment")
          : json["comment"],
      completedAt: decodeDateTime(json["completed_at"], path, "completed_at"),
      customerId: CustomerIdSerializer.parse(
        json["customer_id"],
        decodePath(path, "customer_id")
      ),
      effectiveDate:
        json["effective_date"] != null
          ? decodeString(json["effective_date"], path, "effective_date")
          : json["effective_date"],
      offerKind:
        json["offer_kind"] != null
          ? RetentionOfferKindSerializer.parse(
              json["offer_kind"],
              decodePath(path, "offer_kind")
            )
          : json["offer_kind"],
      offerTitle:
        json["offer_title"] != null
          ? decodeString(json["offer_title"], path, "offer_title")
          : json["offer_title"],
      outcome: RetentionOutcomeSerializer.parse(
        json["outcome"],
        decodePath(path, "outcome")
      ),
      reason:
        json["reason"] != null
          ? decodeString(json["reason"], path, "reason")
          : json["reason"],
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

  serialize(value: RetentionSessionEventData): any {
    return {
      ...extraProperties(value, [
        "comment",
        "completedAt",
        "customerId",
        "effectiveDate",
        "offerKind",
        "offerTitle",
        "outcome",
        "reason",
        "sessionId",
        "subscriptionId",
      ]),
      comment: value.comment,
      completed_at: value.completedAt,
      customer_id: CustomerIdSerializer.serialize(value.customerId),
      effective_date: value.effectiveDate,
      offer_kind:
        value.offerKind != null
          ? RetentionOfferKindSerializer.serialize(value.offerKind)
          : value.offerKind,
      offer_title: value.offerTitle,
      outcome: RetentionOutcomeSerializer.serialize(value.outcome),
      reason: value.reason,
      session_id: RetentionSessionIdSerializer.serialize(value.sessionId),
      subscription_id: SubscriptionIdSerializer.serialize(value.subscriptionId),
    };
  },
};
