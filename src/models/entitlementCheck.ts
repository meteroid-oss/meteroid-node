// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type ConfigValue, ConfigValueSerializer } from "./configValue.js";
import {
  type EntitlementCheckFeature,
  EntitlementCheckFeatureSerializer,
} from "./entitlementCheckFeature.js";
import {
  type EntitlementCheckLimit,
  EntitlementCheckLimitSerializer,
} from "./entitlementCheckLimit.js";
import {
  type EntitlementCheckPeriod,
  EntitlementCheckPeriodSerializer,
} from "./entitlementCheckPeriod.js";
import {
  type EntitlementCheckReason,
  EntitlementCheckReasonSerializer,
} from "./entitlementCheckReason.js";
import {
  type EntitlementCheckReasonType,
  EntitlementCheckReasonTypeSerializer,
} from "./entitlementCheckReasonType.js";
import {
  type EntitlementLevelState,
  EntitlementLevelStateSerializer,
} from "./entitlementLevelState.js";
import { type UsageSource, UsageSourceSerializer } from "./usageSource.js";
/** Whether a customer may consume more of a feature now. Every level on the path must allow. */
export interface EntitlementCheck {
  allowed: boolean;
  /**
   * When the answer was given; while usage cannot be read, when the usage that answered was last
   * counted.
   */
  asOf: Date;
  attributesIgnored: string[];
  /** True when the usage was read when checking. */
  exact: boolean;
  feature: EntitlementCheckFeature;
  /** Same as `allowed`. */
  hasAccess: boolean;
  /** `resource_omitted`: customer subscriptions answered while resource ones include the feature. */
  hint?: string | null | undefined;
  /** A limit that allows overage is exceeded by the request: access is granted, and billed. */
  inOverage: boolean;
  /** Deprecated: always 0. */
  lagMs: number;
  levels: EntitlementLevelState[];
  limit?: string | null | undefined;
  /**
   * Deprecated: always empty. Customer-specific limits are entitlement overrides, reported in
   * `used`, `limit` and `remaining`.
   */
  limits: EntitlementCheckLimit[];
  /**
   * True when a level is within 5% of its hard limit or past it (used against the limit). While
   * true, check before every request and do not cache an answer that grants access.
   */
  nearLimit: boolean;
  /** The current period of the limit's usage; absent for a limit counted by your app. */
  period?: EntitlementCheckPeriod | null | undefined;
  reason: EntitlementCheckReason | (string & {});
  reasonType?: (EntitlementCheckReasonType | (string & {})) | null | undefined;
  /**
   * Units left before the limit, grace excluded; for a limit counted from a credit balance, the
   * balance (`requested` is in credits).
   */
  remaining?: string | null | undefined;
  /** When to check again, in milliseconds. */
  retryAfterMs?: number | null | undefined;
  usageSource: UsageSource | (string & {});
  /**
   * `used`, `limit`, `remaining` and `period` report the level that denies, else the feature's
   * own. Absent without a limit.
   */
  used?: string | null | undefined;
  /** The value of a `VALUE` feature. */
  value?: ConfigValue | null | undefined;
  warnings: string[];
}

