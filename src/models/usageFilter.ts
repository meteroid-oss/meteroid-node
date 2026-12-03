// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/**
 * Deprecated: usage filters are replaced by resources. A subscription for a resource
 * (`resource_id`) bills the events of the metrics attributed to its type that carry its key.
 */
export interface UsageFilter {
  /** Event property name, e.g. `api_key`. */
  property: string;
  /** Value the property must have. */
  value: string;
}

/** Converts `UsageFilter` values from (`parse`) and to (`serialize`) their JSON form. */
export const UsageFilterSerializer = {
  parse(json: any, path = "$"): UsageFilter {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["property", "value"]),
      property: decodeString(json["property"], path, "property"),
      value: decodeString(json["value"], path, "value"),
    };
  },

  serialize(value: UsageFilter): any {
    return {
      ...extraProperties(value, ["property", "value"]),
      property: value.property,
      value: value.value,
    };
  },
};
