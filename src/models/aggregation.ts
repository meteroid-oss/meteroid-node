// this file is @generated
import { decodeString } from "../decode.js";
/**
 * How a period's events are aggregated into its usage: `count` counts them; `sum`, `mean`,
 * `min` and `max` read the numeric `aggregation_key` property; `latest` takes the value of the
 * last event; `count_distinct` counts the distinct values of `aggregation_key`.
 */
export const Aggregation = {
  Count: "count",
  Latest: "latest",
  Max: "max",
  Min: "min",
  Mean: "mean",
  Sum: "sum",
  CountDistinct: "count_distinct",
} as const;
export type Aggregation = (typeof Aggregation)[keyof typeof Aggregation] | (string & {});

/** Converts `Aggregation` values from (`parse`) and to (`serialize`) their JSON form. */
export const AggregationSerializer = {
  parse(json: any, path = "$"): Aggregation {
    return decodeString(json, path);
  },

  serialize(value: Aggregation): any {
    return value;
  },
};
