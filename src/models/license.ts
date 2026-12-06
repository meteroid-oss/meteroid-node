// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type LicenseDelivery, LicenseDeliverySerializer } from "./licenseDelivery.js";
import { type LicenseId, LicenseIdSerializer } from "./licenseId.js";
import { type LicenseStatus, LicenseStatusSerializer } from "./licenseStatus.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/** A license issued to a customer, tied to one of its subscriptions or not. */
export interface License {
  /** Issued automatically for a subscription to a plan that issues licenses. */
  autoIssued: boolean;
  createdAt: Date;
  customer: CustomerRef;
  /** How it reaches its installation. */
  delivery: LicenseDelivery;
  /** Ephemeral: the lifetime of the license each activation gets. */
  ephemeralHours: number | null;
  /**
   * Whether the activation code can still be read: until activation or revocation (an
   * ephemeral license's, until revoked).
   */
  hasActivationCode: boolean;
  id: LicenseId;
  /** The installation the license is bound to, once activated or when signed for one. */
  instanceId: string | null;
  /** When the installation last refreshed it; none before. */
  lastRefreshedAt: Date | null;
  /** Signed into the license as is. */
  metadata: { [key: string]: string };
  /** Null while not revoked. */
  revokedAt: Date | null;
  /**
   * Revoked to stop at once: the installation drops its license on its next refresh instead
   * of keeping it until it expires.
   */
  revokedImmediately: boolean;
  status: LicenseStatus;
  /**
   * The subscription it is renewed with and carries the plan's entitlements of; none for a
   * license issued to the customer alone.
   */
  subscription: SubscriptionRef | null;
  /**
   * Online: the lifetime of each token the installation refreshes. Offline: the lifetime it
   * was signed with.
   */
  validityDays: number;
}

/** Converts `License` values from (`parse`) and to (`serialize`) their JSON form. */
export const LicenseSerializer = {
  parse(json: any, path = "$"): License {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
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
      autoIssued: decodeBoolean(json["auto_issued"], path, "auto_issued"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      delivery: LicenseDeliverySerializer.parse(
        json["delivery"],
        decodePath(path, "delivery")
      ),
      ephemeralHours:
        json["ephemeral_hours"] != null
          ? decodeInteger(json["ephemeral_hours"], path, "ephemeral_hours")
          : json["ephemeral_hours"],
      hasActivationCode: decodeBoolean(
        json["has_activation_code"],
        path,
        "has_activation_code"
      ),
      id: LicenseIdSerializer.parse(json["id"], decodePath(path, "id")),
      instanceId:
        json["instance_id"] != null
          ? decodeString(json["instance_id"], path, "instance_id")
          : json["instance_id"],
      lastRefreshedAt:
        json["last_refreshed_at"] != null
          ? decodeDateTime(json["last_refreshed_at"], path, "last_refreshed_at")
          : json["last_refreshed_at"],
      metadata: decodeMap(
        json["metadata"],
        path,
        "metadata",
        (entry: any, p: string, key: string) => decodeString(entry, p, key)
      ),
      revokedAt:
        json["revoked_at"] != null
          ? decodeDateTime(json["revoked_at"], path, "revoked_at")
          : json["revoked_at"],
      revokedImmediately: decodeBoolean(
        json["revoked_immediately"],
        path,
        "revoked_immediately"
      ),
      status: LicenseStatusSerializer.parse(json["status"], decodePath(path, "status")),
      subscription:
        json["subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["subscription"],
              decodePath(path, "subscription")
            )
          : json["subscription"],
      validityDays: decodeInteger(json["validity_days"], path, "validity_days"),
    };
  },

  serialize(value: License): any {
    return {
      ...extraProperties(value, [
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
      auto_issued: value.autoIssued,
      created_at: value.createdAt,
      customer: CustomerRefSerializer.serialize(value.customer),
      delivery: LicenseDeliverySerializer.serialize(value.delivery),
      ephemeral_hours: value.ephemeralHours,
      has_activation_code: value.hasActivationCode,
      id: LicenseIdSerializer.serialize(value.id),
      instance_id: value.instanceId,
      last_refreshed_at: value.lastRefreshedAt,
      metadata: value.metadata,
      revoked_at: value.revokedAt,
      revoked_immediately: value.revokedImmediately,
      status: LicenseStatusSerializer.serialize(value.status),
      subscription:
        value.subscription != null
          ? SubscriptionRefSerializer.serialize(value.subscription)
          : value.subscription,
      validity_days: value.validityDays,
    };
  },
};
