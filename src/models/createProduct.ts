// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/**
 * A product to create; it grants nothing until its features are made (`POST /features`). It
 * takes no `entitlements`: they name its features, so they are set once those exist, with
 * `PATCH /products/{id_or_code}`.
 */
export interface CreateProduct {
  /** Unique per tenant, immutable; the name's slug when left out. */
  code?: string | null | undefined;
  /** A color token (`slate`, `blue`, `green`, `amber`, `red`, `violet`, `pink`, `teal`). */
  color?: string | null | undefined;
  /** 4,096 characters at most. */
  description?: string | null | undefined;
  /** The product family, by code or id, live; the default family when left out. */
  family?: string | null | undefined;
  /** A lucide icon name the dashboard ships (`box`, `cpu`, `users`…). */
  icon?: string | null | undefined;
  /** 1 to 255 characters. */
  name: string;
}

/** Converts `CreateProduct` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateProductSerializer = {
  parse(json: any, path = "$"): CreateProduct {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "code",
        "color",
        "description",
        "family",
        "icon",
        "name",
      ]),
      code:
        json["code"] != null ? decodeString(json["code"], path, "code") : json["code"],
      color:
        json["color"] != null
          ? decodeString(json["color"], path, "color")
          : json["color"],
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      family:
        json["family"] != null
          ? decodeString(json["family"], path, "family")
          : json["family"],
      icon:
        json["icon"] != null ? decodeString(json["icon"], path, "icon") : json["icon"],
      name: decodeString(json["name"], path, "name"),
    };
  },

  serialize(value: CreateProduct): any {
    return {
      ...extraProperties(value, [
        "code",
        "color",
        "description",
        "family",
        "icon",
        "name",
      ]),
      code: value.code,
      color: value.color,
      description: value.description,
      family: value.family,
      icon: value.icon,
      name: value.name,
    };
  },
};
