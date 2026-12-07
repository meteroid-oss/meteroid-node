// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type Entitlement, EntitlementSerializer } from "./entitlement.js";
import { type ProductFamilyRef, ProductFamilyRefSerializer } from "./productFamilyRef.js";
import { type ProductId, ProductIdSerializer } from "./productId.js";
/** What is sold. A product has no price of its own: each charge naming it says how it bills. */
export interface Product {
  /** Off the catalog for new charges; the charges billing it keep billing it. */
  archived: boolean;
  /** Unique per tenant, immutable; paths and charges take it in place of the id. */
  code: string;
  /** A color token the dashboard shows it in. */
  color?: string | undefined;
  /** When the product was created. */
  createdAt: Date;
  /** What the product is, in the tenant's words. */
  description?: string | undefined;
  /** The default rows of its features, canonical. */
  entitlements: Entitlement[];
  /** The product family it is in. */
  family: ProductFamilyRef;
  /** A lucide icon name the dashboard shows it with. */
  icon?: string | undefined;
  /** The product's id, `prd_…`. */
  id: ProductId;
  /** What it is called: a charge billing it takes this name unless it has its own. */
  name: string;
}

/** Converts `Product` values from (`parse`) and to (`serialize`) their JSON form. */
export const ProductSerializer = {
  parse(json: any, path = "$"): Product {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "archived",
        "code",
        "color",
        "created_at",
        "description",
        "entitlements",
        "family",
        "icon",
        "id",
        "name",
      ]),
      archived: decodeBoolean(json["archived"], path, "archived"),
      code: decodeString(json["code"], path, "code"),
      color:
        json["color"] != null ? decodeString(json["color"], path, "color") : undefined,
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : undefined,
      entitlements: decodeList(
        json["entitlements"],
        path,
        "entitlements",
        (item: any, p: string, i: number) =>
          EntitlementSerializer.parse(item, decodePath(p, i))
      ),
      family: ProductFamilyRefSerializer.parse(
        json["family"],
        decodePath(path, "family")
      ),
      icon: json["icon"] != null ? decodeString(json["icon"], path, "icon") : undefined,
      id: ProductIdSerializer.parse(json["id"], decodePath(path, "id")),
      name: decodeString(json["name"], path, "name"),
    };
  },

  serialize(value: Product): any {
    return {
      ...extraProperties(value, [
        "archived",
        "code",
        "color",
        "createdAt",
        "description",
        "entitlements",
        "family",
        "icon",
        "id",
        "name",
      ]),
      archived: value.archived,
      code: value.code,
      color: value.color,
      created_at: value.createdAt,
      description: value.description,
      entitlements: value.entitlements.map((item: any) =>
        EntitlementSerializer.serialize(item)
      ),
      family: ProductFamilyRefSerializer.serialize(value.family),
      icon: value.icon,
      id: ProductIdSerializer.serialize(value.id),
      name: value.name,
    };
  },
};
