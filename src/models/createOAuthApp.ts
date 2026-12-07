// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodeString } from "../decode.js";
/** An OAuth app to create. */
export interface CreateOAuthApp {
  /** Shown on the consent screen; required, not blank. */
  name?: string | null | undefined;
  /** Where the authorization endpoint may send the code back, matched exactly; one at least. */
  redirectUris?: string[] | undefined;
  /** The scopes the app may be granted; `connect:full` when left out. */
  scopes?: string[] | null | undefined;
}

/** Converts `CreateOAuthApp` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateOAuthAppSerializer = {
  parse(json: any, path = "$"): CreateOAuthApp {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["name", "redirect_uris", "scopes"]),
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
      redirectUris:
        json["redirect_uris"] != null
          ? decodeList(
              json["redirect_uris"],
              path,
              "redirect_uris",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
      scopes:
        json["scopes"] != null
          ? decodeList(
              json["scopes"],
              path,
              "scopes",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : json["scopes"],
    };
  },

  serialize(value: CreateOAuthApp): any {
    return {
      ...extraProperties(value, ["name", "redirectUris", "scopes"]),
      name: value.name,
      redirect_uris: value.redirectUris,
      scopes: value.scopes,
    };
  },
};
