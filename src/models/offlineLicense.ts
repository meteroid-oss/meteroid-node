// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type License, LicenseSerializer } from "./license.js";
/** A signed license for an air-gapped installation, and the license it was signed from. */
export interface OfflineLicense {
  /** The license it was signed from. */
  license: License;
  /** The signed license (a JWT) to install. */
  offlineLicense: string;
}

/** Converts `OfflineLicense` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfflineLicenseSerializer = {
  parse(json: any, path = "$"): OfflineLicense {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["license", "offline_license"]),
      license: LicenseSerializer.parse(json["license"], decodePath(path, "license")),
      offlineLicense: decodeString(json["offline_license"], path, "offline_license"),
    };
  },

  serialize(value: OfflineLicense): any {
    return {
      ...extraProperties(value, ["license", "offlineLicense"]),
      license: LicenseSerializer.serialize(value.license),
      offline_license: value.offlineLicense,
    };
  },
};
