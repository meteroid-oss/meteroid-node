// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type ResourceId, ResourceIdSerializer } from "./resourceId.js";
/**
 * A customer's stored resource named by another resource: its human key is its type's code and
 * its key value.
 */
export interface ResourceRef {
  id: ResourceId;
  /** The value of the type's key. */
  key: string;
  name?: string | undefined;
  /** The resource type's code. */
  type: string;
}

/** Converts `ResourceRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const ResourceRefSerializer = {
  parse(json: any, path = "$"): ResourceRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id", "key", "name", "type"]),
      id: ResourceIdSerializer.parse(json["id"], decodePath(path, "id")),
      key: decodeString(json["key"], path, "key"),
      name: json["name"] != null ? decodeString(json["name"], path, "name") : undefined,
      type: decodeString(json["type"], path, "type"),
    };
  },

  serialize(value: ResourceRef): any {
    return {
      ...extraProperties(value, ["id", "key", "name", "type"]),
      id: ResourceIdSerializer.serialize(value.id),
      key: value.key,
      name: value.name,
      type: value.type,
    };
  },
};
