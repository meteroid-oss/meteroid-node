// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type ResourceTypeId, ResourceTypeIdSerializer } from "./resourceTypeId.js";
/**
 * What a customer has several of (a site, a workspace): the keys identifying one, and the
 * attributes entitlement conditions read.
 */
export interface ResourceType {
  /** Archived: it still resolves in checks, and takes no new resource nor row. */
  archived: boolean;
  /** When it was archived; absent when it is not. */
  archivedAt?: Date | undefined;
  /** Each attribute with its closed list of values. */
  attributes: { [key: string]: string[] };
  /** Immutable: conditions name attributes as ``.<attribute>`, paths as ``=<key>`. */
  code: string;
  createdAt: Date;
  id: ResourceTypeId;
  /** The identifying keys, the canonical one first, then its aliases. */
  keys: string[];
  /** What one is called (`Site`). */
  name: string;
  /** What several are called (`Sites`). */
  pluralName: string;
}

/** Converts `ResourceType` values from (`parse`) and to (`serialize`) their JSON form. */
export const ResourceTypeSerializer = {
  parse(json: any, path = "$"): ResourceType {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "archived",
        "archived_at",
        "attributes",
        "code",
        "created_at",
        "id",
        "keys",
        "name",
        "plural_name",
      ]),
      archived: decodeBoolean(json["archived"], path, "archived"),
      archivedAt:
        json["archived_at"] != null
          ? decodeDateTime(json["archived_at"], path, "archived_at")
          : undefined,
      attributes: decodeMap(
        json["attributes"],
        path,
        "attributes",
        (entry: any, p: string, key: string) =>
          decodeList(entry, p, key, (item: any, p: string, i: number) =>
            decodeString(item, p, i)
          )
      ),
      code: decodeString(json["code"], path, "code"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      id: ResourceTypeIdSerializer.parse(json["id"], decodePath(path, "id")),
      keys: decodeList(json["keys"], path, "keys", (item: any, p: string, i: number) =>
        decodeString(item, p, i)
      ),
      name: decodeString(json["name"], path, "name"),
      pluralName: decodeString(json["plural_name"], path, "plural_name"),
    };
  },

  serialize(value: ResourceType): any {
    return {
      ...extraProperties(value, [
        "archived",
        "archivedAt",
        "attributes",
        "code",
        "createdAt",
        "id",
        "keys",
        "name",
        "pluralName",
      ]),
      archived: value.archived,
      archived_at: value.archivedAt,
      attributes: value.attributes,
      code: value.code,
      created_at: value.createdAt,
      id: ResourceTypeIdSerializer.serialize(value.id),
      keys: value.keys,
      name: value.name,
      plural_name: value.pluralName,
    };
  },
};
