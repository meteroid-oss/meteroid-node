// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import { type SignerRole, SignerRoleSerializer } from "./signerRole.js";

export interface QuoteSignature {
  email: string;
  name: string;
  role: SignerRole;
  signedAt: Date;
  title?: string | undefined;
}

/** Converts `QuoteSignature` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteSignatureSerializer = {
  parse(json: any, path = "$"): QuoteSignature {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["email", "name", "role", "signed_at", "title"]),
      email: decodeString(json["email"], path, "email"),
      name: decodeString(json["name"], path, "name"),
      role: SignerRoleSerializer.parse(json["role"], decodePath(path, "role")),
      signedAt: decodeDateTime(json["signed_at"], path, "signed_at"),
      title:
        json["title"] != null ? decodeString(json["title"], path, "title") : undefined,
    };
  },

  serialize(value: QuoteSignature): any {
    return {
      ...extraProperties(value, ["email", "name", "role", "signedAt", "title"]),
      email: value.email,
      name: value.name,
      role: SignerRoleSerializer.serialize(value.role),
      signed_at: value.signedAt,
      title: value.title,
    };
  },
};
