// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type Money, MoneySerializer } from "./money.js";
import { type RetentionOffer, RetentionOfferSerializer } from "./retentionOffer.js";
import {
  type RetentionSessionId,
  RetentionSessionIdSerializer,
} from "./retentionSessionId.js";
import { type Subscription, SubscriptionSerializer } from "./subscription.js";
/**
 * A customer in the portal cancel flow asked to be contacted instead of cancelling: the
 * subscription is kept.
 */
export interface RetentionContactRequestedEventData {
  comment?: string | undefined;
  customer: CustomerRef;
  /** The subscription's monthly recurring revenue when the contact was requested. */
  mrr: Money;
  /** The reason the customer picked. */
  reason?: string | undefined;
  requestedAt: Date;
  /** The contact offer the customer took, as shown. */
  retentionOffer: RetentionOffer;
  /** The cancel flow's session. */
  session: RetentionSessionId;
  /** The subscription, as `GET /subscriptions/{id}` reads it. */
  subscription: Subscription;
}

/** Converts `RetentionContactRequestedEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionContactRequestedEventDataSerializer = {
  parse(json: any, path = "$"): RetentionContactRequestedEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "comment",
        "customer",
        "mrr",
        "reason",
        "requested_at",
        "retention_offer",
        "session",
        "subscription",
      ]),
      comment:
        json["comment"] != null
          ? decodeString(json["comment"], path, "comment")
          : undefined,
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      mrr: MoneySerializer.parse(json["mrr"], decodePath(path, "mrr")),
      reason:
        json["reason"] != null ? decodeString(json["reason"], path, "reason") : undefined,
      requestedAt: decodeDateTime(json["requested_at"], path, "requested_at"),
      retentionOffer: RetentionOfferSerializer.parse(
        json["retention_offer"],
        decodePath(path, "retention_offer")
      ),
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

  serialize(value: RetentionContactRequestedEventData): any {
    return {
      ...extraProperties(value, [
        "comment",
        "customer",
        "mrr",
        "reason",
        "requestedAt",
        "retentionOffer",
        "session",
        "subscription",
      ]),
      comment: value.comment,
      customer: CustomerRefSerializer.serialize(value.customer),
      mrr: MoneySerializer.serialize(value.mrr),
      reason: value.reason,
      requested_at: value.requestedAt,
      retention_offer: RetentionOfferSerializer.serialize(value.retentionOffer),
      session: RetentionSessionIdSerializer.serialize(value.session),
      subscription: SubscriptionSerializer.serialize(value.subscription),
    };
  },
};
