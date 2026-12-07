// this file is @generated
import { decodeString } from "../decode.js";
/** A signature given: `customer` by a recipient, `countersigner` by the seller. */
export const SignerRole = {
  Customer: "customer",
  Countersigner: "countersigner",
} as const;
export type SignerRole = (typeof SignerRole)[keyof typeof SignerRole] | (string & {});

/** Converts `SignerRole` values from (`parse`) and to (`serialize`) their JSON form. */
export const SignerRoleSerializer = {
  parse(json: any, path = "$"): SignerRole {
    return decodeString(json, path);
  },

  serialize(value: SignerRole): any {
    return value;
  },
};
