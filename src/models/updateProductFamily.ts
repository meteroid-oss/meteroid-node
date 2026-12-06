// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A merge patch. */
export interface UpdateProductFamily {
  /** 1 to 255 characters; left out, unchanged. */
  name?: string | null | undefined;
}

/** Converts `UpdateProductFamily` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateProductFamilySerializer = {
  parse(json: any, path = "$"): UpdateProductFamily {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["name"]),
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
    };
  },

  serialize(value: UpdateProductFamily): any {
    return {
      ...extraProperties(value, ["name"]),
      name: value.name,
    };
  },
};
