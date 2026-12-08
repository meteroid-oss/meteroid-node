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
/**
 * A row written on its owner. A row read back can be sent as is: its read-only fields are
 * ignored.
 */
export interface EntitlementInput {
  /**
   * `{"<type>.<attribute>": [values]}`: the row applies only where each attribute holds one
   * of its values.
   */
  condition?: { [key: string]: string[] } | null | undefined;
  /** Read-only: ignored. */
  createdAt?: Date | null | undefined;
  /** Read-only: ignored. */
  createdBy?: ChangeActor | null | undefined;
  /** Read-only: ignored. Credits are set on the credit charges. */
  credits?: GrantedCredits | null | undefined;
  /**
   * Left out, the owner's usual one: `set` on a feature's defaults, a plan version and a
   * subscription; `add` on an add-on bought in several instances, `raise_to` on another
   * add-on and on a customer override.
   */
  effect?: EntitlementEffect | null | undefined;
  /** The feature, by code or id. */
  feature: string;
  /** Read-only: ignored. */
  id?: EntitlementId | null | undefined;
  /**
   * Left out, the feature's level: per resource of its `applies_per` type, else the customer.
   * Set it for a value at another level, e.g. a cap across all sites on a feature per site;
   * an on/off feature takes none.
   */
  level?: LevelKind | null | undefined;
  /** Read-only: ignored. */
  owner?: EntitlementOwner | null | undefined;
  /** A limit's `set` row only. */
  policy?: Policy | null | undefined;
  /** A feature's default row only: who it reaches. Left out, `held`. */
  reach?: DefaultReach | null | undefined;
  /** Why the row is written, kept with it; 4,096 characters at most. */
  reason?: string | null | undefined;
  /** With `level: resource_type`: the type, by code or id. */
  resourceType?: string | null | undefined;
  /** Read-only: ignored. */
  revokedAt?: Date | null | undefined;
  /** Read-only: ignored. */
  revokedBy?: string | null | undefined;
  /** Read-only: ignored. */
  updatedAt?: Date | null | undefined;
  /** When the row starts applying; from its creation when left out. */
  validFrom?: Date | null | undefined;
  /** When the row stops applying; it does not end when left out. */
  validUntil?: Date | null | undefined;
  /** What the row gives the feature. */
  value: EntitlementValue;
}

/** Converts `EntitlementInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementInputSerializer = {
  parse(json: any, path = "$"): EntitlementInput {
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
          : json["condition"],
      createdAt:
        json["created_at"] != null
          ? decodeDateTime(json["created_at"], path, "created_at")
          : json["created_at"],
      createdBy:
        json["created_by"] != null
          ? ChangeActorSerializer.parse(
              json["created_by"],
              decodePath(path, "created_by")
            )
          : json["created_by"],
      credits:
        json["credits"] != null
          ? GrantedCreditsSerializer.parse(json["credits"], decodePath(path, "credits"))
          : json["credits"],
      effect:
        json["effect"] != null
          ? EntitlementEffectSerializer.parse(json["effect"], decodePath(path, "effect"))
          : json["effect"],
      feature: decodeString(json["feature"], path, "feature"),
      id:
        json["id"] != null
          ? EntitlementIdSerializer.parse(json["id"], decodePath(path, "id"))
          : json["id"],
      level:
        json["level"] != null
          ? LevelKindSerializer.parse(json["level"], decodePath(path, "level"))
          : json["level"],
      owner:
        json["owner"] != null
          ? EntitlementOwnerSerializer.parse(json["owner"], decodePath(path, "owner"))
          : json["owner"],
      policy:
        json["policy"] != null
          ? PolicySerializer.parse(json["policy"], decodePath(path, "policy"))
          : json["policy"],
      reach:
        json["reach"] != null
          ? DefaultReachSerializer.parse(json["reach"], decodePath(path, "reach"))
          : json["reach"],
      reason:
        json["reason"] != null
          ? decodeString(json["reason"], path, "reason")
          : json["reason"],
      resourceType:
        json["resource_type"] != null
          ? decodeString(json["resource_type"], path, "resource_type")
          : json["resource_type"],
      revokedAt:
        json["revoked_at"] != null
          ? decodeDateTime(json["revoked_at"], path, "revoked_at")
          : json["revoked_at"],
      revokedBy:
        json["revoked_by"] != null
          ? decodeString(json["revoked_by"], path, "revoked_by")
          : json["revoked_by"],
      updatedAt:
        json["updated_at"] != null
          ? decodeDateTime(json["updated_at"], path, "updated_at")
          : json["updated_at"],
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

  serialize(value: EntitlementInput): any {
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
          : value.createdBy,
      credits:
        value.credits != null
          ? GrantedCreditsSerializer.serialize(value.credits)
          : value.credits,
      effect:
        value.effect != null
          ? EntitlementEffectSerializer.serialize(value.effect)
          : value.effect,
      feature: value.feature,
      id: value.id != null ? EntitlementIdSerializer.serialize(value.id) : value.id,
      level:
        value.level != null ? LevelKindSerializer.serialize(value.level) : value.level,
      owner:
        value.owner != null
          ? EntitlementOwnerSerializer.serialize(value.owner)
          : value.owner,
      policy:
        value.policy != null ? PolicySerializer.serialize(value.policy) : value.policy,
      reach:
        value.reach != null ? DefaultReachSerializer.serialize(value.reach) : value.reach,
      reason: value.reason,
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