/** Converts `EntitlementCheck` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementCheckSerializer = {
  parse(json: any, path = "$"): EntitlementCheck {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "allowed",
        "as_of",
        "attributes_ignored",
        "exact",
        "feature",
        "has_access",
        "hint",
        "in_overage",
        "lag_ms",
        "levels",
        "limit",
        "limits",
        "near_limit",
        "period",
        "reason",
        "reason_type",
        "remaining",
        "retry_after_ms",
        "usage_source",
        "used",
        "value",
        "warnings",
      ]),
      allowed: decodeBoolean(json["allowed"], path, "allowed"),
      asOf: decodeDateTime(json["as_of"], path, "as_of"),
      attributesIgnored: decodeList(
        json["attributes_ignored"],
        path,
        "attributes_ignored",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      exact: decodeBoolean(json["exact"], path, "exact"),
      feature: EntitlementCheckFeatureSerializer.parse(
        json["feature"],
        decodePath(path, "feature")
      ),
      hasAccess: decodeBoolean(json["has_access"], path, "has_access"),
      hint:
        json["hint"] != null ? decodeString(json["hint"], path, "hint") : json["hint"],
      inOverage: decodeBoolean(json["in_overage"], path, "in_overage"),
      lagMs: decodeInteger(json["lag_ms"], path, "lag_ms"),
      levels: decodeList(
        json["levels"],
        path,
        "levels",
        (item: any, p: string, i: number) =>
          EntitlementLevelStateSerializer.parse(item, decodePath(p, i))
      ),
      limit:
        json["limit"] != null
          ? decodeString(json["limit"], path, "limit")
          : json["limit"],
      limits: decodeList(
        json["limits"],
        path,
        "limits",
        (item: any, p: string, i: number) =>
          EntitlementCheckLimitSerializer.parse(item, decodePath(p, i))
      ),
      nearLimit: decodeBoolean(json["near_limit"], path, "near_limit"),
      period:
        json["period"] != null
          ? EntitlementCheckPeriodSerializer.parse(
              json["period"],
              decodePath(path, "period")
            )
          : json["period"],
      reason: EntitlementCheckReasonSerializer.parse(
        json["reason"],
        decodePath(path, "reason")
      ),
      reasonType:
        json["reason_type"] != null
          ? EntitlementCheckReasonTypeSerializer.parse(
              json["reason_type"],
              decodePath(path, "reason_type")
            )
          : json["reason_type"],
      remaining:
        json["remaining"] != null
          ? decodeString(json["remaining"], path, "remaining")
          : json["remaining"],
      retryAfterMs:
        json["retry_after_ms"] != null
          ? decodeInteger(json["retry_after_ms"], path, "retry_after_ms")
          : json["retry_after_ms"],
      usageSource: UsageSourceSerializer.parse(
        json["usage_source"],
        decodePath(path, "usage_source")
      ),
      used:
        json["used"] != null ? decodeString(json["used"], path, "used") : json["used"],
      value:
        json["value"] != null
          ? ConfigValueSerializer.parse(json["value"], decodePath(path, "value"))
          : json["value"],
      warnings: decodeList(
        json["warnings"],
        path,
        "warnings",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
    };
  },

  serialize(value: EntitlementCheck): any {
    return {
      ...extraProperties(value, [
        "allowed",
        "asOf",
        "attributesIgnored",
        "exact",
        "feature",
        "hasAccess",
        "hint",
        "inOverage",
        "lagMs",
        "levels",
        "limit",
        "limits",
        "nearLimit",
        "period",
        "reason",
        "reasonType",
        "remaining",
        "retryAfterMs",
        "usageSource",
        "used",
        "value",
        "warnings",
      ]),
      allowed: value.allowed,
      as_of: value.asOf,
      attributes_ignored: value.attributesIgnored,
      exact: value.exact,
      feature: EntitlementCheckFeatureSerializer.serialize(value.feature),
      has_access: value.hasAccess,
      hint: value.hint,
      in_overage: value.inOverage,
      lag_ms: value.lagMs,
      levels: value.levels.map((item: any) =>
        EntitlementLevelStateSerializer.serialize(item)
      ),
      limit: value.limit,
      limits: value.limits.map((item: any) =>
        EntitlementCheckLimitSerializer.serialize(item)
      ),
      near_limit: value.nearLimit,
      period:
        value.period != null
          ? EntitlementCheckPeriodSerializer.serialize(value.period)
          : value.period,
      reason: EntitlementCheckReasonSerializer.serialize(value.reason),
      reason_type:
        value.reasonType != null
          ? EntitlementCheckReasonTypeSerializer.serialize(value.reasonType)
          : value.reasonType,
      remaining: value.remaining,
      retry_after_ms: value.retryAfterMs,
      usage_source: UsageSourceSerializer.serialize(value.usageSource),
      used: value.used,
      value:
        value.value != null ? ConfigValueSerializer.serialize(value.value) : value.value,
      warnings: value.warnings,
    };
  },
};
