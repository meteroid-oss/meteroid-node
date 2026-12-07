// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import {
  type FeatureRequestItem,
  FeatureRequestItemSerializer,
} from "./featureRequestItem.js";
import {
  type FeatureRequestSource,
  FeatureRequestSourceSerializer,
} from "./featureRequestSource.js";
import {
  type FeatureRequestStatus,
  FeatureRequestStatusSerializer,
} from "./featureRequestStatus.js";
import { type ResourceRef, ResourceRefSerializer } from "./resourceRef.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";

export interface FeatureRequest {
  createdAt: Date;
  customer: CustomerRef;
  /** What the customer was emailed on resolving it, if anything. */
  customerMessage?: string | undefined;
  customerNotifiedAt?: Date | undefined;
  id: string;
  items: FeatureRequestItem[];
  message: string;
  /** Who asked, as the requester wrote it (an email or a name). */
  requestedBy?: string | undefined;
  /** The operator's internal note on resolving it. */
  resolutionNote?: string | undefined;
  resolvedAt?: Date | undefined;
  resource?: ResourceRef | undefined;
  source: FeatureRequestSource;
  status: FeatureRequestStatus;
  subscription?: SubscriptionRef | undefined;
}

/** Converts `FeatureRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeatureRequestSerializer = {
  parse(json: any, path = "$"): FeatureRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "created_at",
        "customer",
        "customer_message",
        "customer_notified_at",
        "id",
        "items",
        "message",
        "requested_by",
        "resolution_note",
        "resolved_at",
        "resource",
        "source",
        "status",
        "subscription",
      ]),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      customerMessage:
        json["customer_message"] != null
          ? decodeString(json["customer_message"], path, "customer_message")
          : undefined,
      customerNotifiedAt:
        json["customer_notified_at"] != null
          ? decodeDateTime(json["customer_notified_at"], path, "customer_notified_at")
          : undefined,
      id: decodeString(json["id"], path, "id"),
      items: decodeList(json["items"], path, "items", (item: any, p: string, i: number) =>
        FeatureRequestItemSerializer.parse(item, decodePath(p, i))
      ),
      message: decodeString(json["message"], path, "message"),
      requestedBy:
        json["requested_by"] != null
          ? decodeString(json["requested_by"], path, "requested_by")
          : undefined,
      resolutionNote:
        json["resolution_note"] != null
          ? decodeString(json["resolution_note"], path, "resolution_note")
          : undefined,
      resolvedAt:
        json["resolved_at"] != null
          ? decodeDateTime(json["resolved_at"], path, "resolved_at")
          : undefined,
      resource:
        json["resource"] != null
          ? ResourceRefSerializer.parse(json["resource"], decodePath(path, "resource"))
          : undefined,
      source: FeatureRequestSourceSerializer.parse(
        json["source"],
        decodePath(path, "source")
      ),
      status: FeatureRequestStatusSerializer.parse(
        json["status"],
        decodePath(path, "status")
      ),
      subscription:
        json["subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["subscription"],
              decodePath(path, "subscription")
            )
          : undefined,
    };
  },

  serialize(value: FeatureRequest): any {
    return {
      ...extraProperties(value, [
        "createdAt",
        "customer",
        "customerMessage",
        "customerNotifiedAt",
        "id",
        "items",
        "message",
        "requestedBy",
        "resolutionNote",
        "resolvedAt",
        "resource",
        "source",
        "status",
        "subscription",
      ]),
      created_at: value.createdAt,
      customer: CustomerRefSerializer.serialize(value.customer),
      customer_message: value.customerMessage,
      customer_notified_at: value.customerNotifiedAt,
      id: value.id,
      items: value.items.map((item: any) => FeatureRequestItemSerializer.serialize(item)),
      message: value.message,
      requested_by: value.requestedBy,
      resolution_note: value.resolutionNote,
      resolved_at: value.resolvedAt,
      resource:
        value.resource != null
          ? ResourceRefSerializer.serialize(value.resource)
          : undefined,
      source: FeatureRequestSourceSerializer.serialize(value.source),
      status: FeatureRequestStatusSerializer.serialize(value.status),
      subscription:
        value.subscription != null
          ? SubscriptionRefSerializer.serialize(value.subscription)
          : undefined,
    };
  },
};
