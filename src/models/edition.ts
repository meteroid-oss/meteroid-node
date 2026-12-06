// this file is @generated
import { decodeString } from "../decode.js";
/** The software serving the API. */
export const Edition = {
  Oss: "oss",
  Enterprise: "enterprise",
  Cloud: "cloud",
} as const;
export type Edition = (typeof Edition)[keyof typeof Edition] | (string & {});

/** Converts `Edition` values from (`parse`) and to (`serialize`) their JSON form. */
export const EditionSerializer = {
  parse(json: any, path = "$"): Edition {
    return decodeString(json, path);
  },

  serialize(value: Edition): any {
    return value;
  },
};
