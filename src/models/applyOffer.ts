// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A catalog offer given to a running subscription. */
export interface ApplyOffer {
  /** The catalog offer, by code or id. */
  offer: string;
}

/** Converts `ApplyOffer` values from (`parse`) and to (`serialize`) their JSON form. */
export const ApplyOfferSerializer = {
  parse(json: any, path = "$"): ApplyOffer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["offer"]),
      offer: decodeString(json["offer"], path, "offer"),
    };
  },

  serialize(value: ApplyOffer): any {
    return {
      ...extraProperties(value, ["offer"]),
      offer: value.offer,
    };
  },
};
