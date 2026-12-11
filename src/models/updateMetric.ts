// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type AmountsIn, AmountsInSerializer } from "./amountsIn.js";
import { type AttributedTo, AttributedToSerializer } from "./attributedTo.js";
import { type Filter, FilterSerializer } from "./filter.js";
import { type MetricMeasure, MetricMeasureSerializer } from "./metricMeasure.js";
import { type UnitConversion, UnitConversionSerializer } from "./unitConversion.js";
/** A merge patch. The code, event code, aggregation, group, family and product never change. */
export interface UpdateMetric {
  /** For a metric of money only; sent alone, the metric stays one of money. */
  amountsIn?: AmountsIn | null | undefined;
  /**
   * Applies to the periods not yet finalized: their draft invoices are recomputed. Fixed
   * once a subscription for a resource has invoiced the metric, refused while one is live.
   */
  attributedTo?: AttributedTo | null | undefined;
  /**
   * The event property each invoice line is broken down by; `null` removes it. Refused
   * (`403`) when usage breakdowns are not in the organization's plan.
   */
  breakdownBy?: string | null | undefined;
  description?: string | null | undefined;
  /** Replaces every filter; `[]` removes them. */
  filters?: Filter[] | null | undefined;
  /** Applies to the periods not yet finalized, as `unit_conversion` does. */
  measures?: MetricMeasure | null | undefined;
  name?: string | null | undefined;
  /** `null` removes it: usage is then priced as aggregated. */
  unitConversion?: UnitConversion | null | undefined;
  /** Sent with `unit_singular`. */
  unitPlural?: string | null | undefined;
  /** Sent with `unit_plural`; both `null` remove the unit. */
  unitSingular?: string | null | undefined;
}

/** Converts `UpdateMetric` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateMetricSerializer = {
  parse(json: any, path = "$"): UpdateMetric {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amounts_in",
        "attributed_to",
        "breakdown_by",
        "description",
        "filters",
        "measures",
        "name",
        "unit_conversion",
        "unit_plural",
        "unit_singular",
      ]),
      amountsIn:
        json["amounts_in"] != null
          ? AmountsInSerializer.parse(json["amounts_in"], decodePath(path, "amounts_in"))
          : json["amounts_in"],
      attributedTo:
        json["attributed_to"] != null
          ? AttributedToSerializer.parse(
              json["attributed_to"],
              decodePath(path, "attributed_to")
            )
          : json["attributed_to"],
      breakdownBy:
        json["breakdown_by"] != null
          ? decodeString(json["breakdown_by"], path, "breakdown_by")
          : json["breakdown_by"],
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
                FilterSerializer.parse(item, decodePath(p, i))
            )
          : json["filters"],
      measures:
        json["measures"] != null
          ? MetricMeasureSerializer.parse(json["measures"], decodePath(path, "measures"))
          : json["measures"],
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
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
    };
  },

  serialize(value: UpdateMetric): any {
    return {
      ...extraProperties(value, [
        "amountsIn",
        "attributedTo",
        "breakdownBy",
        "description",
        "filters",
        "measures",
        "name",
        "unitConversion",
        "unitPlural",
        "unitSingular",
      ]),
      amounts_in:
        value.amountsIn != null
          ? AmountsInSerializer.serialize(value.amountsIn)
          : value.amountsIn,
      attributed_to:
        value.attributedTo != null
          ? AttributedToSerializer.serialize(value.attributedTo)
          : value.attributedTo,
      breakdown_by: value.breakdownBy,
      description: value.description,
      filters:
        value.filters != null
          ? value.filters.map((item: any) => FilterSerializer.serialize(item))
          : value.filters,
      measures:
        value.measures != null
          ? MetricMeasureSerializer.serialize(value.measures)
          : value.measures,
      name: value.name,
      unit_conversion:
        value.unitConversion != null
          ? UnitConversionSerializer.serialize(value.unitConversion)
          : value.unitConversion,
      unit_plural: value.unitPlural,
      unit_singular: value.unitSingular,
    };
  },
};
