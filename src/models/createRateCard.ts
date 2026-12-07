// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type DenominationInput,
  DenominationInputSerializer,
} from "./denominationInput.js";
import { type Unmatched, UnmatchedSerializer } from "./unmatched.js";
/** A card and what it rates, fixed once created; its rates are set with `PATCH …/rates`. */
export interface CreateRateCard {
  /** Unique per tenant, immutable. */
  code: string;
  /** The credit unit, by id, of a `credit_unit` card. */
  creditUnit?: string | null | undefined;
  denomination?: DenominationInput | undefined;
  /** One to four distinct event properties. */
  dimensions: string[];
  /** The metric rated, by code or id: one that adds up (a sum or a count). */
  metric: string;
  name: string;
  /**
   * What usage no key matches does: `hold` (the default) keeps the invoice waiting until it
   * is rated, `ignore` leaves it unbilled.
   */
  onUnmatched?: Unmatched | undefined;
  /** Rates are per this many units; 1 when left out. */
  unitSize?: string | null | undefined;
}

/** Converts `CreateRateCard` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateRateCardSerializer = {
  parse(json: any, path = "$"): CreateRateCard {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "code",
        "credit_unit",
        "denomination",
        "dimensions",
        "metric",
        "name",
        "on_unmatched",
        "unit_size",
      ]),
      code: decodeString(json["code"], path, "code"),
      creditUnit:
        json["credit_unit"] != null
          ? decodeString(json["credit_unit"], path, "credit_unit")
          : json["credit_unit"],
      denomination:
        json["denomination"] != null
          ? DenominationInputSerializer.parse(
              json["denomination"],
              decodePath(path, "denomination")
            )
          : undefined,
      dimensions: decodeList(
        json["dimensions"],
        path,
        "dimensions",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      metric: decodeString(json["metric"], path, "metric"),
      name: decodeString(json["name"], path, "name"),
      onUnmatched:
        json["on_unmatched"] != null
          ? UnmatchedSerializer.parse(
              json["on_unmatched"],
              decodePath(path, "on_unmatched")
            )
          : undefined,
      unitSize:
        json["unit_size"] != null
          ? decodeString(json["unit_size"], path, "unit_size")
          : json["unit_size"],
    };
  },

  serialize(value: CreateRateCard): any {
    return {
      ...extraProperties(value, [
        "code",
        "creditUnit",
        "denomination",
        "dimensions",
        "metric",
        "name",
        "onUnmatched",
        "unitSize",
      ]),
      code: value.code,
      credit_unit: value.creditUnit,
      denomination:
        value.denomination != null
          ? DenominationInputSerializer.serialize(value.denomination)
          : undefined,
      dimensions: value.dimensions,
      metric: value.metric,
      name: value.name,
      on_unmatched:
        value.onUnmatched != null
          ? UnmatchedSerializer.serialize(value.onUnmatched)
          : undefined,
      unit_size: value.unitSize,
    };
  },
};
