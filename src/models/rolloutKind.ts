// this file is @generated
import { decodeString } from "../decode.js";

export const RolloutKind = {
  VersionMove: "version_move",
  PlanMove: "plan_move",
  Indexation: "indexation",
} as const;
export type RolloutKind = (typeof RolloutKind)[keyof typeof RolloutKind] | (string & {});

/** Converts `RolloutKind` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutKindSerializer = {
  parse(json: any, path = "$"): RolloutKind {
    return decodeString(json, path);
  },

  serialize(value: RolloutKind): any {
    return value;
  },
};
