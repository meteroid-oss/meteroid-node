// this file is @generated
import { isJsonObject } from "../json.js";
import { type CatalogRefInput, CatalogRefInputSerializer } from "./catalogRefInput.js";

/**
 * A catalog object named in a write: by its id or its code, or as a response names it
 * (`{"id": …, "code": …}`, read by its id).
 */
export type CatalogKey = string | CatalogRefInput;

/** Converts `CatalogKey` values from (`parse`) and to (`serialize`) their JSON form. */
export const CatalogKeySerializer = {
  parse(json: any, path = "$"): CatalogKey {
    return isJsonObject(json) ? CatalogRefInputSerializer.parse(json, path) : json;
  },

  serialize(value: CatalogKey): any {
    return isJsonObject(value) ? CatalogRefInputSerializer.serialize(value) : value;
  },
};
