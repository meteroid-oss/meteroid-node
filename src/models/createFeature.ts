// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type EntitlementInput, EntitlementInputSerializer } from "./entitlementInput.js";
import { type FeatureType, FeatureTypeSerializer } from "./featureType.js";
/** A feature to create, with its default rows. */
export interface CreateFeature {
  /**
   * A resource type, by code or id, for a value per resource (per site); none: the customer
   * as a whole.
   */
  appliesPer?: string | null | undefined;
  /** Lowercase letters, digits, `-` and `_`, starting with a letter or a digit; at most 128. */
  code: string;
  /**
   * Values of the tenant's feature properties, by key, checked against their definitions
   * (`GET /custom-property-definitions`).
   */
  customProperties?: { [key: string]: unknown } | null | undefined;
  /**
   * The default rows, each naming this feature (its code), before any plan applies: where
   * its product is held, or for every customer with `reach: everyone`.
   */
  defaults?: EntitlementInput[] | undefined;
  description?: string | null | undefined;
  /**
   * Features of one product sharing a group are listed together, as one row; at most 64
   * characters.
   */
  group?: string | null | undefined;
  name: string;
  /** The product it belongs to, by code or id; none: every product's. */
  product?: string | null | undefined;
  type: FeatureType;
  /** A number's or a limit's. */
  unit?: string | null | undefined;
}

/** Converts `CreateFeature` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateFeatureSerializer = {
  parse(json: any, path = "$"): CreateFeature {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "applies_per",
        "code",
        "custom_properties",
        "defaults",
        "description",
        "group",
        "name",
        "product",
        "type",
        "unit",
      ]),
      appliesPer:
        json["applies_per"] != null
          ? decodeString(json["applies_per"], path, "applies_per")
          : json["applies_per"],
      code: decodeString(json["code"], path, "code"),
      customProperties:
        json["custom_properties"] != null
          ? decodeMap(
              json["custom_properties"],
              path,
              "custom_properties",
              (entry: any) => entry
            )
          : json["custom_properties"],
      defaults:
        json["defaults"] != null
          ? decodeList(
              json["defaults"],
              path,
              "defaults",
              (item: any, p: string, i: number) =>
                EntitlementInputSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      group:
        json["group"] != null
          ? decodeString(json["group"], path, "group")
          : json["group"],
      name: decodeString(json["name"], path, "name"),
      product:
        json["product"] != null
          ? decodeString(json["product"], path, "product")
          : json["product"],
      type: FeatureTypeSerializer.parse(json["type"], decodePath(path, "type")),
      unit:
        json["unit"] != null ? decodeString(json["unit"], path, "unit") : json["unit"],
    };
  },

  serialize(value: CreateFeature): any {
    return {
      ...extraProperties(value, [
        "appliesPer",
        "code",
        "customProperties",
        "defaults",
        "description",
        "group",
        "name",
        "product",
        "type",
        "unit",
      ]),
      applies_per: value.appliesPer,
      code: value.code,
      custom_properties: value.customProperties,
      defaults:
        value.defaults != null
          ? value.defaults.map((item: any) => EntitlementInputSerializer.serialize(item))
          : undefined,
      description: value.description,
      group: value.group,
      name: value.name,
      product: value.product,
      type: FeatureTypeSerializer.serialize(value.type),
      unit: value.unit,
    };
  },
};
