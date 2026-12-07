// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a version is in its life: `draft`, being written and not sold yet; `active`, the one
 * new subscriptions get; `superseded`, published then replaced by a later version, its
 * subscriptions keeping it.
 */
export const VersionStatus = {
  Draft: "draft",
  Active: "active",
  Superseded: "superseded",
} as const;
export type VersionStatus =
  | (typeof VersionStatus)[keyof typeof VersionStatus]
  | (string & {});

/** Converts `VersionStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const VersionStatusSerializer = {
  parse(json: any, path = "$"): VersionStatus {
    return decodeString(json, path);
  },

  serialize(value: VersionStatus): any {
    return value;
  },
};
