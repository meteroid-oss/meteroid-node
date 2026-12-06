// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Why the dashboard does not edit a grant's credits from the grant: they are edited on the
 * credit charges.
 */
export const CreditsLocked = {
  Published: "published",
  SeveralCharges: "several_charges",
  Varies: "varies",
  AddOn: "add_on",
} as const;
export type CreditsLocked =
  | (typeof CreditsLocked)[keyof typeof CreditsLocked]
  | (string & {});

/** Converts `CreditsLocked` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditsLockedSerializer = {
  parse(json: any, path = "$"): CreditsLocked {
    return decodeString(json, path);
  },

  serialize(value: CreditsLocked): any {
    return value;
  },
};
