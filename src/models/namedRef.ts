// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";

export interface NamedRef {
  id: string;
  name?: string | undefined;
}

/** Converts `NamedRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const NamedRefSerializer = {
  parse(json: any, path = "$"): NamedRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id", "name"]),
      id: decodeString(json["id"], path, "id"),
      name: json["name"] != null ? decodeString(json["name"], path, "name") : undefined,
    };
  },

  serialize(value: NamedRef): any {
    return {
      ...extraProperties(value, ["id", "name"]),
      id: value.id,
      name: value.name,
    };
  },
};
