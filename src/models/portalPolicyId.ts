// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `ppol_` and base62. */
export type PortalPolicyId = string;

/** Converts `PortalPolicyId` values from (`parse`) and to (`serialize`) their JSON form. */
export const PortalPolicyIdSerializer = {
  parse(json: any, path = "$"): PortalPolicyId {
    return decodeString(json, path);
  },

  serialize(value: PortalPolicyId): any {
    return value;
  },
};
