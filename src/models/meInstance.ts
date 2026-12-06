// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type Edition, EditionSerializer } from "./edition.js";
import { type MeLicense, MeLicenseSerializer } from "./meLicense.js";
/** The instance serving the API. */
export interface MeInstance {
  edition: Edition;
  /** A self-hosted Enterprise instance's license; absent in the other editions. */
  license?: MeLicense | undefined;
}

/** Converts `MeInstance` values from (`parse`) and to (`serialize`) their JSON form. */
export const MeInstanceSerializer = {
  parse(json: any, path = "$"): MeInstance {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["edition", "license"]),
      edition: EditionSerializer.parse(json["edition"], decodePath(path, "edition")),
      license:
        json["license"] != null
          ? MeLicenseSerializer.parse(json["license"], decodePath(path, "license"))
          : undefined,
    };
  },

  serialize(value: MeInstance): any {
    return {
      ...extraProperties(value, ["edition", "license"]),
      edition: EditionSerializer.serialize(value.edition),
      license:
        value.license != null ? MeLicenseSerializer.serialize(value.license) : undefined,
    };
  },
};
