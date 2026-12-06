// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type FilterOp, FilterOpSerializer } from "./filterOp.js";
/**
 * Only the events whose `property` matches count. Filters are ANDed; a negation (`not_equal`,
 * `not_in`) leaves out an event without the property.
 */
export interface Filter {
  op: FilterOp;
  /** The event property compared, not blank. */
  property: string;
  /** The values compared with, one at least. */
  values: string[];
}

/** Converts `Filter` values from (`parse`) and to (`serialize`) their JSON form. */
export const FilterSerializer = {
  parse(json: any, path = "$"): Filter {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["op", "property", "values"]),
      op: FilterOpSerializer.parse(json["op"], decodePath(path, "op")),
      property: decodeString(json["property"], path, "property"),
      values: decodeList(
        json["values"],
        path,
        "values",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
    };
  },

  serialize(value: Filter): any {
    return {
      ...extraProperties(value, ["op", "property", "values"]),
      op: FilterOpSerializer.serialize(value.op),
      property: value.property,
      values: value.values,
    };
  },
};
