// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/**
 * The subscriptions for a resource of `resource_type` bill the usage of the events naming it;
 * the customer's bill the rest.
 */
export interface ResourceTypeAttribution {
  /** The event property holding the resource's key; none: the type's keys. */
  property?: string | null | undefined;
  /** The resource type, by code (id or code on input). */
  resourceType: string;
  /** `resource_type`: names this variant of `AttributedTo`. */
  type: "resource_type";
}

/** Converts `ResourceTypeAttribution` values from (`parse`) and to (`serialize`) their JSON form. */
export const ResourceTypeAttributionSerializer = {
  parse(json: any, path = "$"): ResourceTypeAttribution {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["property", "resource_type", "type"]),
      property:
        json["property"] != null
          ? decodeString(json["property"], path, "property")
          : json["property"],
      resourceType: decodeString(json["resource_type"], path, "resource_type"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "resource_type")
          : "resource_type",
    };
  },

  serialize(value: ResourceTypeAttribution): any {
    return {
      ...extraProperties(value, ["property", "resourceType", "type"]),
      property: value.property,
      resource_type: value.resourceType,
      type: value.type ?? "resource_type",
    };
  },
};
