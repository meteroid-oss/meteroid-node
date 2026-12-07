// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type CreateFeatureRequestItem,
  CreateFeatureRequestItemSerializer,
} from "./createFeatureRequestItem.js";
import { type ResourceName, ResourceNameSerializer } from "./resourceName.js";

export interface CreateFeatureRequest {
  /** The customer, by id or external id. */
  customer: string;
  /** 1 to 20 things asked for, each once. */
  items: CreateFeatureRequestItem[];
  message?: string | null | undefined;
  /** Who asked (an email or a name). */
  requestedBy?: string | null | undefined;
  /** One of the customer's stored resources the request is about. */
  resource?: ResourceName | null | undefined;
  /** One of the customer's subscriptions the request is about, by id or external id. */
  subscription?: string | null | undefined;
}

/** Converts `CreateFeatureRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateFeatureRequestSerializer = {
  parse(json: any, path = "$"): CreateFeatureRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "customer",
        "items",
        "message",
        "requested_by",
        "resource",
        "subscription",
      ]),
      customer: decodeString(json["customer"], path, "customer"),
      items: decodeList(json["items"], path, "items", (item: any, p: string, i: number) =>
        CreateFeatureRequestItemSerializer.parse(item, decodePath(p, i))
      ),
      message:
        json["message"] != null
          ? decodeString(json["message"], path, "message")
          : json["message"],
      requestedBy:
        json["requested_by"] != null
          ? decodeString(json["requested_by"], path, "requested_by")
          : json["requested_by"],
      resource:
        json["resource"] != null
          ? ResourceNameSerializer.parse(json["resource"], decodePath(path, "resource"))
          : json["resource"],
      subscription:
        json["subscription"] != null
          ? decodeString(json["subscription"], path, "subscription")
          : json["subscription"],
    };
  },

  serialize(value: CreateFeatureRequest): any {
    return {
      ...extraProperties(value, [
        "customer",
        "items",
        "message",
        "requestedBy",
        "resource",
        "subscription",
      ]),
      customer: value.customer,
      items: value.items.map((item: any) =>
        CreateFeatureRequestItemSerializer.serialize(item)
      ),
      message: value.message,
      requested_by: value.requestedBy,
      resource:
        value.resource != null
          ? ResourceNameSerializer.serialize(value.resource)
          : value.resource,
      subscription: value.subscription,
    };
  },
};
