// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** Where the customer goes back to from the checkout selling a plan change. */
export interface ChangeCheckoutInput {
  /** On leaving without paying (http or https). */
  cancelUrl?: string | null | undefined;
  /** After paying (http or https). */
  successUrl?: string | null | undefined;
}

/** Converts `ChangeCheckoutInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const ChangeCheckoutInputSerializer = {
  parse(json: any, path = "$"): ChangeCheckoutInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["cancel_url", "success_url"]),
      cancelUrl:
        json["cancel_url"] != null
          ? decodeString(json["cancel_url"], path, "cancel_url")
          : json["cancel_url"],
      successUrl:
        json["success_url"] != null
          ? decodeString(json["success_url"], path, "success_url")
          : json["success_url"],
    };
  },

  serialize(value: ChangeCheckoutInput): any {
    return {
      ...extraProperties(value, ["cancelUrl", "successUrl"]),
      cancel_url: value.cancelUrl,
      success_url: value.successUrl,
    };
  },
};
