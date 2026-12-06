// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
import { type OAuthApp, OAuthAppSerializer } from "./oAuthApp.js";
/**
 * The app created, with its client secret: shown once, never read again (rotate it for
 * another).
 */
export interface CreatedOAuthApp extends OAuthApp {
  /** The OAuth `client_secret`, a bearer credential: keep it secret. */
  clientSecret: string;
}

/** Converts `CreatedOAuthApp` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreatedOAuthAppSerializer = {
  parse(json: any, path = "$"): CreatedOAuthApp {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "client_secret",
        "active",
        "client_id",
        "client_secret_hint",
        "created_at",
        "id",
        "name",
        "redirect_uris",
        "scopes",
        "updated_at",
      ]),
      ...pickProperties(OAuthAppSerializer.parse(json, path), [
        "active",
        "clientId",
        "clientSecretHint",
        "createdAt",
        "id",
        "name",
        "redirectUris",
        "scopes",
        "updatedAt",
      ]),
      clientSecret: decodeString(json["client_secret"], path, "client_secret"),
    };
  },

  serialize(value: CreatedOAuthApp): any {
    return {
      ...extraProperties(value, [
        "clientSecret",
        "active",
        "clientId",
        "clientSecretHint",
        "createdAt",
        "id",
        "name",
        "redirectUris",
        "scopes",
        "updatedAt",
      ]),
      ...pickProperties(OAuthAppSerializer.serialize(value), [
        "active",
        "client_id",
        "client_secret_hint",
        "created_at",
        "id",
        "name",
        "redirect_uris",
        "scopes",
        "updated_at",
      ]),
      client_secret: value.clientSecret,
    };
  },
};
