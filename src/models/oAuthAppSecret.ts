// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A new client secret; the previous one stops working at once. */
export interface OAuthAppSecret {
  /** The OAuth `client_secret`, a bearer credential: keep it secret. */
  clientSecret: string;
  /** Its last characters, as the app reads from then on. */
  clientSecretHint: string;
}

/** Converts `OAuthAppSecret` values from (`parse`) and to (`serialize`) their JSON form. */
export const OAuthAppSecretSerializer = {
  parse(json: any, path = "$"): OAuthAppSecret {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["client_secret", "client_secret_hint"]),
      clientSecret: decodeString(json["client_secret"], path, "client_secret"),
      clientSecretHint: decodeString(
        json["client_secret_hint"],
        path,
        "client_secret_hint"
      ),
    };
  },

  serialize(value: OAuthAppSecret): any {
    return {
      ...extraProperties(value, ["clientSecret", "clientSecretHint"]),
      client_secret: value.clientSecret,
      client_secret_hint: value.clientSecretHint,
    };
  },
};
