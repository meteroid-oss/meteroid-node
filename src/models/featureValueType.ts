// this file is @generated
import { decodeString } from "../decode.js";

export const FeatureValueType = {
  Number: "NUMBER",
  Text: "TEXT",
  Select: "SELECT",
  Json: "JSON",
} as const;
export type FeatureValueType = (typeof FeatureValueType)[keyof typeof FeatureValueType];

/** Converts `FeatureValueType` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeatureValueTypeSerializer = {
  parse(json: any, path = "$"): FeatureValueType {
    return decodeString(json, path) as FeatureValueType;
  },

  serialize(value: FeatureValueType | (string & {})): any {
    return value;
  },
};
