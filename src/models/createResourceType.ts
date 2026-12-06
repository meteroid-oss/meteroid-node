// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeMap, decodeObject, decodeString } from "../decode.js";
/** A resource type to create. */
export interface CreateResourceType {
  /** Each attribute with its closed list of values; none when left out. */
  attributes?: { [key: string]: string[] } | undefined;
  /** Lowercase letters, digits and underscores (`site`); immutable. */
  code: string;
  /**
   * At least one, the canonical first (`["site_id", "website_id"]`). A key another type holds
   * is `409 code_taken` at `/keys`.
   */
  keys: string[];
  /** What one is called (`Site`), 1 to 255 characters. */
  name: string;
  /** What several are called (`Sites`). */
  pluralName: string;
}

/** Converts `CreateResourceType` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateResourceTypeSerializer = {
  parse(json: any, path = "$"): CreateResourceType {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["attributes", "code", "keys", "name", "plural_name"]),
      attributes:
        json["attributes"] != null
          ? decodeMap(
              json["attributes"],
              path,
              "attributes",
              (entry: any, p: string, key: string) =>
                decodeList(entry, p, key, (item: any, p: string, i: number) =>
                  decodeString(item, p, i)
                )
            )
          : undefined,
      code: decodeString(json["code"], path, "code"),
      keys: decodeList(json["keys"], path, "keys", (item: any, p: string, i: number) =>
        decodeString(item, p, i)
      ),
      name: decodeString(json["name"], path, "name"),
      pluralName: decodeString(json["plural_name"], path, "plural_name"),
    };
  },

  serialize(value: CreateResourceType): any {
    return {
      ...extraProperties(value, ["attributes", "code", "keys", "name", "pluralName"]),
      attributes: value.attributes,
      code: value.code,
      keys: value.keys,
      name: value.name,
      plural_name: value.pluralName,
    };
  },
};
