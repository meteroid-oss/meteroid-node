// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodeString } from "../decode.js";
/** Why converting the accepted quote into its subscription failed, until it converts. */
export interface ConversionError {
  failedAt: Date;
  message: string;
}

/** Converts `ConversionError` values from (`parse`) and to (`serialize`) their JSON form. */
export const ConversionErrorSerializer = {
  parse(json: any, path = "$"): ConversionError {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["failed_at", "message"]),
      failedAt: decodeDateTime(json["failed_at"], path, "failed_at"),
      message: decodeString(json["message"], path, "message"),
    };
  },

  serialize(value: ConversionError): any {
    return {
      ...extraProperties(value, ["failedAt", "message"]),
      failed_at: value.failedAt,
      message: value.message,
    };
  },
};
