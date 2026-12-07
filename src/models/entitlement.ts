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
import { type ChangeActor, ChangeActorSerializer } from "./changeActor.js";
import { type DefaultReach, DefaultReachSerializer } from "./defaultReach.js";
import {
  type EntitlementEffect,
  EntitlementEffectSerializer,
} from "./entitlementEffect.js";
import { type EntitlementId, EntitlementIdSerializer } from "./entitlementId.js";
import { type EntitlementOwner, EntitlementOwnerSerializer } from "./entitlementOwner.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type GrantedCredits, GrantedCreditsSerializer } from "./grantedCredits.js";
import { type LevelKind, LevelKindSerializer } from "./levelKind.js";
import { type Policy, PolicySerializer } from "./policy.js";
import { type ResourceRef, ResourceRefSerializer } from "./resourceRef.js";
/**
 * A value given to a feature by its owner (a plan version, an add-on, a subscription, a
 * customer override or the feature's defaults). Editing a row keeps its id: the edit becomes a
 * new version, and `GET /entitlements/{id}/history` lists them all.
 */
export interface Entitlement {
  /**
   * `{"<type>.<attribute>": [values]}`: the row applies only where each attribute holds one
   * of its values.
   */
  condition?: { [key: string]: string[] } | undefined;
  /** When the row was first written. */
  createdAt: Date;
  /** Who wrote this version; absent when it was not recorded. */
  createdBy?: ChangeActor | undefined;
  /**
   * A limit counted from credits, in a plan version's or an add-on's list: the credits its
   * credit charges grant of the unit.
   */
  credits?: GrantedCredits | undefined;
  /** How the value combines with the rows before it. */
  effect: EntitlementEffect;
  /** The feature, by code. */
  feature: string;
  /** The row's id, kept by its edits. */
  id: EntitlementId;
  /**
   * Where the value applies. A row written without `level` reads at its feature's level
   * (`applies_per`).
   */
  level: LevelKind;
  /** What the row belongs to. */
  owner: EntitlementOwner;
  /** A `set` row's own policy for its limit, in place of the feature's. */
  policy?: Policy | undefined;
  /** A feature's default row: who it reaches. */
  reach?: DefaultReach | undefined;
  /** Why the row was written, as its writer said. */
  reason?: string | undefined;
  /** A customer's override for one of its stored resources only. */
  resource?: ResourceRef | undefined;
  /** With `level: resource_type`: the type's code. */
  resourceType?: string | undefined;
  /** When this version stopped applying: replaced by an edit, or revoked. */
  revokedAt?: Date | undefined;
  /** Who revoked it, when it was revoked rather than edited. */
  revokedBy?: string | undefined;
  /** When this version was written. */
  updatedAt: Date;
  /** When the row starts applying; absent: from its creation. */
  validFrom?: Date | undefined;
  /** When the row stops applying; absent: it does not end. */
  validUntil?: Date | undefined;
  /** What the row gives the feature. */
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
        "credits",
        "effect",
        "feature",
        "id",
        "level",
        "owner",
        "policy",
        "reach",
        "reason",
        "resource",
        "resource_type",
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
          : undefined,
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      createdBy:
        json["created_by"] != null
          ? ChangeActorSerializer.parse(
              json["created_by"],
              decodePath(path, "created_by")
            )
          : undefined,
      credits:
        json["credits"] != null
          ? GrantedCreditsSerializer.parse(json["credits"], decodePath(path, "credits"))
          : undefined,
      effect: EntitlementEffectSerializer.parse(
        json["effect"],
        decodePath(path, "effect")
      ),
      feature: decodeString(json["feature"], path, "feature"),
      id: EntitlementIdSerializer.parse(json["id"], decodePath(path, "id")),
      level: LevelKindSerializer.parse(json["level"], decodePath(path, "level")),
      owner: EntitlementOwnerSerializer.parse(json["owner"], decodePath(path, "owner")),
      policy:
        json["policy"] != null
          ? PolicySerializer.parse(json["policy"], decodePath(path, "policy"))
          : undefined,
      reach:
        json["reach"] != null
          ? DefaultReachSerializer.parse(json["reach"], decodePath(path, "reach"))
          : undefined,
      reason:
        json["reason"] != null ? decodeString(json["reason"], path, "reason") : undefined,
      resource:
        json["resource"] != null
          ? ResourceRefSerializer.parse(json["resource"], decodePath(path, "resource"))
          : undefined,
      resourceType:
        json["resource_type"] != null
          ? decodeString(json["resource_type"], path, "resource_type")
          : undefined,
      revokedAt:
        json["revoked_at"] != null
          ? decodeDateTime(json["revoked_at"], path, "revoked_at")
          : undefined,
      revokedBy:
        json["revoked_by"] != null
          ? decodeString(json["revoked_by"], path, "revoked_by")
          : undefined,
      updatedAt: decodeDateTime(json["updated_at"], path, "updated_at"),
      validFrom:
        json["valid_from"] != null
          ? decodeDateTime(json["valid_from"], path, "valid_from")
          : undefined,
      validUntil:
        json["valid_until"] != null
          ? decodeDateTime(json["valid_until"], path, "valid_until")
          : undefined,
      value: EntitlementValueSerializer.parse(json["value"], decodePath(path, "value")),
    };
  },

  serialize(value: Entitlement): any {
    return {
      ...extraProperties(value, [
        "condition",
        "createdAt",
        "createdBy",
        "credits",
        "effect",
        "feature",
        "id",
        "level",
        "owner",
        "policy",
        "reach",
        "reason",
        "resource",
        "resourceType",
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
          ? ChangeActorSerializer.serialize(value.createdBy)
          : undefined,
      credits:
        value.credits != null
          ? GrantedCreditsSerializer.serialize(value.credits)
          : undefined,
      effect: EntitlementEffectSerializer.serialize(value.effect),
      feature: value.feature,
      id: EntitlementIdSerializer.serialize(value.id),
      level: LevelKindSerializer.serialize(value.level),
      owner: EntitlementOwnerSerializer.serialize(value.owner),
      policy: value.policy != null ? PolicySerializer.serialize(value.policy) : undefined,
      reach:
        value.reach != null ? DefaultReachSerializer.serialize(value.reach) : undefined,
      reason: value.reason,
      resource:
        value.resource != null
          ? ResourceRefSerializer.serialize(value.resource)
          : undefined,
      resource_type: value.resourceType,
      revoked_at: value.revokedAt,
      revoked_by: value.revokedBy,
      updated_at: value.updatedAt,
      valid_from: value.validFrom,
      valid_until: value.validUntil,
      value: EntitlementValueSerializer.serialize(value.value),
    };
  },
};
