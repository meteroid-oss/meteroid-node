// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type ResourceId, ResourceIdSerializer } from "./resourceId.js";
import { type ResourceTypeRef, ResourceTypeRefSerializer } from "./resourceTypeRef.js";
/**
 * One of what a customer has several of (a site, a workspace), stored with its key, name and
 * attributes.
 */
export interface Resource {
  /** An archived resource still resolves in checks. */
  archived: boolean;
  /** `{"<attribute>": "<value>"}`, without the type's code; they win over asserted ones. */
  attributes: { [key: string]: string };
  id: ResourceId;
  /** The value of the type's keys (`s1`). */
  key: string;
  name?: string | undefined;
  type: ResourceTypeRef;
}

/** Converts `Resource` values from (`parse`) and to (`serialize`) their JSON form. */
export const ResourceSerializer = {
  parse(json: any, path = "$"): Resource {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["archived", "attributes", "id", "key", "name", "type"]),
      archived: decodeBoolean(json["archived"], path, "archived"),
      attributes: decodeMap(
        json["attributes"],
        path,
        "attributes",
        (entry: any, p: string, key: string) => decodeString(entry, p, key)
      ),
      id: ResourceIdSerializer.parse(json["id"], decodePath(path, "id")),
      key: decodeString(json["key"], path, "key"),
      name: json["name"] != null ? decodeString(json["name"], path, "name") : undefined,
      type: ResourceTypeRefSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: Resource): any {
    return {
      ...extraProperties(value, ["archived", "attributes", "id", "key", "name", "type"]),
      archived: value.archived,
      attributes: value.attributes,
      id: ResourceIdSerializer.serialize(value.id),
      key: value.key,
      name: value.name,
      type: ResourceTypeRefSerializer.serialize(value.type),
    };
  },
};
