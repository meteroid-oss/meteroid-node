// this file is @generated
import { decodeString } from "../decode.js";
/** A value feature's type: a `number`, a `text`, one of a `select`'s options, or `json`. */
export const FeatureValueType = {
  Number: "number",
  Text: "text",
  Select: "select",
  Json: "json",
} as const;
export type FeatureValueType =
  | (typeof FeatureValueType)[keyof typeof FeatureValueType]
  | (string & {});

/** Converts `FeatureValueType` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeatureValueTypeSerializer = {
  parse(json: any, path = "$"): FeatureValueType {
    return decodeString(json, path);
  },

  serialize(value: FeatureValueType): any {
    return value;
  },
};
