// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** Someone on the customer's side who signs the quote. */
export interface QuoteRecipient {
  email: string;
  name: string;
}

/** Converts `QuoteRecipient` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteRecipientSerializer = {
  parse(json: any, path = "$"): QuoteRecipient {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["email", "name"]),
      email: decodeString(json["email"], path, "email"),
      name: decodeString(json["name"], path, "name"),
    };
  },

  serialize(value: QuoteRecipient): any {
    return {
      ...extraProperties(value, ["email", "name"]),
      email: value.email,
      name: value.name,
    };
  },
};
