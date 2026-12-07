// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
/** A customer named by another resource. */
export interface CustomerRef {
  /** The integrator's own id of the customer, which requests may name it by. */
  externalId?: string | undefined;
  /** The customer's id. */
  id: CustomerId;
  /** The customer's name. */
  name: string;
}

/** Converts `CustomerRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerRefSerializer = {
  parse(json: any, path = "$"): CustomerRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["external_id", "id", "name"]),
      externalId:
        json["external_id"] != null
          ? decodeString(json["external_id"], path, "external_id")
          : undefined,
      id: CustomerIdSerializer.parse(json["id"], decodePath(path, "id")),
      name: decodeString(json["name"], path, "name"),
    };
  },

  serialize(value: CustomerRef): any {
    return {
      ...extraProperties(value, ["externalId", "id", "name"]),
      external_id: value.externalId,
      id: CustomerIdSerializer.serialize(value.id),
      name: value.name,
    };
  },
};
