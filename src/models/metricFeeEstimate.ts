// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type EventCost, EventCostSerializer } from "./eventCost.js";
import { type MetricRef, MetricRefSerializer } from "./metricRef.js";
/** What one metric would bill for the event. */
export interface MetricFeeEstimate {
  /**
   * What it adds to the next invoice, by currency or credit unit, before discounts and credits;
   * absent with `quantity`.
   */
  fees?: EventCost[] | undefined;
  /** The metric. */
  metric: MetricRef;
  /** The metric's name. */
  name: string;
  /**
   * The billed units the event adds (0 without the property it sums, as metering counts it);
   * absent when the metric does not add events up (max, latest, mean, unique count).
   */
  quantity?: string | undefined;
}

/** Converts `MetricFeeEstimate` values from (`parse`) and to (`serialize`) their JSON form. */
export const MetricFeeEstimateSerializer = {
  parse(json: any, path = "$"): MetricFeeEstimate {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["fees", "metric", "name", "quantity"]),
      fees:
        json["fees"] != null
          ? decodeList(json["fees"], path, "fees", (item: any, p: string, i: number) =>
              EventCostSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      metric: MetricRefSerializer.parse(json["metric"], decodePath(path, "metric")),
      name: decodeString(json["name"], path, "name"),
      quantity:
        json["quantity"] != null
          ? decodeString(json["quantity"], path, "quantity")
          : undefined,
    };
  },

  serialize(value: MetricFeeEstimate): any {
    return {
      ...extraProperties(value, ["fees", "metric", "name", "quantity"]),
      fees:
        value.fees != null
          ? value.fees.map((item: any) => EventCostSerializer.serialize(item))
          : undefined,
      metric: MetricRefSerializer.serialize(value.metric),
      name: value.name,
      quantity: value.quantity,
    };
  },
};
