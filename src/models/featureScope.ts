// this file is @generated
import { decodeString } from "../decode.js";

export const FeatureScope = {
  Customer: "customer",
  Resource: "resource",
} as const;
export type FeatureScope = (typeof FeatureScope)[keyof typeof FeatureScope];

/** Converts `FeatureScope` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeatureScopeSerializer = {
  parse(json: any, path = "$"): FeatureScope {
    return decodeString(json, path) as FeatureScope;
  },

  serialize(value: FeatureScope | (string & {})): any {
    return value;
  },
};
