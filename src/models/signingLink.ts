// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type SigningRole, SigningRoleSerializer } from "./signingRole.js";
/** A signer's own link to the quote's page. */
export interface SigningLink {
  email: string;
  name: string;
  role: SigningRole;
  url: string;
}

/** Converts `SigningLink` values from (`parse`) and to (`serialize`) their JSON form. */
export const SigningLinkSerializer = {
  parse(json: any, path = "$"): SigningLink {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["email", "name", "role", "url"]),
      email: decodeString(json["email"], path, "email"),
      name: decodeString(json["name"], path, "name"),
      role: SigningRoleSerializer.parse(json["role"], decodePath(path, "role")),
      url: decodeString(json["url"], path, "url"),
    };
  },

  serialize(value: SigningLink): any {
    return {
      ...extraProperties(value, ["email", "name", "role", "url"]),
      email: value.email,
      name: value.name,
      role: SigningRoleSerializer.serialize(value.role),
      url: value.url,
    };
  },
};
