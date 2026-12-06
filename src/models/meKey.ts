// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import { type ApiTokenId, ApiTokenIdSerializer } from "./apiTokenId.js";
import { type MeKeyKind, MeKeyKindSerializer } from "./meKeyKind.js";
/** The API key of the request, never its secret. */
export interface MeKey {
  /** When the API key was created. */
  createdAt: Date;
  id: ApiTokenId;
  kind: MeKeyKind;
  name: string;
}

/** Converts `MeKey` values from (`parse`) and to (`serialize`) their JSON form. */
export const MeKeySerializer = {
  parse(json: any, path = "$"): MeKey {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["created_at", "id", "kind", "name"]),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      id: ApiTokenIdSerializer.parse(json["id"], decodePath(path, "id")),
      kind: MeKeyKindSerializer.parse(json["kind"], decodePath(path, "kind")),
      name: decodeString(json["name"], path, "name"),
    };
  },

  serialize(value: MeKey): any {
    return {
      ...extraProperties(value, ["createdAt", "id", "kind", "name"]),
      created_at: value.createdAt,
      id: ApiTokenIdSerializer.serialize(value.id),
      kind: MeKeyKindSerializer.serialize(value.kind),
      name: value.name,
    };
  },
};
