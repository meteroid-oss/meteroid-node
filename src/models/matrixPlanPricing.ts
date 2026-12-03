// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type MatrixRow, MatrixRowSerializer } from "./matrixRow.js";
/**
 * Rates by dimension a matrix can hold: per unit, one or two dimensions, each key of exact
 * values, `*` only as the second for a cell of one dimension. Returned for such rates, as before
 * DIMENSION_RATES; other rates are returned as DIMENSION_RATES. Deprecated as input: read as
 * DIMENSION_RATES of exact values.
 */
export interface MatrixPlanPricing {
  rates: MatrixRow[];
  type: "MATRIX";
}

/** Converts `MatrixPlanPricing` values from (`parse`) and to (`serialize`) their JSON form. */
export const MatrixPlanPricingSerializer = {
  parse(json: any, path = "$"): MatrixPlanPricing {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["rates", "type"]),
      rates: decodeList(json["rates"], path, "rates", (item: any, p: string, i: number) =>
        MatrixRowSerializer.parse(item, decodePath(p, i))
      ),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "MATRIX")
          : "MATRIX",
    };
  },

  serialize(value: MatrixPlanPricing): any {
    return {
      ...extraProperties(value, ["rates", "type"]),
      rates: value.rates.map((item: any) => MatrixRowSerializer.serialize(item)),
      type: value.type ?? "MATRIX",
    };
  },
};
