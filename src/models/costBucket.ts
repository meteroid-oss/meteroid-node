// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type UsageAmount, UsageAmountSerializer } from "./usageAmount.js";
/** A bucket of usage and what it costs, priced as its invoice line prices it. */
export interface CostBucket {
  /**
   * Rounded to the minor unit, so a period's buckets add up to what it invoices. Absent when
   * the aggregation cannot be priced per bucket.
   */
  cost?: UsageAmount | undefined;
  /**
   * False when the price depends on the whole period's usage (tiers, volume, packages,
   * levels): the cost is then what the bucket adds to the period's price so far.
   */
  exact: boolean;
  /** The value of `group_by`; absent when not grouped, or for usage without the property. */
  group?: string | undefined;
  /** The bucket's usage, aggregated as the metric aggregates. */
  quantity: string;
  /** When the bucket starts; it lasts the read's `granularity`. */
  start: Date;
}

/** Converts `CostBucket` values from (`parse`) and to (`serialize`) their JSON form. */
export const CostBucketSerializer = {
  parse(json: any, path = "$"): CostBucket {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["cost", "exact", "group", "quantity", "start"]),
      cost:
        json["cost"] != null
          ? UsageAmountSerializer.parse(json["cost"], decodePath(path, "cost"))
          : undefined,
      exact: decodeBoolean(json["exact"], path, "exact"),
      group:
        json["group"] != null ? decodeString(json["group"], path, "group") : undefined,
      quantity: decodeString(json["quantity"], path, "quantity"),
      start: decodeDateTime(json["start"], path, "start"),
    };
  },

  serialize(value: CostBucket): any {
    return {
      ...extraProperties(value, ["cost", "exact", "group", "quantity", "start"]),
      cost: value.cost != null ? UsageAmountSerializer.serialize(value.cost) : undefined,
      exact: value.exact,
      group: value.group,
      quantity: value.quantity,
      start: value.start,
    };
  },
};
