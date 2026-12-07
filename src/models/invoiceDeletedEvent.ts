// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import { type DeletedInvoice, DeletedInvoiceSerializer } from "./deletedInvoice.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
/** The payload of `invoice.deleted` in API v2's shape, sent to an endpoint whose `api_version` is `2026-12-04` or later; `data` is a `DeletedInvoice`. */
export interface InvoiceDeletedEvent {
  /** The version the payload is rendered at: the endpoint's `api_version` when the event was processed. */
  apiVersion: string;
  /** When the event was recorded. */
  createdAt: Date;
  data: DeletedInvoice;
  /** The event's id, also its `webhook-id` header: the same on every retry and to every endpoint. */
  id: EventId;
  /** The event type, which tells the payloads of `WebhookEvent` apart. */
  type: "invoice.deleted";
}

/** Converts `InvoiceDeletedEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoiceDeletedEventSerializer = {
  parse(json: any, path = "$"): InvoiceDeletedEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["api_version", "created_at", "data", "id", "type"]),
      apiVersion: decodeString(json["api_version"], path, "api_version"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      data: DeletedInvoiceSerializer.parse(json["data"], decodePath(path, "data")),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "invoice.deleted")
          : "invoice.deleted",
    };
  },

  serialize(value: InvoiceDeletedEvent): any {
    return {
      ...extraProperties(value, ["apiVersion", "createdAt", "data", "id", "type"]),
      api_version: value.apiVersion,
      created_at: value.createdAt,
      data: DeletedInvoiceSerializer.serialize(value.data),
      id: EventIdSerializer.serialize(value.id),
      type: value.type ?? "invoice.deleted",
    };
  },
};
