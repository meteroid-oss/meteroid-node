// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type Aggregation, AggregationSerializer } from "./aggregation.js";
import { type AmountsIn, AmountsInSerializer } from "./amountsIn.js";
import { type AttributedTo, AttributedToSerializer } from "./attributedTo.js";
import { type Filter, FilterSerializer } from "./filter.js";
import { type MetricMeasure, MetricMeasureSerializer } from "./metricMeasure.js";
import { type UnitConversion, UnitConversionSerializer } from "./unitConversion.js";
/** A metric to create. */
export interface CreateMetric {
  /** Immutable. */
  aggregation: Aggregation;
  /** The event property aggregated; required but for a count. */
  aggregationKey?: string | null | undefined;
  /**
   * For a metric of money only: `whole_units` when left out. A metric of money takes no
   * `unit_conversion`.
   */
  amountsIn?: AmountsIn | null | undefined;
  /** The customer's own subscriptions when left out. */
  attributedTo?: AttributedTo | null | undefined;
  /**
   * The event property each invoice line is broken down by, still priced on its total; refused
   * (`403`) when usage breakdowns are not in the organization's plan.
   */
  breakdownBy?: string | null | undefined;
  /** Unique per tenant, immutable; the event code, made unique (`-2`, `-3`…), when left out. */
  code?: string | null | undefined;
  description?: string | null | undefined;
  /**
   * The code the usage events it reads carry, immutable; `code` when left out. Several metrics
   * may read one. One of `code` and `event_code` is sent at least.
   */
  eventCode?: string | null | undefined;
  /** The product family, by code or id; the default family when left out. */
  family?: string | null | undefined;
  /** Only the events matching every one count; all of them when empty. */
  filters?: Filter[] | undefined;
  /**
   * The event property whose values are billed as lines of their own, each priced alone.
   * Immutable.
   */
  groupBy?: string | null | undefined;
  /** `quantity` when left out. */
  measures?: MetricMeasure | null | undefined;
  name: string;
  /** The product it measures, by code or id. */
  product?: string | null | undefined;
  /** Usage divided by a factor and rounded before it is priced; none by default. */
  unitConversion?: UnitConversion | null | undefined;
  /** What several units are called (`tokens`); sent with `unit_singular`. */
  unitPlural?: string | null | undefined;
  /** What one unit is called (`token`); sent with `unit_plural`. */
  unitSingular?: string | null | undefined;
}

/** Converts `CreateMetric` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateMetricSerializer = {
  parse(json: any, path = "$"): CreateMetric {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "aggregation",
        "aggregation_key",
        "amounts_in",
        "attributed_to",
        "breakdown_by",
        "code",
        "description",
        "event_code",
        "family",
        "filters",
        "group_by",
        "measures",
        "name",
        "product",
        "unit_conversion",
        "unit_plural",
        "unit_singular",
      ]),
      aggregation: AggregationSerializer.parse(
        json["aggregation"],
        decodePath(path, "aggregation")
      ),
      aggregationKey:
        json["aggregation_key"] != null
          ? decodeString(json["aggregation_key"], path, "aggregation_key")
          : json["aggregation_key"],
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
      code:
        json["code"] != null ? decodeString(json["code"], path, "code") : json["code"],
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      eventCode:
        json["event_code"] != null
          ? decodeString(json["event_code"], path, "event_code")
          : json["event_code"],
      family:
        json["family"] != null
          ? decodeString(json["family"], path, "family")
          : json["family"],
      filters:
        json["filters"] != null
          ? decodeList(
              json["filters"],
              path,
              "filters",
              (item: any, p: string, i: number) =>
                FilterSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      groupBy:
        json["group_by"] != null
          ? decodeString(json["group_by"], path, "group_by")
          : json["group_by"],
      measures:
        json["measures"] != null
          ? MetricMeasureSerializer.parse(json["measures"], decodePath(path, "measures"))
          : json["measures"],
      name: decodeString(json["name"], path, "name"),
      product:
        json["product"] != null
          ? decodeString(json["product"], path, "product")
          : json["product"],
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

  serialize(value: CreateMetric): any {
    return {
      ...extraProperties(value, [
        "aggregation",
        "aggregationKey",
        "amountsIn",
        "attributedTo",
        "breakdownBy",
        "code",
        "description",
        "eventCode",
        "family",
        "filters",
        "groupBy",
        "measures",
        "name",
        "product",
        "unitConversion",
        "unitPlural",
        "unitSingular",
      ]),
      aggregation: AggregationSerializer.serialize(value.aggregation),
      aggregation_key: value.aggregationKey,
      amounts_in:
        value.amountsIn != null
          ? AmountsInSerializer.serialize(value.amountsIn)
          : value.amountsIn,
      attributed_to:
        value.attributedTo != null
          ? AttributedToSerializer.serialize(value.attributedTo)
          : value.attributedTo,
      breakdown_by: value.breakdownBy,
      code: value.code,
      description: value.description,
      event_code: value.eventCode,
      family: value.family,
      filters:
        value.filters != null
          ? value.filters.map((item: any) => FilterSerializer.serialize(item))
          : undefined,
      group_by: value.groupBy,
      measures:
        value.measures != null
          ? MetricMeasureSerializer.serialize(value.measures)
          : value.measures,
      name: value.name,
      product: value.product,
      unit_conversion:
        value.unitConversion != null
          ? UnitConversionSerializer.serialize(value.unitConversion)
          : value.unitConversion,
      unit_plural: value.unitPlural,
      unit_singular: value.unitSingular,
    };
  },
};
