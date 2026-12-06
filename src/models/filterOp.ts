// this file is @generated
import { decodeString } from "../decode.js";
/**
 * How a filter compares an event's property with its `values`: `equal` and `in` keep an event
 * whose property is one of them, `not_equal` and `not_in` one whose property is none of them.
 */
export const FilterOp = {
  Equal: "equal",
  NotEqual: "not_equal",
  In: "in",
  NotIn: "not_in",
} as const;
export type FilterOp = (typeof FilterOp)[keyof typeof FilterOp] | (string & {});

/** Converts `FilterOp` values from (`parse`) and to (`serialize`) their JSON form. */
export const FilterOpSerializer = {
  parse(json: any, path = "$"): FilterOp {
    return decodeString(json, path);
  },

  serialize(value: FilterOp): any {
    return value;
  },
};
