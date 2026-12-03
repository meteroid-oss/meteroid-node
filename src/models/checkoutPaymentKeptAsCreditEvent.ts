// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import {
  type CheckoutPaymentKeptAsCreditEventData,
  CheckoutPaymentKeptAsCreditEventDataSerializer,
} from "./checkoutPaymentKeptAsCreditEventData.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import { type EventType, EventTypeSerializer } from "./eventType.js";

export interface CheckoutPaymentKeptAsCreditEvent
  extends CheckoutPaymentKeptAsCreditEventData {
  id: EventId;
  timestamp: Date;
  type: EventType | (string & {});
}

/** Converts `CheckoutPaymentKeptAsCreditEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const CheckoutPaymentKeptAsCreditEventSerializer = {
  parse(json: any, path = "$"): CheckoutPaymentKeptAsCreditEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "id",
        "timestamp",
        "type",
        "amount",
        "checkout_session_id",
        "currency",
        "customer_id",
        "payment_id",
        "plan_version_id",
        "reason",
        "resource_id",
      ]),
      ...pickProperties(
        CheckoutPaymentKeptAsCreditEventDataSerializer.parse(json, path),
        [
          "amount",
          "checkoutSessionId",
          "currency",
          "customerId",
          "paymentId",
          "planVersionId",
          "reason",
          "resourceId",
        ]
      ),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
      type: EventTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: CheckoutPaymentKeptAsCreditEvent): any {
    return {
      ...extraProperties(value, [
        "id",
        "timestamp",
        "type",
        "amount",
        "checkoutSessionId",
        "currency",
        "customerId",
        "paymentId",
        "planVersionId",
        "reason",
        "resourceId",
      ]),
      ...pickProperties(CheckoutPaymentKeptAsCreditEventDataSerializer.serialize(value), [
        "amount",
        "checkout_session_id",
        "currency",
        "customer_id",
        "payment_id",
        "plan_version_id",
        "reason",
        "resource_id",
      ]),
      id: EventIdSerializer.serialize(value.id),
      timestamp: value.timestamp,
      type: EventTypeSerializer.serialize(value.type),
    };
  },
};
