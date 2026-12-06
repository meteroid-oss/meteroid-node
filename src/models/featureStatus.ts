// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a feature is: `active`, entitling as its rows say; `disabled`, entitling no one, its
 * rows kept; `archived`, hidden with its rows until unarchived, its code free for another
 * feature.
 */
export const FeatureStatus = {
  Active: "active",
  Disabled: "disabled",
  Archived: "archived",
} as const;
export type FeatureStatus =
  | (typeof FeatureStatus)[keyof typeof FeatureStatus]
  | (string & {});

/** Converts `FeatureStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeatureStatusSerializer = {
  parse(json: any, path = "$"): FeatureStatus {
    return decodeString(json, path);
  },

  serialize(value: FeatureStatus): any {
    return value;
  },
};
