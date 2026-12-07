// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type RetentionOffer, RetentionOfferSerializer } from "./retentionOffer.js";
import { type RetentionOutcome, RetentionOutcomeSerializer } from "./retentionOutcome.js";
import {
  type RetentionSessionId,
  RetentionSessionIdSerializer,
} from "./retentionSessionId.js";
import { type Subscription, SubscriptionSerializer } from "./subscription.js";
/**
 * A customer finished the portal cancel flow: kept by an offer, asking to be contacted, or
 * cancelled.
 */
export interface RetentionSessionCompletedEventData {
  comment?: string | undefined;
  completedAt: Date;
  customer: CustomerRef;
  /** When the accepted offer or the cancellation takes effect. */
  effectiveDate?: string | undefined;
  outcome: RetentionOutcome;
  /** The reason the customer picked. */
  reason?: string | undefined;
  /** The cancel flow's offer accepted, or the one declined before cancelling. */
  retentionOffer?: RetentionOffer | undefined;
  /** The cancel flow's session. */
  session: RetentionSessionId;
  /** The subscription, as `GET /subscriptions/{id}` reads it. */
  subscription: Subscription;
}

/** Converts `RetentionSessionCompletedEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionSessionCompletedEventDataSerializer = {
  parse(json: any, path = "$"): RetentionSessionCompletedEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "comment",
        "completed_at",
        "customer",
        "effective_date",
        "outcome",
        "reason",
        "retention_offer",
        "session",
        "subscription",
      ]),
      comment:
        json["comment"] != null
          ? decodeString(json["comment"], path, "comment")
          : undefined,
      completedAt: decodeDateTime(json["completed_at"], path, "completed_at"),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      effectiveDate:
        json["effective_date"] != null
          ? decodeString(json["effective_date"], path, "effective_date")
          : undefined,
      outcome: RetentionOutcomeSerializer.parse(
        json["outcome"],
        decodePath(path, "outcome")
      ),
      reason:
        json["reason"] != null ? decodeString(json["reason"], path, "reason") : undefined,
      retentionOffer:
        json["retention_offer"] != null
          ? RetentionOfferSerializer.parse(
              json["retention_offer"],
              decodePath(path, "retention_offer")
            )
          : undefined,
      session: RetentionSessionIdSerializer.parse(
        json["session"],
        decodePath(path, "session")
      ),
      subscription: SubscriptionSerializer.parse(
        json["subscription"],
        decodePath(path, "subscription")
      ),
    };
  },

  serialize(value: RetentionSessionCompletedEventData): any {
    return {
      ...extraProperties(value, [
        "comment",
        "completedAt",
        "customer",
        "effectiveDate",
        "outcome",
        "reason",
        "retentionOffer",
        "session",
        "subscription",
      ]),
      comment: value.comment,
      completed_at: value.completedAt,
      customer: CustomerRefSerializer.serialize(value.customer),
      effective_date: value.effectiveDate,
      outcome: RetentionOutcomeSerializer.serialize(value.outcome),
      reason: value.reason,
      retention_offer:
        value.retentionOffer != null
          ? RetentionOfferSerializer.serialize(value.retentionOffer)
          : undefined,
      session: RetentionSessionIdSerializer.serialize(value.session),
      subscription: SubscriptionSerializer.serialize(value.subscription),
    };
  },
};
