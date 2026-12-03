// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import {
  type EntitlementOverageBehavior,
  EntitlementOverageBehaviorSerializer,
} from "./entitlementOverageBehavior.js";
import { type ResetPeriod, ResetPeriodSerializer } from "./resetPeriod.js";
/**
 * A limit: no `limit` is unlimited, `enabled: false` is off. Resets, behavior at the limit and
 * thresholds are the feature's `policy` or a Set to row's `policy_override`. The deprecated terms
 * are read on writes: a Set to row takes them as its override, others refuse them unless equal.
 */
export interface MeteredEntitlementValue {
  enabled?: boolean | undefined;
  /**
   * Deprecated: the policy's `grace_pct`.
   *
   * @deprecated
   */
  gracePct?: number | null | undefined;
  /**
   * Deprecated: no longer supported, a limit applies per resource instead (`level`). Only
   * `null` is accepted.
   *
   * @deprecated
   */
  groupBy?: string | null | undefined;
  limit?: string | null | undefined;
  /** Deprecated: the policy's `at_limit` (`ALLOW` is `ALLOW_AND_BILL`, `BLOCK` is `DENY`). */
  overageBehavior?: EntitlementOverageBehavior | null | undefined;
  /**
   * Deprecated: the policy's `resets` and `period`. Write-only, like the terms below: one
   * omitted keeps the policy in effect; `null` sets the others to their default.
   */
  resetPeriod?: ResetPeriod | null | undefined;
  /**
   * Deprecated: the policy's `thresholds`.
   *
   * @deprecated
   */
  thresholds?: number[] | null | undefined;
  type: "METERED";
  /**
   * Deprecated: a single threshold, read only when `thresholds` is omitted or empty.
   *
   * @deprecated
   */
  warningThresholdPct?: number | null | undefined;
}

/** Converts `MeteredEntitlementValue` values from (`parse`) and to (`serialize`) their JSON form. */
export const MeteredEntitlementValueSerializer = {
  parse(json: any, path = "$"): MeteredEntitlementValue {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "enabled",
        "grace_pct",
        "group_by",
        "limit",
        "overage_behavior",
        "reset_period",
        "thresholds",
        "type",
        "warning_threshold_pct",
      ]),
      enabled:
        json["enabled"] != null
          ? decodeBoolean(json["enabled"], path, "enabled")
          : undefined,
      gracePct:
        json["grace_pct"] != null
          ? decodeInteger(json["grace_pct"], path, "grace_pct")
          : json["grace_pct"],
      groupBy:
        json["group_by"] != null
          ? decodeString(json["group_by"], path, "group_by")
          : json["group_by"],
      limit:
        json["limit"] != null
          ? decodeString(json["limit"], path, "limit")
          : json["limit"],
      overageBehavior:
        json["overage_behavior"] != null
          ? EntitlementOverageBehaviorSerializer.parse(
              json["overage_behavior"],
              decodePath(path, "overage_behavior")
            )
          : json["overage_behavior"],
      resetPeriod:
        json["reset_period"] != null
          ? ResetPeriodSerializer.parse(
              json["reset_period"],
              decodePath(path, "reset_period")
            )
          : json["reset_period"],
      thresholds:
        json["thresholds"] != null
          ? decodeList(
              json["thresholds"],
              path,
              "thresholds",
              (item: any, p: string, i: number) => decodeInteger(item, p, i)
            )
          : json["thresholds"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "METERED")
          : "METERED",
      warningThresholdPct:
        json["warning_threshold_pct"] != null
          ? decodeInteger(json["warning_threshold_pct"], path, "warning_threshold_pct")
          : json["warning_threshold_pct"],
    };
  },

  serialize(value: MeteredEntitlementValue): any {
    return {
      ...extraProperties(value, [
        "enabled",
        "gracePct",
        "groupBy",
        "limit",
        "overageBehavior",
        "resetPeriod",
        "thresholds",
        "type",
        "warningThresholdPct",
      ]),
      enabled: value.enabled,
      grace_pct: value.gracePct,
      group_by: value.groupBy,
      limit: value.limit,
      overage_behavior:
        value.overageBehavior != null
          ? EntitlementOverageBehaviorSerializer.serialize(value.overageBehavior)
          : value.overageBehavior,
      reset_period:
        value.resetPeriod != null
          ? ResetPeriodSerializer.serialize(value.resetPeriod)
          : value.resetPeriod,
      thresholds: value.thresholds,
      type: value.type ?? "METERED",
      warning_threshold_pct: value.warningThresholdPct,
    };
  },
};
