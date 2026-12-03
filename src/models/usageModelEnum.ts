// this file is @generated
import { decodeString } from "../decode.js";

export const UsageModelEnum = {
  PerUnit: "PER_UNIT",
  Tiered: "TIERED",
  Volume: "VOLUME",
  Package: "PACKAGE",
  Matrix: "MATRIX",
  RateCard: "RATE_CARD",
  DimensionRates: "DIMENSION_RATES",
  Percentage: "PERCENTAGE",
  Dynamic: "DYNAMIC",
} as const;
export type UsageModelEnum = (typeof UsageModelEnum)[keyof typeof UsageModelEnum];

/** Converts `UsageModelEnum` values from (`parse`) and to (`serialize`) their JSON form. */
export const UsageModelEnumSerializer = {
  parse(json: any, path = "$"): UsageModelEnum {
    return decodeString(json, path) as UsageModelEnum;
  },

  serialize(value: UsageModelEnum | (string & {})): any {
    return value;
  },
};
