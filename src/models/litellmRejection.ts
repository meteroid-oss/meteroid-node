// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** A payload not billed. */
export interface LitellmRejection {
  /** Its position in the batch. */
  index: number;
  message: string;
}

/** Converts `LitellmRejection` values from (`parse`) and to (`serialize`) their JSON form. */
export const LitellmRejectionSerializer = {
  parse(json: any, path = "$"): LitellmRejection {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["index", "message"]),
      index: decodeInteger(json["index"], path, "index"),
      message: decodeString(json["message"], path, "message"),
    };
  },

  serialize(value: LitellmRejection): any {
    return {
      ...extraProperties(value, ["index", "message"]),
      index: value.index,
      message: value.message,
    };
  },
};
