// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type LicenseCondition, LicenseConditionSerializer } from "./licenseCondition.js";
/**
 * The instance's license as the process that answered holds it: a license stored by another
 * process reaches every process within seconds, so a test harness polls it here.
 */
export interface MeLicense {
  condition: LicenseCondition;
  /** The codes of the features it enables. */
  entitlements: string[];
  /** Signed for one activation of a reusable code, for a few hours, never renewed. */
  ephemeral: boolean;
  expiresAt?: Date | undefined;
  /** Signed before entitlements: it grants every feature, listed or not. */
  grantsAll: boolean;
  /** The license's id, while licensed. */
  id?: string | undefined;
  /** For dev and staging use only: no Production tenant. */
  nonProduction: boolean;
  /** A non-production license grants nothing while a Production tenant exists. */
  suspendedByProductionTenant: boolean;
}

/** Converts `MeLicense` values from (`parse`) and to (`serialize`) their JSON form. */
export const MeLicenseSerializer = {
  parse(json: any, path = "$"): MeLicense {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "condition",
        "entitlements",
        "ephemeral",
        "expires_at",
        "grants_all",
        "id",
        "non_production",
        "suspended_by_production_tenant",
      ]),
      condition: LicenseConditionSerializer.parse(
        json["condition"],
        decodePath(path, "condition")
      ),
      entitlements: decodeList(
        json["entitlements"],
        path,
        "entitlements",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      ephemeral: decodeBoolean(json["ephemeral"], path, "ephemeral"),
      expiresAt:
        json["expires_at"] != null
          ? decodeDateTime(json["expires_at"], path, "expires_at")
          : undefined,
      grantsAll: decodeBoolean(json["grants_all"], path, "grants_all"),
      id: json["id"] != null ? decodeString(json["id"], path, "id") : undefined,
      nonProduction: decodeBoolean(json["non_production"], path, "non_production"),
      suspendedByProductionTenant: decodeBoolean(
        json["suspended_by_production_tenant"],
        path,
        "suspended_by_production_tenant"
      ),
    };
  },

  serialize(value: MeLicense): any {
    return {
      ...extraProperties(value, [
        "condition",
        "entitlements",
        "ephemeral",
        "expiresAt",
        "grantsAll",
        "id",
        "nonProduction",
        "suspendedByProductionTenant",
      ]),
      condition: LicenseConditionSerializer.serialize(value.condition),
      entitlements: value.entitlements,
      ephemeral: value.ephemeral,
      expires_at: value.expiresAt,
      grants_all: value.grantsAll,
      id: value.id,
      non_production: value.nonProduction,
      suspended_by_production_tenant: value.suspendedByProductionTenant,
    };
  },
};
