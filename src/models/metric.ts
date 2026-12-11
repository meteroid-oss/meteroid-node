// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type Aggregation, AggregationSerializer } from "./aggregation.js";
import { type AmountsIn, AmountsInSerializer } from "./amountsIn.js";
import { type AttributedTo, AttributedToSerializer } from "./attributedTo.js";
import { type BillableMetricId, BillableMetricIdSerializer } from "./billableMetricId.js";
import { type Filter, FilterSerializer } from "./filter.js";
import { type MetricMeasure, MetricMeasureSerializer } from "./metricMeasure.js";
import { type ProductFamilyRef, ProductFamilyRefSerializer } from "./productFamilyRef.js";
import { type ProductRef, ProductRefSerializer } from "./productRef.js";
import { type UnitConversion, UnitConversionSerializer } from "./unitConversion.js";
/**
 * What usage is measured by: the usage events carrying `event_code`, filtered, then aggregated
 * per period.
 */
export interface Metric {
  aggregation: Aggregation;
  /** The event property aggregated, for all but a count. */
  aggregationKey?: string | undefined;
  /** For a metric of money only. */
  amountsIn?: AmountsIn | undefined;
  /** Archived: off the catalog for new uses; what already names it keeps billing. */
  archived: boolean;
  /** Whose subscriptions bill its events. */
  attributedTo: AttributedTo;
  /** The event property each invoice line is broken down by, still priced on its total. */
  breakdownBy?: string | undefined;
  /** Unique per tenant, immutable: what paths and references name the metric by. */
  code: string;
  createdAt: Date;
  description?: string | undefined;
  /** The code the usage events it reads carry; several metrics may read one. */
  eventCode: string;
  family: ProductFamilyRef;
  /** Only the events matching every one count; empty counts them all. */
  filters: Filter[];
  /** The event property whose values are billed as lines of their own, each priced alone. */
  groupBy?: string | undefined;
  id: BillableMetricId;
  measures: MetricMeasure;
  name: string;
  /** The product it measures. */
  product?: ProductRef | undefined;
  /** How usage is scaled before it is priced; absent when it is priced as aggregated. */
  unitConversion?: UnitConversion | undefined;
  /** What several units are called (`tokens`); absent without a unit. */
  unitPlural?: string | undefined;
  /** What one unit is called (`token`); absent without a unit. */
  unitSingular?: string | undefined;
}

/** Converts `Metric` values from (`parse`) and to (`serialize`) their JSON form. */
export const MetricSerializer = {
  parse(json: any, path = "$"): Metric {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "aggregation",
        "aggregation_key",
        "amounts_in",
        "archived",
        "attributed_to",
        "breakdown_by",
        "code",
        "created_at",
        "description",
        "event_code",
        "family",
        "filters",
        "group_by",
        "id",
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
          : undefined,
      amountsIn:
        json["amounts_in"] != null
          ? AmountsInSerializer.parse(json["amounts_in"], decodePath(path, "amounts_in"))
          : undefined,
      archived: decodeBoolean(json["archived"], path, "archived"),
      attributedTo: AttributedToSerializer.parse(
        json["attributed_to"],
        decodePath(path, "attributed_to")
      ),
      breakdownBy:
        json["breakdown_by"] != null
          ? decodeString(json["breakdown_by"], path, "breakdown_by")
          : undefined,
      code: decodeString(json["code"], path, "code"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : undefined,
      eventCode: decodeString(json["event_code"], path, "event_code"),
      family: ProductFamilyRefSerializer.parse(
        json["family"],
        decodePath(path, "family")
      ),
      filters: decodeList(
        json["filters"],
        path,
        "filters",
        (item: any, p: string, i: number) =>
          FilterSerializer.parse(item, decodePath(p, i))
      ),
      groupBy:
        json["group_by"] != null
          ? decodeString(json["group_by"], path, "group_by")
          : undefined,
      id: BillableMetricIdSerializer.parse(json["id"], decodePath(path, "id")),
      measures: MetricMeasureSerializer.parse(
        json["measures"],
        decodePath(path, "measures")
      ),
      name: decodeString(json["name"], path, "name"),
      product:
        json["product"] != null
          ? ProductRefSerializer.parse(json["product"], decodePath(path, "product"))
          : undefined,
      unitConversion:
        json["unit_conversion"] != null
          ? UnitConversionSerializer.parse(
              json["unit_conversion"],
              decodePath(path, "unit_conversion")
            )
          : undefined,
      unitPlural:
        json["unit_plural"] != null
          ? decodeString(json["unit_plural"], path, "unit_plural")
          : undefined,
      unitSingular:
        json["unit_singular"] != null
          ? decodeString(json["unit_singular"], path, "unit_singular")
          : undefined,
    };
  },

  serialize(value: Metric): any {
    return {
      ...extraProperties(value, [
        "aggregation",
        "aggregationKey",
        "amountsIn",
        "archived",
        "attributedTo",
        "breakdownBy",
        "code",
        "createdAt",
        "description",
        "eventCode",
        "family",
        "filters",
        "groupBy",
        "id",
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
          : undefined,
      archived: value.archived,
      attributed_to: AttributedToSerializer.serialize(value.attributedTo),
      breakdown_by: value.breakdownBy,
      code: value.code,
      created_at: value.createdAt,
      description: value.description,
      event_code: value.eventCode,
      family: ProductFamilyRefSerializer.serialize(value.family),
      filters: value.filters.map((item: any) => FilterSerializer.serialize(item)),
      group_by: value.groupBy,
      id: BillableMetricIdSerializer.serialize(value.id),
      measures: MetricMeasureSerializer.serialize(value.measures),
      name: value.name,
      product:
        value.product != null ? ProductRefSerializer.serialize(value.product) : undefined,
      unit_conversion:
        value.unitConversion != null
          ? UnitConversionSerializer.serialize(value.unitConversion)
          : undefined,
      unit_plural: value.unitPlural,
      unit_singular: value.unitSingular,
    };
  },
};
