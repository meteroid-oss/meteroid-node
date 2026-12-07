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
import { type CreditUnitRef, CreditUnitRefSerializer } from "./creditUnitRef.js";
import { type Denomination, DenominationSerializer } from "./denomination.js";
import { type MetricRef, MetricRefSerializer } from "./metricRef.js";
import { type RateCardId, RateCardIdSerializer } from "./rateCardId.js";
import { type Unmatched, UnmatchedSerializer } from "./unmatched.js";
/** A rate card as lists read it, without its rates: read a card for them. */
export interface RateCardSummary {
  /** Archived: it prices no new charge; the prices it rates keep rating. */
  archived: boolean;
  code: string;
  createdAt: Date;
  /** The credit unit the rates are in, on a `credit_unit` card. */
  creditUnit?: CreditUnitRef | undefined;
  denomination: Denomination;
  /** The event properties a rate's `key` matches, in its order. */
  dimensions: string[];
  id: RateCardId;
  /** The metric rated. */
  metric: MetricRef;
  name: string;
  /**
   * What usage no key matches does: `hold` keeps the invoice waiting until it is rated,
   * `ignore` leaves it unbilled.
   */
  onUnmatched: Unmatched;
  /** Rates are per this many units (1000000: per 1M tokens). */
  unitSize: string;
}

/** Converts `RateCardSummary` values from (`parse`) and to (`serialize`) their JSON form. */
export const RateCardSummarySerializer = {
  parse(json: any, path = "$"): RateCardSummary {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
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
      archived: decodeBoolean(json["archived"], path, "archived"),
      code: decodeString(json["code"], path, "code"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      creditUnit:
        json["credit_unit"] != null
          ? CreditUnitRefSerializer.parse(
              json["credit_unit"],
              decodePath(path, "credit_unit")
            )
          : undefined,
      denomination: DenominationSerializer.parse(
        json["denomination"],
        decodePath(path, "denomination")
      ),
      dimensions: decodeList(
        json["dimensions"],
        path,
        "dimensions",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      id: RateCardIdSerializer.parse(json["id"], decodePath(path, "id")),
      metric: MetricRefSerializer.parse(json["metric"], decodePath(path, "metric")),
      name: decodeString(json["name"], path, "name"),
      onUnmatched: UnmatchedSerializer.parse(
        json["on_unmatched"],
        decodePath(path, "on_unmatched")
      ),
      unitSize: decodeString(json["unit_size"], path, "unit_size"),
    };
  },

  serialize(value: RateCardSummary): any {
    return {
      ...extraProperties(value, [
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
      archived: value.archived,
      code: value.code,
      created_at: value.createdAt,
      credit_unit:
        value.creditUnit != null
          ? CreditUnitRefSerializer.serialize(value.creditUnit)
          : undefined,
      denomination: DenominationSerializer.serialize(value.denomination),
      dimensions: value.dimensions,
      id: RateCardIdSerializer.serialize(value.id),
      metric: MetricRefSerializer.serialize(value.metric),
      name: value.name,
      on_unmatched: UnmatchedSerializer.serialize(value.onUnmatched),
      unit_size: value.unitSize,
    };
  },
};
