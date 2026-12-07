// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/**
 * Who accepted the quote for the customer outside the portal (on paper, in another signing
 * tool): their signature, recorded in their name.
 */
export interface AcceptQuote {
  email: string;
  /** 1 to 255 characters. */
  name: string;
  /**
   * How and where it was accepted (the signed document's reference), kept with the
   * signature; 4,096 characters at most.
   */
  note?: string | null | undefined;
  title?: string | null | undefined;
}

/** Converts `AcceptQuote` values from (`parse`) and to (`serialize`) their JSON form. */
export const AcceptQuoteSerializer = {
  parse(json: any, path = "$"): AcceptQuote {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["email", "name", "note", "title"]),
      email: decodeString(json["email"], path, "email"),
      name: decodeString(json["name"], path, "name"),
      note:
        json["note"] != null ? decodeString(json["note"], path, "note") : json["note"],
      title:
        json["title"] != null
          ? decodeString(json["title"], path, "title")
          : json["title"],
    };
  },

  serialize(value: AcceptQuote): any {
    return {
      ...extraProperties(value, ["email", "name", "note", "title"]),
      email: value.email,
      name: value.name,
      note: value.note,
      title: value.title,
    };
  },
};
