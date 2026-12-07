// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath } from "../decode.js";
import { type Rounding, RoundingSerializer } from "./rounding.js";
/** Usage divided by `factor` (tokens priced per 1M: 1000000), then each period's total rounded. */
export interface UnitConversion {
  /** What usage is divided by, 1 or more. */
  factor: number;
  /** How each period's divided total is rounded. */
  rounding: Rounding;
}

/** Converts `UnitConversion` values from (`parse`) and to (`serialize`) their JSON form. */
export const UnitConversionSerializer = {
  parse(json: any, path = "$"): UnitConversion {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["factor", "rounding"]),
      factor: decodeInteger(json["factor"], path, "factor"),
      rounding: RoundingSerializer.parse(json["rounding"], decodePath(path, "rounding")),
    };
  },

  serialize(value: UnitConversion): any {
    return {
      ...extraProperties(value, ["factor", "rounding"]),
      factor: value.factor,
      rounding: RoundingSerializer.serialize(value.rounding),
    };
  },
};
