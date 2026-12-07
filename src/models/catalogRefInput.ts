// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A catalog object as a response names it. */
export interface CatalogRefInput {
  /** Its code, not read: the id names it. */
  code?: string | null | undefined;
  /** Its id. */
  id: string;
}

/** Converts `CatalogRefInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const CatalogRefInputSerializer = {
  parse(json: any, path = "$"): CatalogRefInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "id"]),
      code:
        json["code"] != null ? decodeString(json["code"], path, "code") : json["code"],
      id: decodeString(json["id"], path, "id"),
    };
  },

  serialize(value: CatalogRefInput): any {
    return {
      ...extraProperties(value, ["code", "id"]),
      code: value.code,
      id: value.id,
    };
  },
};
