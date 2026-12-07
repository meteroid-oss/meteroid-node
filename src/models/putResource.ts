// this file is @generated
import { extraProperties } from "../json.js";
import { decodeMap, decodeObject, decodeString } from "../decode.js";
/** The resource's name and attributes, replaced whole; its archive is unchanged. */
export interface PutResource {
  /** From the type's closed lists, without the type's code. */
  attributes?: { [key: string]: string } | undefined;
  name?: string | null | undefined;
}

/** Converts `PutResource` values from (`parse`) and to (`serialize`) their JSON form. */
export const PutResourceSerializer = {
  parse(json: any, path = "$"): PutResource {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["attributes", "name"]),
      attributes:
        json["attributes"] != null
          ? decodeMap(
              json["attributes"],
              path,
              "attributes",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : undefined,
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
    };
  },

  serialize(value: PutResource): any {
    return {
      ...extraProperties(value, ["attributes", "name"]),
      attributes: value.attributes,
      name: value.name,
    };
  },
};
