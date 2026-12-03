// this file is @generated
import { decodeString } from "../decode.js";
/** What a grant gives. */
export const OfferGrantType = {
  Discount: "DISCOUNT",
  Credit: "CREDIT",
  Entitlement: "ENTITLEMENT",
  AddOn: "ADD_ON",
} as const;
export type OfferGrantType = (typeof OfferGrantType)[keyof typeof OfferGrantType];

/** Converts `OfferGrantType` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferGrantTypeSerializer = {
  parse(json: any, path = "$"): OfferGrantType {
    return decodeString(json, path) as OfferGrantType;
  },

  serialize(value: OfferGrantType | (string & {})): any {
    return value;
  },
};
