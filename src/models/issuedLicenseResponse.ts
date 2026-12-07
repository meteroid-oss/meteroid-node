// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
import { type License, LicenseSerializer } from "./license.js";
/**
 * The license issued, with what delivers it: its activation code (online, ephemeral) or the
 * signed license (offline).
 */
export interface IssuedLicenseResponse extends License {
  /**
   * Online: the one-time code the customer enters in their installation. Ephemeral: the
   * reusable code, e.g. a CI secret.
   */
  activationCode?: string | undefined;
  /** Offline: the signed license (a JWT) to install. */
  offlineLicense?: string | undefined;
}

/** Converts `IssuedLicenseResponse` values from (`parse`) and to (`serialize`) their JSON form. */
export const IssuedLicenseResponseSerializer = {
  parse(json: any, path = "$"): IssuedLicenseResponse {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "activation_code",
        "offline_license",
        "auto_issued",
        "created_at",
        "customer",
        "delivery",
        "ephemeral_hours",
        "has_activation_code",
        "id",
        "instance_id",
        "last_refreshed_at",
        "metadata",
        "revoked_at",
        "revoked_immediately",
        "status",
        "subscription",
        "validity_days",
      ]),
      ...pickProperties(LicenseSerializer.parse(json, path), [
        "autoIssued",
        "createdAt",
        "customer",
        "delivery",
        "ephemeralHours",
        "hasActivationCode",
        "id",
        "instanceId",
        "lastRefreshedAt",
        "metadata",
        "revokedAt",
        "revokedImmediately",
        "status",
        "subscription",
        "validityDays",
      ]),
      activationCode:
        json["activation_code"] != null
          ? decodeString(json["activation_code"], path, "activation_code")
          : undefined,
      offlineLicense:
        json["offline_license"] != null
          ? decodeString(json["offline_license"], path, "offline_license")
          : undefined,
    };
  },

  serialize(value: IssuedLicenseResponse): any {
    return {
      ...extraProperties(value, [
        "activationCode",
        "offlineLicense",
        "autoIssued",
        "createdAt",
        "customer",
        "delivery",
        "ephemeralHours",
        "hasActivationCode",
        "id",
        "instanceId",
        "lastRefreshedAt",
        "metadata",
        "revokedAt",
        "revokedImmediately",
        "status",
        "subscription",
        "validityDays",
      ]),
      ...pickProperties(LicenseSerializer.serialize(value), [
        "auto_issued",
        "created_at",
        "customer",
        "delivery",
        "ephemeral_hours",
        "has_activation_code",
        "id",
        "instance_id",
        "last_refreshed_at",
        "metadata",
        "revoked_at",
        "revoked_immediately",
        "status",
        "subscription",
        "validity_days",
      ]),
      activation_code: value.activationCode,
      offline_license: value.offlineLicense,
    };
  },
};
