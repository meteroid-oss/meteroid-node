// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type MetricRef, MetricRefSerializer } from "./metricRef.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/** A stretch of a metric's usage no subscription bills. */
export interface UnattributedMetricUsage {
  /** The stretch's start, inclusive. */
  from: Date;
  /** The metric. */
  metric: MetricRef;
  /** The metric's name. */
  name: string;
  /** The usage no subscription bills, aggregated as the metric aggregates. */
  quantity: string;
  /**
   * The subscriptions for a resource pricing the metric then, none of whose resources the
   * usage is attributed to.
   */
  subscriptions: SubscriptionRef[];
  /** The stretch's end, exclusive. */
  to: Date;
}

/** Converts `UnattributedMetricUsage` values from (`parse`) and to (`serialize`) their JSON form. */
export const UnattributedMetricUsageSerializer = {
  parse(json: any, path = "$"): UnattributedMetricUsage {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "from",
        "metric",
        "name",
        "quantity",
        "subscriptions",
        "to",
      ]),
      from: decodeDateTime(json["from"], path, "from"),
      metric: MetricRefSerializer.parse(json["metric"], decodePath(path, "metric")),
      name: decodeString(json["name"], path, "name"),
      quantity: decodeString(json["quantity"], path, "quantity"),
      subscriptions: decodeList(
        json["subscriptions"],
        path,
        "subscriptions",
        (item: any, p: string, i: number) =>
          SubscriptionRefSerializer.parse(item, decodePath(p, i))
      ),
      to: decodeDateTime(json["to"], path, "to"),
    };
  },

  serialize(value: UnattributedMetricUsage): any {
    return {
      ...extraProperties(value, [
        "from",
        "metric",
        "name",
        "quantity",
        "subscriptions",
        "to",
      ]),
      from: value.from,
      metric: MetricRefSerializer.serialize(value.metric),
      name: value.name,
      quantity: value.quantity,
      subscriptions: value.subscriptions.map((item: any) =>
        SubscriptionRefSerializer.serialize(item)
      ),
      to: value.to,
    };
  },
};
