// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `ofg_` and base62. */
export type OfferGrantId = string;

/** Converts `OfferGrantId` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferGrantIdSerializer = {
  parse(json: any, path = "$"): OfferGrantId {
    return decodeString(json, path);
  },

  serialize(value: OfferGrantId): any {
    return value;
  },
};
