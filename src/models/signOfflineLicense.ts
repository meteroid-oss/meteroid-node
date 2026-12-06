// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** An offline license to sign from an existing license. */
export interface SignOfflineLicense {
  /**
   * The installation's id as it reports it: the license names it and stays bound to it. A
   * license bound already is signed for its installation only.
   */
  instanceId?: string | null | undefined;
  /** The signed license's lifetime, 1 to 400 days. */
  validityDays?: number | null | undefined;
}

/** Converts `SignOfflineLicense` values from (`parse`) and to (`serialize`) their JSON form. */
export const SignOfflineLicenseSerializer = {
  parse(json: any, path = "$"): SignOfflineLicense {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["instance_id", "validity_days"]),
      instanceId:
        json["instance_id"] != null
          ? decodeString(json["instance_id"], path, "instance_id")
          : json["instance_id"],
      validityDays:
        json["validity_days"] != null
          ? decodeInteger(json["validity_days"], path, "validity_days")
          : json["validity_days"],
    };
  },

  serialize(value: SignOfflineLicense): any {
    return {
      ...extraProperties(value, ["instanceId", "validityDays"]),
      instance_id: value.instanceId,
      validity_days: value.validityDays,
    };
  },
};
