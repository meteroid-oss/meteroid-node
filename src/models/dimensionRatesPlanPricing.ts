// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type DimensionRate, DimensionRateSerializer } from "./dimensionRate.js";
import {
  type RateCardUnmatched,
  RateCardUnmatchedSerializer,
} from "./rateCardUnmatched.js";
/**
 * Usage rated by its dimensions at rates the price holds, matched as a rate card's keys are:
 * the most specific key wins. Rates a matrix can hold are returned as MATRIX.
 */
export interface DimensionRatesPlanPricing {
  /** In the order that decides between keys equally specific on an earlier one. */
  dimensions: string[];
  onUnmatched?: RateCardUnmatched | undefined;
  rates: DimensionRate[];
  type: "DIMENSION_RATES";
  /** Rates are per this many units of the metric (1000000: per 1M tokens); 1 when absent. */
  unitSize?: string | undefined;
}

/** Converts `DimensionRatesPlanPricing` values from (`parse`) and to (`serialize`) their JSON form. */
export const DimensionRatesPlanPricingSerializer = {
  parse(json: any, path = "$"): DimensionRatesPlanPricing {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "dimensions",
        "on_unmatched",
        "rates",
        "type",
        "unit_size",
      ]),
      dimensions: decodeList(
        json["dimensions"],
        path,
        "dimensions",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      onUnmatched:
        json["on_unmatched"] != null
          ? RateCardUnmatchedSerializer.parse(
              json["on_unmatched"],
              decodePath(path, "on_unmatched")
            )
          : undefined,
      rates: decodeList(json["rates"], path, "rates", (item: any, p: string, i: number) =>
        DimensionRateSerializer.parse(item, decodePath(p, i))
      ),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "DIMENSION_RATES")
          : "DIMENSION_RATES",
      unitSize:
        json["unit_size"] != null
          ? decodeString(json["unit_size"], path, "unit_size")
          : undefined,
    };
  },

  serialize(value: DimensionRatesPlanPricing): any {
    return {
      ...extraProperties(value, [
        "dimensions",
        "onUnmatched",
        "rates",
        "type",
        "unitSize",
      ]),
      dimensions: value.dimensions,
      on_unmatched:
        value.onUnmatched != null
          ? RateCardUnmatchedSerializer.serialize(value.onUnmatched)
          : undefined,
      rates: value.rates.map((item: any) => DimensionRateSerializer.serialize(item)),
      type: value.type ?? "DIMENSION_RATES",
      unit_size: value.unitSize,
    };
  },
};
