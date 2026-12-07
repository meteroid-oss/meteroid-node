// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type OAuthAppId, OAuthAppIdSerializer } from "./oAuthAppId.js";
/**
 * An OAuth application of the platform: what an organization authorizes on the consent screen,
 * and the client that exchanges its codes for tokens at `/api/v2/oauth/token`.
 */
export interface OAuthApp {
  /** An inactive app cannot be authorized. */
  active: boolean;
  /** The OAuth `client_id` the app's client authenticates with. */
  clientId: string;
  /** The secret's last characters, to tell which one a client holds. */
  clientSecretHint: string;
  createdAt: Date;
  id: OAuthAppId;
  name: string;
  /** Where the authorization endpoint may send the code back, matched exactly. */
  redirectUris: string[];
  /** The scopes the app may be granted (`connect:full`, `billing:read`…), OAuth's own names. */
  scopes: string[];
  /** Null: never changed since its creation. */
  updatedAt: Date | null;
}

/** Converts `OAuthApp` values from (`parse`) and to (`serialize`) their JSON form. */
export const OAuthAppSerializer = {
  parse(json: any, path = "$"): OAuthApp {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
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
      active: decodeBoolean(json["active"], path, "active"),
      clientId: decodeString(json["client_id"], path, "client_id"),
      clientSecretHint: decodeString(
        json["client_secret_hint"],
        path,
        "client_secret_hint"
      ),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      id: OAuthAppIdSerializer.parse(json["id"], decodePath(path, "id")),
      name: decodeString(json["name"], path, "name"),
      redirectUris: decodeList(
        json["redirect_uris"],
        path,
        "redirect_uris",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      scopes: decodeList(
        json["scopes"],
        path,
        "scopes",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      updatedAt:
        json["updated_at"] != null
          ? decodeDateTime(json["updated_at"], path, "updated_at")
          : json["updated_at"],
    };
  },

  serialize(value: OAuthApp): any {
    return {
      ...extraProperties(value, [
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
      active: value.active,
      client_id: value.clientId,
      client_secret_hint: value.clientSecretHint,
      created_at: value.createdAt,
      id: OAuthAppIdSerializer.serialize(value.id),
      name: value.name,
      redirect_uris: value.redirectUris,
      scopes: value.scopes,
      updated_at: value.updatedAt,
    };
  },
};
