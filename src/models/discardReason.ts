// this file is @generated
import { decodeString } from "../decode.js";

export const DiscardReason = {
  ReplacedByHigherTier: "REPLACED_BY_HIGHER_TIER",
  LostWithinTier: "LOST_WITHIN_TIER",
  NoEffect: "NO_EFFECT",
  NoBaseOnLevel: "NO_BASE_ON_LEVEL",
  EffectNotAllowed: "EFFECT_NOT_ALLOWED",
  ConditionNotMet: "CONDITION_NOT_MET",
  NotInEffect: "NOT_IN_EFFECT",
} as const;
export type DiscardReason = (typeof DiscardReason)[keyof typeof DiscardReason];

/** Converts `DiscardReason` values from (`parse`) and to (`serialize`) their JSON form. */
export const DiscardReasonSerializer = {
  parse(json: any, path = "$"): DiscardReason {
    return decodeString(json, path) as DiscardReason;
  },

  serialize(value: DiscardReason | (string & {})): any {
    return value;
  },
};
