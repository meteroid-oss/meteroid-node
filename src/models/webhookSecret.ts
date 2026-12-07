// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The secret deliveries are signed with. */
export interface WebhookSecret {
  /**
   * `whsec_` and the base64 of 24 random bytes. A Standard Webhooks library takes the whole
   * string; by hand, the HMAC-SHA256 key is the decoded part after `whsec_` (see the Webhooks
   * tag). Keep it secret: anyone holding it can sign a delivery.
   */
  secret: string;
}

/** Converts `WebhookSecret` values from (`parse`) and to (`serialize`) their JSON form. */
export const WebhookSecretSerializer = {
  parse(json: any, path = "$"): WebhookSecret {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["secret"]),
      secret: decodeString(json["secret"], path, "secret"),
    };
  },

  serialize(value: WebhookSecret): any {
    return {
      ...extraProperties(value, ["secret"]),
      secret: value.secret,
    };
  },
};
