// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeMap, decodeObject, decodeString } from "../decode.js";
/** A merge patch: a field left out is unchanged; the lists replace. No field can be cleared. */
export interface UpdateResourceType {
  /** Removing a value a resource or a row's condition uses is refused, the uses listed. */
  attributes?: { [key: string]: string[] } | null | undefined;
  /**
   * The same clash check as on create; refused while a subscription for one of the type's
   * resources prices a metric.
   */
  keys?: string[] | null | undefined;
  name?: string | null | undefined;
  pluralName?: string | null | undefined;
}

/** Converts `UpdateResourceType` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateResourceTypeSerializer = {
  parse(json: any, path = "$"): UpdateResourceType {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["attributes", "keys", "name", "plural_name"]),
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
          : json["attributes"],
      keys:
        json["keys"] != null
          ? decodeList(json["keys"], path, "keys", (item: any, p: string, i: number) =>
              decodeString(item, p, i)
            )
          : json["keys"],
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
      pluralName:
        json["plural_name"] != null
          ? decodeString(json["plural_name"], path, "plural_name")
          : json["plural_name"],
    };
  },

  serialize(value: UpdateResourceType): any {
    return {
      ...extraProperties(value, ["attributes", "keys", "name", "pluralName"]),
      attributes: value.attributes,
      keys: value.keys,
      name: value.name,
      plural_name: value.pluralName,
    };
  },
};
