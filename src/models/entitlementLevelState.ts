// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import {
  type EntitlementCheckReason,
  EntitlementCheckReasonSerializer,
} from "./entitlementCheckReason.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type LevelExplain, LevelExplainSerializer } from "./levelExplain.js";
/** A feature at one level of the path: the customer, or the resource the request names. */
export interface EntitlementLevelState {
  allowed: boolean;
  decidingSubscriptionId?: string | null | undefined;
  explain?: LevelExplain | null | undefined;
  /** Past the limit of a level that allows and bills. */
  inOverage: boolean;
  /** The level's resource type code, e.g. `site`; absent for the customer level. */
  level?: string | null | undefined;
  limit?: string | null | undefined;
  nearLimit: boolean;
  /** `""` for the customer, else `<type code>=<key value>`. */
  path: string;
  reason?: (EntitlementCheckReason | (string & {})) | null | undefined;
  /** A limit counted from a credit balance: the balance, never below 0. */
  remaining?: string | null | undefined;
  resetAt?: Date | null | undefined;
  used?: string | null | undefined;
  value?: EntitlementValue | null | undefined;
}

/** Converts `EntitlementLevelState` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementLevelStateSerializer = {
  parse(json: any, path = "$"): EntitlementLevelState {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "allowed",
        "deciding_subscription_id",
        "explain",
        "in_overage",
        "level",
        "limit",
        "near_limit",
        "path",
        "reason",
        "remaining",
        "reset_at",
        "used",
        "value",
      ]),
      allowed: decodeBoolean(json["allowed"], path, "allowed"),
      decidingSubscriptionId:
        json["deciding_subscription_id"] != null
          ? decodeString(
              json["deciding_subscription_id"],
              path,
              "deciding_subscription_id"
            )
          : json["deciding_subscription_id"],
      explain:
        json["explain"] != null
          ? LevelExplainSerializer.parse(json["explain"], decodePath(path, "explain"))
          : json["explain"],
      inOverage: decodeBoolean(json["in_overage"], path, "in_overage"),
      level:
        json["level"] != null
          ? decodeString(json["level"], path, "level")
          : json["level"],
      limit:
        json["limit"] != null
          ? decodeString(json["limit"], path, "limit")
          : json["limit"],
      nearLimit: decodeBoolean(json["near_limit"], path, "near_limit"),
      path: decodeString(json["path"], path, "path"),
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

  serialize(value: EntitlementLevelState): any {
    return {
      ...extraProperties(value, [
        "allowed",
        "decidingSubscriptionId",
        "explain",
        "inOverage",
        "level",
        "limit",
        "nearLimit",
        "path",
        "reason",
        "remaining",
        "resetAt",
        "used",
        "value",
      ]),
      allowed: value.allowed,
      deciding_subscription_id: value.decidingSubscriptionId,
      explain:
        value.explain != null
          ? LevelExplainSerializer.serialize(value.explain)
          : value.explain,
      in_overage: value.inOverage,
      level: value.level,
      limit: value.limit,
      near_limit: value.nearLimit,
      path: value.path,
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
