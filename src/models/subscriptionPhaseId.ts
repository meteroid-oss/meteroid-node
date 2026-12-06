// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `sph_` and base62. */
export type SubscriptionPhaseId = string;

/** Converts `SubscriptionPhaseId` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionPhaseIdSerializer = {
  parse(json: any, path = "$"): SubscriptionPhaseId {
    return decodeString(json, path);
  },

  serialize(value: SubscriptionPhaseId): any {
    return value;
  },
};
