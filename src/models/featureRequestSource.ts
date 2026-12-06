// this file is @generated
import { decodeString } from "../decode.js";
/** Where the request was made. */
export const FeatureRequestSource = {
  Dashboard: "dashboard",
  Api: "api",
  Client: "client",
  Portal: "portal",
  License: "license",
} as const;
export type FeatureRequestSource =
  | (typeof FeatureRequestSource)[keyof typeof FeatureRequestSource]
  | (string & {});

/** Converts `FeatureRequestSource` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeatureRequestSourceSerializer = {
  parse(json: any, path = "$"): FeatureRequestSource {
    return decodeString(json, path);
  },

  serialize(value: FeatureRequestSource): any {
    return value;
  },
};
