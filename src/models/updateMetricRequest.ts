// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type AttributedTo, AttributedToSerializer } from "./attributedTo.js";
import { type MetricFilter, MetricFilterSerializer } from "./metricFilter.js";
import {
  type MetricSegmentationMatrix,
  MetricSegmentationMatrixSerializer,
} from "./metricSegmentationMatrix.js";
import { type UnitConversion, UnitConversionSerializer } from "./unitConversion.js";

export interface UpdateMetricRequest {
  /**
   * Absent = unchanged. Refused with 400 once a subscription for a resource prices the metric
   * and is not terminated, or has an invoice that is not void, a draft included: create a new
   * metric instead. Otherwise the customers' drafts are recomputed; finalized invoices stay.
   */
  attributedTo?: AttributedTo | null | undefined;
  description?: string | null | undefined;
  /** Absent = leave filters untouched; present (even empty) = replace them. */
  filters?: MetricFilter[] | null | undefined;
  name?: string | null | undefined;
  segmentationMatrix?: MetricSegmentationMatrix | null | undefined;
  unitConversion?: UnitConversion | null | undefined;
  /** What several units of the metric are called, e.g. `tokens`. See `unit_singular`. */
  unitPlural?: string | null | undefined;
  /**
   * What one unit of the metric is called, e.g. `token`. Send `unit_singular` and
   * `unit_plural` together; omit both to leave the label unchanged, or send both as empty
   * strings to remove it. Trimmed; at most 32 characters.
   */
  unitSingular?: string | null | undefined;
  /** Omit to leave the breakdown key unchanged; send `null` to remove it. */
  usageBreakdownKey?: string | null | undefined;
}

/** Converts `UpdateMetricRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateMetricRequestSerializer = {
  parse(json: any, path = "$"): UpdateMetricRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "attributed_to",
        "description",
        "filters",
        "name",
        "segmentation_matrix",
        "unit_conversion",
        "unit_plural",
        "unit_singular",
        "usage_breakdown_key",
      ]),
      attributedTo:
        json["attributed_to"] != null
          ? AttributedToSerializer.parse(
              json["attributed_to"],
              decodePath(path, "attributed_to")
            )
          : json["attributed_to"],
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      filters:
        json["filters"] != null
          ? decodeList(
              json["filters"],
              path,
              "filters",
              (item: any, p: string, i: number) =>
                MetricFilterSerializer.parse(item, decodePath(p, i))
            )
          : json["filters"],
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
      segmentationMatrix:
        json["segmentation_matrix"] != null
          ? MetricSegmentationMatrixSerializer.parse(
              json["segmentation_matrix"],
              decodePath(path, "segmentation_matrix")
            )
          : json["segmentation_matrix"],
      unitConversion:
        json["unit_conversion"] != null
          ? UnitConversionSerializer.parse(
              json["unit_conversion"],
              decodePath(path, "unit_conversion")
            )
          : json["unit_conversion"],
      unitPlural:
        json["unit_plural"] != null
          ? decodeString(json["unit_plural"], path, "unit_plural")
          : json["unit_plural"],
      unitSingular:
        json["unit_singular"] != null
          ? decodeString(json["unit_singular"], path, "unit_singular")
          : json["unit_singular"],
      usageBreakdownKey:
        json["usage_breakdown_key"] != null
          ? decodeString(json["usage_breakdown_key"], path, "usage_breakdown_key")
          : json["usage_breakdown_key"],
    };
  },

  serialize(value: UpdateMetricRequest): any {
    return {
      ...extraProperties(value, [
        "attributedTo",
        "description",
        "filters",
        "name",
        "segmentationMatrix",
        "unitConversion",
        "unitPlural",
        "unitSingular",
        "usageBreakdownKey",
      ]),
      attributed_to:
        value.attributedTo != null
          ? AttributedToSerializer.serialize(value.attributedTo)
          : value.attributedTo,
      description: value.description,
      filters:
        value.filters != null
          ? value.filters.map((item: any) => MetricFilterSerializer.serialize(item))
          : value.filters,
      name: value.name,
      segmentation_matrix:
        value.segmentationMatrix != null
          ? MetricSegmentationMatrixSerializer.serialize(value.segmentationMatrix)
          : value.segmentationMatrix,
      unit_conversion:
        value.unitConversion != null
          ? UnitConversionSerializer.serialize(value.unitConversion)
          : value.unitConversion,
      unit_plural: value.unitPlural,
      unit_singular: value.unitSingular,
      usage_breakdown_key: value.usageBreakdownKey,
    };
  },
};
