// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type Actor, ActorSerializer } from "./actor.js";
import {
  type EntitlementEffect,
  EntitlementEffectSerializer,
} from "./entitlementEffect.js";
import { type EntitlementId, EntitlementIdSerializer } from "./entitlementId.js";
import { type EntitlementLevel, EntitlementLevelSerializer } from "./entitlementLevel.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type FeatureId, FeatureIdSerializer } from "./featureId.js";
import { type FeaturePolicy, FeaturePolicySerializer } from "./featurePolicy.js";
/** One row. `id` is its lineage: an edit revokes the row and writes a successor under the same id. */
export interface Entitlement {
  condition?: { [key: string]: string[] } | null | undefined;
  /** When the lineage was created. */
  createdAt: Date;
  createdBy?: Actor | null | undefined;
  effect: EntitlementEffect | (string & {});
  featureId: FeatureId;
  id: EntitlementId;
  level: EntitlementLevel | (string & {});
  levelTypeId?: string | null | undefined;
  policyOverride?: FeaturePolicy | null | undefined;
  reason?: string | null | undefined;
  /** A customer override on one stored resource. */
  resourceId?: string | null | undefined;
  /** History rows: when an edit replaced the row, or it was deleted. */
  revokedAt?: Date | null | undefined;
  revokedBy?: string | null | undefined;
  /** When this row was written. */
  updatedAt: Date;
  validFrom?: Date | null | undefined;
  validUntil?: Date | null | undefined;
  value: EntitlementValue;
}

/** Converts `Entitlement` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementSerializer = {
  parse(json: any, path = "$"): Entitlement {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "condition",
        "created_at",
        "created_by",
        "effect",
        "feature_id",
        "id",
        "level",
        "level_type_id",
        "policy_override",
        "reason",
        "resource_id",
        "revoked_at",
        "revoked_by",
        "updated_at",
        "valid_from",
        "valid_until",
        "value",
      ]),
      condition:
        json["condition"] != null
          ? decodeMap(
              json["condition"],
              path,
              "condition",
              (entry: any, p: string, key: string) =>
                decodeList(entry, p, key, (item: any, p: string, i: number) =>
                  decodeString(item, p, i)
                )
            )
          : json["condition"],
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      createdBy:
        json["created_by"] != null
          ? ActorSerializer.parse(json["created_by"], decodePath(path, "created_by"))
          : json["created_by"],
      effect: EntitlementEffectSerializer.parse(
        json["effect"],
        decodePath(path, "effect")
      ),
      featureId: FeatureIdSerializer.parse(
        json["feature_id"],
        decodePath(path, "feature_id")
      ),
      id: EntitlementIdSerializer.parse(json["id"], decodePath(path, "id")),
      level: EntitlementLevelSerializer.parse(json["level"], decodePath(path, "level")),
      levelTypeId:
        json["level_type_id"] != null
          ? decodeString(json["level_type_id"], path, "level_type_id")
          : json["level_type_id"],
      policyOverride:
        json["policy_override"] != null
          ? FeaturePolicySerializer.parse(
              json["policy_override"],
              decodePath(path, "policy_override")
            )
          : json["policy_override"],
      reason:
        json["reason"] != null
          ? decodeString(json["reason"], path, "reason")
          : json["reason"],
      resourceId:
        json["resource_id"] != null
          ? decodeString(json["resource_id"], path, "resource_id")
          : json["resource_id"],
      revokedAt:
        json["revoked_at"] != null
          ? decodeDateTime(json["revoked_at"], path, "revoked_at")
          : json["revoked_at"],
      revokedBy:
        json["revoked_by"] != null
          ? decodeString(json["revoked_by"], path, "revoked_by")
          : json["revoked_by"],
      updatedAt: decodeDateTime(json["updated_at"], path, "updated_at"),
      validFrom:
        json["valid_from"] != null
          ? decodeDateTime(json["valid_from"], path, "valid_from")
          : json["valid_from"],
      validUntil:
        json["valid_until"] != null
          ? decodeDateTime(json["valid_until"], path, "valid_until")
          : json["valid_until"],
      value: EntitlementValueSerializer.parse(json["value"], decodePath(path, "value")),
    };
  },

  serialize(value: Entitlement): any {
    return {
      ...extraProperties(value, [
        "condition",
        "createdAt",
        "createdBy",
        "effect",
        "featureId",
        "id",
        "level",
        "levelTypeId",
        "policyOverride",
        "reason",
        "resourceId",
        "revokedAt",
        "revokedBy",
        "updatedAt",
        "validFrom",
        "validUntil",
        "value",
      ]),
      condition: value.condition,
      created_at: value.createdAt,
      created_by:
        value.createdBy != null
          ? ActorSerializer.serialize(value.createdBy)
          : value.createdBy,
      effect: EntitlementEffectSerializer.serialize(value.effect),
      feature_id: FeatureIdSerializer.serialize(value.featureId),
      id: EntitlementIdSerializer.serialize(value.id),
      level: EntitlementLevelSerializer.serialize(value.level),
      level_type_id: value.levelTypeId,
      policy_override:
        value.policyOverride != null
          ? FeaturePolicySerializer.serialize(value.policyOverride)
          : value.policyOverride,
      reason: value.reason,
      resource_id: value.resourceId,
      revoked_at: value.revokedAt,
      revoked_by: value.revokedBy,
      updated_at: value.updatedAt,
      valid_from: value.validFrom,
      valid_until: value.validUntil,
      value: EntitlementValueSerializer.serialize(value.value),
    };
  },
};
