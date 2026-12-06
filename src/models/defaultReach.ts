// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Who a feature's default row reaches: `held`, the customers holding the feature's product
 * (every customer for a feature without one); `everyone`, every customer, product held or not.
 * Where both reach a customer, the default where held wins.
 */
export const DefaultReach = {
  Held: "held",
  Everyone: "everyone",
} as const;
export type DefaultReach =
  | (typeof DefaultReach)[keyof typeof DefaultReach]
  | (string & {});

/** Converts `DefaultReach` values from (`parse`) and to (`serialize`) their JSON form. */
export const DefaultReachSerializer = {
  parse(json: any, path = "$"): DefaultReach {
    return decodeString(json, path);
  },

  serialize(value: DefaultReach): any {
    return value;
  },
};
