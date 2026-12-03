// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeInteger, decodeObject, decodePath } from "../decode.js";
import { type PlanId, PlanIdSerializer } from "./planId.js";
/**
 * The plan's trial, the same on every version: a create or replace sets it at once (a replace
 * sent without one removes it), a read shows the plan's trial whatever version it reads.
 */
export interface TrialConfig {
  durationDays: number;
  /**
   * Nothing is billed during it: `true` for every trial written now. A trial recorded billed
   * before reads `false`, accepted back unchanged on a replace; any other `false` is refused
   * (`422`).
   */
  isFree: boolean;
  trialingPlanId?: PlanId | null | undefined;
}

/** Converts `TrialConfig` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialConfigSerializer = {
  parse(json: any, path = "$"): TrialConfig {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["duration_days", "is_free", "trialing_plan_id"]),
      durationDays: decodeInteger(json["duration_days"], path, "duration_days"),
      isFree: decodeBoolean(json["is_free"], path, "is_free"),
      trialingPlanId:
        json["trialing_plan_id"] != null
          ? PlanIdSerializer.parse(
              json["trialing_plan_id"],
              decodePath(path, "trialing_plan_id")
            )
          : json["trialing_plan_id"],
    };
  },

  serialize(value: TrialConfig): any {
    return {
      ...extraProperties(value, ["durationDays", "isFree", "trialingPlanId"]),
      duration_days: value.durationDays,
      is_free: value.isFree,
      trialing_plan_id:
        value.trialingPlanId != null
          ? PlanIdSerializer.serialize(value.trialingPlanId)
          : value.trialingPlanId,
    };
  },
};
