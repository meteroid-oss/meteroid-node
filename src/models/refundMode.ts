// this file is @generated
import { decodeString } from "../decode.js";
/**
 * How a voluntary refund was issued: through the provider, or recorded after a wire or cash
 * movement made outside Meteroid.
 */
export const RefundMode = {
  Online: "ONLINE",
  Offline: "OFFLINE",
} as const;
export type RefundMode = (typeof RefundMode)[keyof typeof RefundMode];

/** Converts `RefundMode` values from (`parse`) and to (`serialize`) their JSON form. */
export const RefundModeSerializer = {
  parse(json: any, path = "$"): RefundMode {
    return decodeString(json, path) as RefundMode;
  },

  serialize(value: RefundMode | (string & {})): any {
    return value;
  },
};
