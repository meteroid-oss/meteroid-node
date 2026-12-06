// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import { type SigningKeyStatus, SigningKeyStatusSerializer } from "./signingKeyStatus.js";
/** A key licenses are signed with. */
export interface SigningKey {
  createdAt: Date;
  /** The key id, the `kid` header of the licenses it signs. */
  kid: string;
  /** Ed25519 public key, PEM-encoded. */
  publicKeyPem: string;
  /** When it was rotated out; none while active. */
  retiredAt: Date | null;
  status: SigningKeyStatus;
}

/** Converts `SigningKey` values from (`parse`) and to (`serialize`) their JSON form. */
export const SigningKeySerializer = {
  parse(json: any, path = "$"): SigningKey {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "created_at",
        "kid",
        "public_key_pem",
        "retired_at",
        "status",
      ]),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      kid: decodeString(json["kid"], path, "kid"),
      publicKeyPem: decodeString(json["public_key_pem"], path, "public_key_pem"),
      retiredAt:
        json["retired_at"] != null
          ? decodeDateTime(json["retired_at"], path, "retired_at")
          : json["retired_at"],
      status: SigningKeyStatusSerializer.parse(
        json["status"],
        decodePath(path, "status")
      ),
    };
  },

  serialize(value: SigningKey): any {
    return {
      ...extraProperties(value, [
        "createdAt",
        "kid",
        "publicKeyPem",
        "retiredAt",
        "status",
      ]),
      created_at: value.createdAt,
      kid: value.kid,
      public_key_pem: value.publicKeyPem,
      retired_at: value.retiredAt,
      status: SigningKeyStatusSerializer.serialize(value.status),
    };
  },
};
