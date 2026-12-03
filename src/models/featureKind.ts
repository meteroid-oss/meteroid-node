// this file is @generated
import { decodeString } from "../decode.js";

export const FeatureKind = {
  Boolean: "BOOLEAN",
  Value: "VALUE",
  Limit: "LIMIT",
} as const;
export type FeatureKind = (typeof FeatureKind)[keyof typeof FeatureKind];

/** Converts `FeatureKind` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeatureKindSerializer = {
  parse(json: any, path = "$"): FeatureKind {
    return decodeString(json, path) as FeatureKind;
  },

  serialize(value: FeatureKind | (string & {})): any {
    return value;
  },
};
