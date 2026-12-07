// this file is @generated
import { decodeString } from "../decode.js";
/**
 * How a license reaches its installation: `online`, activated once with a one-time code then
 * refreshed by the installation; `offline`, signed at once for an air-gapped installation, never
 * refreshed; `ephemeral`, a reusable code for CI and other short-lived installations, each
 * activation getting a license of `ephemeral_hours`.
 */
export const LicenseDelivery = {
  Online: "online",
  Offline: "offline",
  Ephemeral: "ephemeral",
} as const;
export type LicenseDelivery =
  | (typeof LicenseDelivery)[keyof typeof LicenseDelivery]
  | (string & {});

/** Converts `LicenseDelivery` values from (`parse`) and to (`serialize`) their JSON form. */
export const LicenseDeliverySerializer = {
  parse(json: any, path = "$"): LicenseDelivery {
    return decodeString(json, path);
  },

  serialize(value: LicenseDelivery): any {
    return value;
  },
};
