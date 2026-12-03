// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import { type EventType, EventTypeSerializer } from "./eventType.js";
import { type MetricEventData, MetricEventDataSerializer } from "./metricEventData.js";

export interface MetricEvent extends MetricEventData {
  id: EventId;
  timestamp: Date;
  type: EventType | (string & {});
}

/** Converts `MetricEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const MetricEventSerializer = {
  parse(json: any, path = "$"): MetricEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "id",
        "timestamp",
        "type",
        "aggregation_key",
        "aggregation_type",
        "code",
        "created_at",
        "description",
        "metric_id",
        "name",
        "product_family_id",
        "product_id",
        "segmentation_matrix",
        "unit_conversion_factor",
        "unit_conversion_rounding",
        "unit_plural",
        "unit_singular",
        "usage_breakdown_key",
        "usage_group_key",
      ]),
      ...pickProperties(MetricEventDataSerializer.parse(json, path), [
        "aggregationKey",
        "aggregationType",
        "code",
        "createdAt",
        "description",
        "metricId",
        "name",
        "productFamilyId",
        "productId",
        "segmentationMatrix",
        "unitConversionFactor",
        "unitConversionRounding",
        "unitPlural",
        "unitSingular",
        "usageBreakdownKey",
        "usageGroupKey",
      ]),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
      type: EventTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: MetricEvent): any {
    return {
      ...extraProperties(value, [
        "id",
        "timestamp",
        "type",
        "aggregationKey",
        "aggregationType",
        "code",
        "createdAt",
        "description",
        "metricId",
        "name",
        "productFamilyId",
        "productId",
        "segmentationMatrix",
        "unitConversionFactor",
        "unitConversionRounding",
        "unitPlural",
        "unitSingular",
        "usageBreakdownKey",
        "usageGroupKey",
      ]),
      ...pickProperties(MetricEventDataSerializer.serialize(value), [
        "aggregation_key",
        "aggregation_type",
        "code",
        "created_at",
        "description",
        "metric_id",
        "name",
        "product_family_id",
        "product_id",
        "segmentation_matrix",
        "unit_conversion_factor",
        "unit_conversion_rounding",
        "unit_plural",
        "unit_singular",
        "usage_breakdown_key",
        "usage_group_key",
      ]),
      id: EventIdSerializer.serialize(value.id),
      timestamp: value.timestamp,
      type: EventTypeSerializer.serialize(value.type),
    };
  },
};
