// this file is @generated
import { decodeString } from "../decode.js";
/** Whose signing link it is. */
export const SigningRole = {
  Recipient: "recipient",
  Countersigner: "countersigner",
} as const;
export type SigningRole = (typeof SigningRole)[keyof typeof SigningRole] | (string & {});

/** Converts `SigningRole` values from (`parse`) and to (`serialize`) their JSON form. */
export const SigningRoleSerializer = {
  parse(json: any, path = "$"): SigningRole {
    return decodeString(json, path);
  },

  serialize(value: SigningRole): any {
    return value;
  },
};
