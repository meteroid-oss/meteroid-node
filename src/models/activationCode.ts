// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A license's activation code, a credential: the installation activates the license with it. */
export interface ActivationCode {
  /**
   * Online: the one-time code the customer enters in their installation. Ephemeral: the
   * reusable code.
   */
  activationCode: string;
}

/** Converts `ActivationCode` values from (`parse`) and to (`serialize`) their JSON form. */
export const ActivationCodeSerializer = {
  parse(json: any, path = "$"): ActivationCode {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["activation_code"]),
      activationCode: decodeString(json["activation_code"], path, "activation_code"),
    };
  },

  serialize(value: ActivationCode): any {
    return {
      ...extraProperties(value, ["activationCode"]),
      activation_code: value.activationCode,
    };
  },
};
