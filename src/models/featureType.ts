// this file is @generated
import { decodeObject } from "../decode.js";
import { type BooleanFeature, BooleanFeatureSerializer } from "./booleanFeature.js";
import { type LimitFeature, LimitFeatureSerializer } from "./limitFeature.js";
import { type ValueFeature, ValueFeatureSerializer } from "./valueFeature.js";

export interface FeatureTypeBoolean extends BooleanFeature {
  type: "boolean";
}
export interface FeatureTypeValue extends ValueFeature {
  type: "value";
}
export interface FeatureTypeLimit extends LimitFeature {
  type: "limit";
}

/**
 * What a feature is. Its type, `value_type`, `counted_by`, `metric` and `credit_unit` are fixed
 * once created.
 */
export type FeatureType = FeatureTypeBoolean | FeatureTypeValue | FeatureTypeLimit;

/** Converts `FeatureType` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeatureTypeSerializer = {
  parse(json: any, path = "$"): FeatureType {
    decodeObject(json, path);
    switch (json["type"]) {
      case "boolean":
        return {
          ...BooleanFeatureSerializer.parse(json, path),
          type: "boolean",
        };
      case "value":
        return {
          ...ValueFeatureSerializer.parse(json, path),
          type: "value",
        };
      case "limit":
        return {
          ...LimitFeatureSerializer.parse(json, path),
          type: "limit",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: FeatureType): any {
    switch (value.type) {
      case "boolean":
        return {
          ...BooleanFeatureSerializer.serialize(value),
          type: "boolean",
        };
      case "value":
        return {
          ...ValueFeatureSerializer.serialize(value),
          type: "value",
        };
      case "limit":
        return {
          ...LimitFeatureSerializer.serialize(value),
          type: "limit",
        };
      default:
        return value;
    }
  },
};
