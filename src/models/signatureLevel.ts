// this file is @generated
import { decodeString } from "../decode.js";
/**
 * How a signer proves who they are: `simple` by the link sent to them; `verified` also by a
 * code sent to their email or phone.
 */
export const SignatureLevel = {
  Simple: "simple",
  Verified: "verified",
} as const;
export type SignatureLevel =
  | (typeof SignatureLevel)[keyof typeof SignatureLevel]
  | (string & {});

/** Converts `SignatureLevel` values from (`parse`) and to (`serialize`) their JSON form. */
export const SignatureLevelSerializer = {
  parse(json: any, path = "$"): SignatureLevel {
    return decodeString(json, path);
  },

  serialize(value: SignatureLevel): any {
    return value;
  },
};
