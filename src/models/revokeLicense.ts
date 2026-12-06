// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject } from "../decode.js";
/** How a license is revoked; the body may be left out. */
export interface RevokeLicense {
  /**
   * Stop at once: the installation drops its license on its next refresh. Otherwise it keeps
   * working until it expires, and is not renewed. False by default.
   */
  immediately?: boolean | undefined;
}

/** Converts `RevokeLicense` values from (`parse`) and to (`serialize`) their JSON form. */
export const RevokeLicenseSerializer = {
  parse(json: any, path = "$"): RevokeLicense {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["immediately"]),
      immediately:
        json["immediately"] != null
          ? decodeBoolean(json["immediately"], path, "immediately")
          : undefined,
    };
  },

  serialize(value: RevokeLicense): any {
    return {
      ...extraProperties(value, ["immediately"]),
      immediately: value.immediately,
    };
  },
};
