// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
import {
  type OfferGrantEndReason,
  OfferGrantEndReasonSerializer,
} from "./offerGrantEndReason.js";
import { type OfferGrantId, OfferGrantIdSerializer } from "./offerGrantId.js";
import { type OfferGrantType, OfferGrantTypeSerializer } from "./offerGrantType.js";
import { type OfferId, OfferIdSerializer } from "./offerId.js";
import { type SubscriptionId, SubscriptionIdSerializer } from "./subscriptionId.js";
/** A grant of an offer applied to a subscription ended: its window over, or before it. */
export interface OfferGrantEndedEventData {
  customerId: CustomerId;
  endedAt: Date;
  grantId: OfferGrantId;
  /** What it gave; absent for a kind this version does not know. */
  kind?: (OfferGrantType | (string & {})) | null | undefined;
  offerId: OfferId;
  reason: OfferGrantEndReason | (string & {});
  subscriptionId: SubscriptionId;
}

/** Converts `OfferGrantEndedEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferGrantEndedEventDataSerializer = {
  parse(json: any, path = "$"): OfferGrantEndedEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "customer_id",
        "ended_at",
        "grant_id",
        "kind",
        "offer_id",
        "reason",
        "subscription_id",
      ]),
      customerId: CustomerIdSerializer.parse(
        json["customer_id"],
        decodePath(path, "customer_id")
      ),
      endedAt: decodeDateTime(json["ended_at"], path, "ended_at"),
      grantId: OfferGrantIdSerializer.parse(
        json["grant_id"],
        decodePath(path, "grant_id")
      ),
      kind:
        json["kind"] != null
          ? OfferGrantTypeSerializer.parse(json["kind"], decodePath(path, "kind"))
          : json["kind"],
      offerId: OfferIdSerializer.parse(json["offer_id"], decodePath(path, "offer_id")),
      reason: OfferGrantEndReasonSerializer.parse(
        json["reason"],
        decodePath(path, "reason")
      ),
      subscriptionId: SubscriptionIdSerializer.parse(
        json["subscription_id"],
        decodePath(path, "subscription_id")
      ),
    };
  },

  serialize(value: OfferGrantEndedEventData): any {
    return {
      ...extraProperties(value, [
        "customerId",
        "endedAt",
        "grantId",
        "kind",
        "offerId",
        "reason",
        "subscriptionId",
      ]),
      customer_id: CustomerIdSerializer.serialize(value.customerId),
      ended_at: value.endedAt,
      grant_id: OfferGrantIdSerializer.serialize(value.grantId),
      kind:
        value.kind != null ? OfferGrantTypeSerializer.serialize(value.kind) : value.kind,
      offer_id: OfferIdSerializer.serialize(value.offerId),
      reason: OfferGrantEndReasonSerializer.serialize(value.reason),
      subscription_id: SubscriptionIdSerializer.serialize(value.subscriptionId),
    };
  },
};
