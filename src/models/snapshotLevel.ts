// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type EntitlementCheckReason,
  EntitlementCheckReasonSerializer,
} from "./entitlementCheckReason.js";
import {
  type EntitlementContribution,
  EntitlementContributionSerializer,
} from "./entitlementContribution.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type FeaturePolicy, FeaturePolicySerializer } from "./featurePolicy.js";
/** A feature at one level, as the snapshot reads it. */
export interface SnapshotLevel {
  decidingSubscriptionId?: string | null | undefined;
  /** The level's resource type code, e.g. `site`; absent for the customer level. */
  level?: string | null | undefined;
  /** The row that set the value, with its source's name; absent without a value. */
  origin?: EntitlementContribution | null | undefined;
  /** `""` for the customer, else `<type code>=<key value>`. */
  path: string;
  policy: FeaturePolicy;
  /** `RESOURCE_REQUIRED` or `NOT_SUBSCRIBED` when the level needs another resource. */
  reason?: (EntitlementCheckReason | (string & {})) | null | undefined;
  /** A limit counted from a credit balance: the balance, never below 0. */
  remaining?: string | null | undefined;
  resetAt?: Date | null | undefined;
  used?: string | null | undefined;
  /**
   * Absent without a value: see `reason`; else nothing is imposed, or on the feature's own
   * level, it is not entitled.
   */
  value?: EntitlementValue | null | undefined;
}

/** Converts `SnapshotLevel` values from (`parse`) and to (`serialize`) their JSON form. */
export const SnapshotLevelSerializer = {
  parse(json: any, path = "$"): SnapshotLevel {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "deciding_subscription_id",
        "level",
        "origin",
        "path",
        "policy",
        "reason",
        "remaining",
        "reset_at",
        "used",
        "value",
      ]),
      decidingSubscriptionId:
        json["deciding_subscription_id"] != null
          ? decodeString(
              json["deciding_subscription_id"],
              path,
              "deciding_subscription_id"
            )
          : json["deciding_subscription_id"],
      level:
        json["level"] != null
          ? decodeString(json["level"], path, "level")
          : json["level"],
      origin:
        json["origin"] != null
          ? EntitlementContributionSerializer.parse(
              json["origin"],
              decodePath(path, "origin")
            )
          : json["origin"],
      path: decodeString(json["path"], path, "path"),
      policy: FeaturePolicySerializer.parse(json["policy"], decodePath(path, "policy")),
      reason:
        json["reason"] != null
          ? EntitlementCheckReasonSerializer.parse(
              json["reason"],
              decodePath(path, "reason")
            )
          : json["reason"],
      remaining:
        json["remaining"] != null
          ? decodeString(json["remaining"], path, "remaining")
          : json["remaining"],
      resetAt:
        json["reset_at"] != null
          ? decodeDateTime(json["reset_at"], path, "reset_at")
          : json["reset_at"],
      used:
        json["used"] != null ? decodeString(json["used"], path, "used") : json["used"],
      value:
        json["value"] != null
          ? EntitlementValueSerializer.parse(json["value"], decodePath(path, "value"))
          : json["value"],
    };
  },

  serialize(value: SnapshotLevel): any {
    return {
      ...extraProperties(value, [
        "decidingSubscriptionId",
        "level",
        "origin",
        "path",
        "policy",
        "reason",
        "remaining",
        "resetAt",
        "used",
        "value",
      ]),
      deciding_subscription_id: value.decidingSubscriptionId,
      level: value.level,
      origin:
        value.origin != null
          ? EntitlementContributionSerializer.serialize(value.origin)
          : value.origin,
      path: value.path,
      policy: FeaturePolicySerializer.serialize(value.policy),
      reason:
        value.reason != null
          ? EntitlementCheckReasonSerializer.serialize(value.reason)
          : value.reason,
      remaining: value.remaining,
      reset_at: value.resetAt,
      used: value.used,
      value:
        value.value != null
          ? EntitlementValueSerializer.serialize(value.value)
          : value.value,
    };
  },
};
