// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type ProductFamilyId, ProductFamilyIdSerializer } from "./productFamilyId.js";
/**
 * A product line the catalog is sorted in, with its pricing page. Products, plans and metrics
 * are each in one family.
 */
export interface ProductFamily {
  /** Takes no new product, plan or metric; what is in it keeps selling. */
  archived: boolean;
  /** Unique per tenant, immutable; paths take it in place of the id. */
  code: string;
  /** When the family was created. */
  createdAt: Date;
  /** The family's id. */
  id: ProductFamilyId;
  /** 1 to 255 characters. */
  name: string;
}

/** Converts `ProductFamily` values from (`parse`) and to (`serialize`) their JSON form. */
export const ProductFamilySerializer = {
  parse(json: any, path = "$"): ProductFamily {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["archived", "code", "created_at", "id", "name"]),
      archived: decodeBoolean(json["archived"], path, "archived"),
      code: decodeString(json["code"], path, "code"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      id: ProductFamilyIdSerializer.parse(json["id"], decodePath(path, "id")),
      name: decodeString(json["name"], path, "name"),
    };
  },

  serialize(value: ProductFamily): any {
    return {
      ...extraProperties(value, ["archived", "code", "createdAt", "id", "name"]),
      archived: value.archived,
      code: value.code,
      created_at: value.createdAt,
      id: ProductFamilyIdSerializer.serialize(value.id),
      name: value.name,
    };
  },
};
