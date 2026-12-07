// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type Rate, RateSerializer } from "./rate.js";
import { type RateCardSummary, RateCardSummarySerializer } from "./rateCardSummary.js";
/**
 * Dated rates of a metric's usage by its dimensions: each usage event is rated by the key its
 * dimensions' values match. What it rates is fixed once created.
 */
export interface RateCard extends RateCardSummary {
  /** The day `rates` are in force on. */
  at: string;
  /** The rate of each key and currency in force on `at`. */
  rates: Rate[];
  /** The changes dated after `at`. */
  scheduled: Rate[];
}

/** Converts `RateCard` values from (`parse`) and to (`serialize`) their JSON form. */
export const RateCardSerializer = {
  parse(json: any, path = "$"): RateCard {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "at",
        "rates",
        "scheduled",
        "archived",
        "code",
        "created_at",
        "credit_unit",
        "denomination",
        "dimensions",
        "id",
        "metric",
        "name",
        "on_unmatched",
        "unit_size",
      ]),
      ...pickProperties(RateCardSummarySerializer.parse(json, path), [
        "archived",
        "code",
        "createdAt",
        "creditUnit",
        "denomination",
        "dimensions",
        "id",
        "metric",
        "name",
        "onUnmatched",
        "unitSize",
      ]),
      at: decodeString(json["at"], path, "at"),
      rates: decodeList(json["rates"], path, "rates", (item: any, p: string, i: number) =>
        RateSerializer.parse(item, decodePath(p, i))
      ),
      scheduled: decodeList(
        json["scheduled"],
        path,
        "scheduled",
        (item: any, p: string, i: number) => RateSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: RateCard): any {
    return {
      ...extraProperties(value, [
        "at",
        "rates",
        "scheduled",
        "archived",
        "code",
        "createdAt",
        "creditUnit",
        "denomination",
        "dimensions",
        "id",
        "metric",
        "name",
        "onUnmatched",
        "unitSize",
      ]),
      ...pickProperties(RateCardSummarySerializer.serialize(value), [
        "archived",
        "code",
        "created_at",
        "credit_unit",
        "denomination",
        "dimensions",
        "id",
        "metric",
        "name",
        "on_unmatched",
        "unit_size",
      ]),
      at: value.at,
      rates: value.rates.map((item: any) => RateSerializer.serialize(item)),
      scheduled: value.scheduled.map((item: any) => RateSerializer.serialize(item)),
    };
  },
};
