// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A product family to create. */
export interface CreateProductFamily {
  /** Unique per tenant, immutable; the name's slug when left out. */
  code?: string | null | undefined;
  /** 1 to 255 characters. */
  name: string;
}

/** Converts `CreateProductFamily` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateProductFamilySerializer = {
  parse(json: any, path = "$"): CreateProductFamily {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "name"]),
      code:
        json["code"] != null ? decodeString(json["code"], path, "code") : json["code"],
      name: decodeString(json["name"], path, "name"),
    };
  },

  serialize(value: CreateProductFamily): any {
    return {
      ...extraProperties(value, ["code", "name"]),
      code: value.code,
      name: value.name,
    };
  },
};
