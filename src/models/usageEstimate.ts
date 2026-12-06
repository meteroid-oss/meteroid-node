// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeList,
  decodeObject,
  decodePath,
} from "../decode.js";
import { type EventCost, EventCostSerializer } from "./eventCost.js";
import {
  type MetricFeeEstimate,
  MetricFeeEstimateSerializer,
} from "./metricFeeEstimate.js";
/** What an event would add to the subscription's next invoice, were it ingested now. */
export interface UsageEstimate {
  /** False when a metric's fee could not be estimated: `totals` then leaves it out. */
  complete: boolean;
  /** When the usage it adds to was read. */
  computedAt: Date;
  /**
   * The metrics that would bill it; empty when none would: filtered out, outside the
   * subscription's scope, or nothing invoiced (a subscription cancelled or paused). Empty means
   * "not billed", not "free".
   */
  metrics: MetricFeeEstimate[];
  /** The time the event is priced at. */
  timestamp: Date;
  /** The metrics' fees added up, per currency or credit unit. */
  totals: EventCost[];
}

/** Converts `UsageEstimate` values from (`parse`) and to (`serialize`) their JSON form. */
export const UsageEstimateSerializer = {
  parse(json: any, path = "$"): UsageEstimate {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "complete",
        "computed_at",
        "metrics",
        "timestamp",
        "totals",
      ]),
      complete: decodeBoolean(json["complete"], path, "complete"),
      computedAt: decodeDateTime(json["computed_at"], path, "computed_at"),
      metrics: decodeList(
        json["metrics"],
        path,
        "metrics",
        (item: any, p: string, i: number) =>
          MetricFeeEstimateSerializer.parse(item, decodePath(p, i))
      ),
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
      totals: decodeList(
        json["totals"],
        path,
        "totals",
        (item: any, p: string, i: number) =>
          EventCostSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: UsageEstimate): any {
    return {
      ...extraProperties(value, [
        "complete",
        "computedAt",
        "metrics",
        "timestamp",
        "totals",
      ]),
      complete: value.complete,
      computed_at: value.computedAt,
      metrics: value.metrics.map((item: any) =>
        MetricFeeEstimateSerializer.serialize(item)
      ),
      timestamp: value.timestamp,
      totals: value.totals.map((item: any) => EventCostSerializer.serialize(item)),
    };
  },
};
