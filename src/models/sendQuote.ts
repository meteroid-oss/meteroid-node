// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/**
 * Who to send the quote to: every recipient and manual countersigner when `recipient` is left
 * out.
 */
export interface SendQuote {
  /** Added to the email. */
  message?: string | null | undefined;
  /** One recipient's or countersigner's email. */
  recipient?: string | null | undefined;
}

/** Converts `SendQuote` values from (`parse`) and to (`serialize`) their JSON form. */
export const SendQuoteSerializer = {
  parse(json: any, path = "$"): SendQuote {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["message", "recipient"]),
      message:
        json["message"] != null
          ? decodeString(json["message"], path, "message")
          : json["message"],
      recipient:
        json["recipient"] != null
          ? decodeString(json["recipient"], path, "recipient")
          : json["recipient"],
    };
  },

  serialize(value: SendQuote): any {
    return {
      ...extraProperties(value, ["message", "recipient"]),
      message: value.message,
      recipient: value.recipient,
    };
  },
};
