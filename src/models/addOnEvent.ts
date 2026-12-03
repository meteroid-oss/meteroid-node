// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import { type AddOnEventData, AddOnEventDataSerializer } from "./addOnEventData.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import { type EventType, EventTypeSerializer } from "./eventType.js";

export interface AddOnEvent extends AddOnEventData {
  id: EventId;
  timestamp: Date;
  type: EventType | (string & {});
}

/** Converts `AddOnEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const AddOnEventSerializer = {
  parse(json: any, path = "$"): AddOnEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "id",
        "timestamp",
        "type",
        "add_on_id",
        "created_at",
        "description",
        "fee_type",
        "max_instances_per_subscription",
        "name",
        "price_id",
        "product_id",
        "self_serviceable",
      ]),
      ...pickProperties(AddOnEventDataSerializer.parse(json, path), [
        "addOnId",
        "createdAt",
        "description",
        "feeType",
        "maxInstancesPerSubscription",
        "name",
        "priceId",
        "productId",
        "selfServiceable",
      ]),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
      type: EventTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: AddOnEvent): any {
    return {
      ...extraProperties(value, [
        "id",
        "timestamp",
        "type",
        "addOnId",
        "createdAt",
        "description",
        "feeType",
        "maxInstancesPerSubscription",
        "name",
        "priceId",
        "productId",
        "selfServiceable",
      ]),
      ...pickProperties(AddOnEventDataSerializer.serialize(value), [
        "add_on_id",
        "created_at",
        "description",
        "fee_type",
        "max_instances_per_subscription",
        "name",
        "price_id",
        "product_id",
        "self_serviceable",
      ]),
      id: EventIdSerializer.serialize(value.id),
      timestamp: value.timestamp,
      type: EventTypeSerializer.serialize(value.type),
    };
  },
};
