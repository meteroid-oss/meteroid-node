// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type LicenseDelivery, LicenseDeliverySerializer } from "./licenseDelivery.js";
/** A license to issue to a customer. */
export interface CreateLicense {
  /** The customer, by id or external id. */
  customer?: string | null | undefined;
  /** `online` when left out. */
  delivery?: LicenseDelivery | null | undefined;
  /** Ephemeral only, and required: each activation's lifetime, 1 to 24 hours. */
  ephemeralHours?: number | null | undefined;
  /**
   * Offline only: the installation's id as it reports it, up to 255 characters without
   * spaces. The license names it and stays bound to it; without one it is bound to none.
   */
  instanceId?: string | null | undefined;
  /**
   * Signed into the license as is, for the licensed software to read: at most 20 entries,
   * keys of 1 to 64 characters among `a-z`, `0-9`, `_`, `.` and `-`, values up to 256
   * characters. Reserved: `environment` only takes `non_production`.
   */
  metadata?: { [key: string]: string } | undefined;
  /**
   * One of the customer's subscriptions, by id or external id: the license is renewed while
   * it is paid and carries its plan's entitlements. It must entitle the customer (active or
   * in trial).
   */
  subscription?: string | null | undefined;
  /**
   * Online: each token's lifetime, 1 to 31 days, 7 by default. Offline: the license's, 1 to
   * 400 days, 365 by default. Not for an ephemeral license.
   */
  validityDays?: number | null | undefined;
}

/** Converts `CreateLicense` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateLicenseSerializer = {
  parse(json: any, path = "$"): CreateLicense {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "customer",
        "delivery",
        "ephemeral_hours",
        "instance_id",
        "metadata",
        "subscription",
        "validity_days",
      ]),
      customer:
        json["customer"] != null
          ? decodeString(json["customer"], path, "customer")
          : json["customer"],
      delivery:
        json["delivery"] != null
          ? LicenseDeliverySerializer.parse(
              json["delivery"],
              decodePath(path, "delivery")
            )
          : json["delivery"],
      ephemeralHours:
        json["ephemeral_hours"] != null
          ? decodeInteger(json["ephemeral_hours"], path, "ephemeral_hours")
          : json["ephemeral_hours"],
      instanceId:
        json["instance_id"] != null
          ? decodeString(json["instance_id"], path, "instance_id")
          : json["instance_id"],
      metadata:
        json["metadata"] != null
          ? decodeMap(
              json["metadata"],
              path,
              "metadata",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : undefined,
      subscription:
        json["subscription"] != null
          ? decodeString(json["subscription"], path, "subscription")
          : json["subscription"],
      validityDays:
        json["validity_days"] != null
          ? decodeInteger(json["validity_days"], path, "validity_days")
          : json["validity_days"],
    };
  },

  serialize(value: CreateLicense): any {
    return {
      ...extraProperties(value, [
        "customer",
        "delivery",
        "ephemeralHours",
        "instanceId",
        "metadata",
        "subscription",
        "validityDays",
      ]),
      customer: value.customer,
      delivery:
        value.delivery != null
          ? LicenseDeliverySerializer.serialize(value.delivery)
          : value.delivery,
      ephemeral_hours: value.ephemeralHours,
      instance_id: value.instanceId,
      metadata: value.metadata,
      subscription: value.subscription,
      validity_days: value.validityDays,
    };
  },
};
