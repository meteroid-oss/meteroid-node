// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodeString } from "../decode.js";
/** Someone on the seller's side who signs after the customer. */
export interface QuoteCountersigner {
  /** Signed on the seller's behalf as soon as the customer has signed. */
  automatic?: boolean | undefined;
  email: string;
  name: string;
  title?: string | undefined;
}

/** Converts `QuoteCountersigner` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteCountersignerSerializer = {
  parse(json: any, path = "$"): QuoteCountersigner {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["automatic", "email", "name", "title"]),
      automatic:
        json["automatic"] != null
          ? decodeBoolean(json["automatic"], path, "automatic")
          : undefined,
      email: decodeString(json["email"], path, "email"),
      name: decodeString(json["name"], path, "name"),
      title:
        json["title"] != null ? decodeString(json["title"], path, "title") : undefined,
    };
  },

  serialize(value: QuoteCountersigner): any {
    return {
      ...extraProperties(value, ["automatic", "email", "name", "title"]),
      automatic: value.automatic,
      email: value.email,
      name: value.name,
      title: value.title,
    };
  },
};
