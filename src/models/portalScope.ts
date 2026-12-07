// this file is @generated
import { decodeString } from "../decode.js";
/** What a portal token may do: `read` the customer's billing state, or `manage` it too. */
export const PortalScope = {
  Read: "read",
  Manage: "manage",
} as const;
export type PortalScope = (typeof PortalScope)[keyof typeof PortalScope];

/** Converts `PortalScope` values from (`parse`) and to (`serialize`) their JSON form. */
export const PortalScopeSerializer = {
  parse(json: any, path = "$"): PortalScope {
    return decodeString(json, path) as PortalScope;
  },

  serialize(value: PortalScope | (string & {})): any {
    return value;
  },
};
