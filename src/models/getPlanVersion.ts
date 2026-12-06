// this file is @generated
import { decodeString } from "../decode.js";

export const GetPlanVersion = {
  Active: "active",
  Draft: "draft",
} as const;
export type GetPlanVersion =
  | (typeof GetPlanVersion)[keyof typeof GetPlanVersion]
  | (string & {});

/** Converts `GetPlanVersion` values from (`parse`) and to (`serialize`) their JSON form. */
export const GetPlanVersionSerializer = {
  parse(json: any, path = "$"): GetPlanVersion {
    return decodeString(json, path);
  },

  serialize(value: GetPlanVersion): any {
    return value;
  },
};
