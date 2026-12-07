// this file is @generated
import { decodeString } from "../decode.js";
/** `secret_key`: an API key. */
export const MeKeyKind = {
  SecretKey: "secret_key",
} as const;
export type MeKeyKind = (typeof MeKeyKind)[keyof typeof MeKeyKind] | (string & {});

/** Converts `MeKeyKind` values from (`parse`) and to (`serialize`) their JSON form. */
export const MeKeyKindSerializer = {
  parse(json: any, path = "$"): MeKeyKind {
    return decodeString(json, path);
  },

  serialize(value: MeKeyKind): any {
    return value;
  },
};
