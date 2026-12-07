// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeList, decodeObject, decodePath } from "../decode.js";
import { type CostBucket, CostBucketSerializer } from "./costBucket.js";
import { type Granularity, GranularitySerializer } from "./granularity.js";
import { type MetricRef, MetricRefSerializer } from "./metricRef.js";
/**
 * A metric's usage and cost per bucket over `[from, to)`, cut at UTC boundaries, within the
 * billing periods pricing it.
 */
export interface UsageCosts {
  /** The buckets, oldest first. */
  buckets: CostBucket[];
  /** The start, inclusive. */
  from: Date;
  /** How long each bucket is. */
  granularity: Granularity;
  /** The metric. */
  metric: MetricRef;
  /** The end, exclusive. */
  to: Date;
}

/** Converts `UsageCosts` values from (`parse`) and to (`serialize`) their JSON form. */
export const UsageCostsSerializer = {
  parse(json: any, path = "$"): UsageCosts {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["buckets", "from", "granularity", "metric", "to"]),
      buckets: decodeList(
        json["buckets"],
        path,
        "buckets",
        (item: any, p: string, i: number) =>
          CostBucketSerializer.parse(item, decodePath(p, i))
      ),
      from: decodeDateTime(json["from"], path, "from"),
      granularity: GranularitySerializer.parse(
        json["granularity"],
        decodePath(path, "granularity")
      ),
      metric: MetricRefSerializer.parse(json["metric"], decodePath(path, "metric")),
      to: decodeDateTime(json["to"], path, "to"),
    };
  },

  serialize(value: UsageCosts): any {
    return {
      ...extraProperties(value, ["buckets", "from", "granularity", "metric", "to"]),
      buckets: value.buckets.map((item: any) => CostBucketSerializer.serialize(item)),
      from: value.from,
      granularity: GranularitySerializer.serialize(value.granularity),
      metric: MetricRefSerializer.serialize(value.metric),
      to: value.to,
    };
  },
};
