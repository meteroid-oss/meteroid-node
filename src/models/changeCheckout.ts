// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The checkout selling a `checkout_required` change. */
export interface ChangeCheckout {
  id: string;
  /** The hosted checkout page to send the customer to. */
  url: string;
}

/** Converts `ChangeCheckout` values from (`parse`) and to (`serialize`) their JSON form. */
export const ChangeCheckoutSerializer = {
  parse(json: any, path = "$"): ChangeCheckout {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id", "url"]),
      id: decodeString(json["id"], path, "id"),
      url: decodeString(json["url"], path, "url"),
    };
  },

  serialize(value: ChangeCheckout): any {
    return {
      ...extraProperties(value, ["id", "url"]),
      id: value.id,
      url: value.url,
    };
  },
};
