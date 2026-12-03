// this file is @generated
import { decodeString } from "../decode.js";
/** How a row combines with the value below it. */
export const EntitlementEffect = {
  Set: "SET",
  Add: "ADD",
  RaiseTo: "RAISE_TO",
  CapAt: "CAP_AT",
} as const;
export type EntitlementEffect =
  (typeof EntitlementEffect)[keyof typeof EntitlementEffect];

/** Converts `EntitlementEffect` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementEffectSerializer = {
  parse(json: any, path = "$"): EntitlementEffect {
    return decodeString(json, path) as EntitlementEffect;
  },

  serialize(value: EntitlementEffect | (string & {})): any {
    return value;
  },
};
