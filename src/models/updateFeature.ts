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
import {
  type UpdateFeatureType,
  UpdateFeatureTypeSerializer,
} from "./updateFeatureType.js";
/** A merge patch of the feature as written. The code never changes. */
export interface UpdateFeature {
  /** `null`: the customer. Refused while the feature has rows, or counts reported by your app. */
  appliesPer?: string | null | undefined;
  /** Merged by key: `null` removes a property. */
  customProperties?: { [key: string]: unknown } | null | undefined;
  /** Replaces the default rows; `[]` removes them. */
  defaults?: EntitlementInput[] | null | undefined;
  description?: string | null | undefined;
  /** `null` removes it. */
  group?: string | null | undefined;
  name?: string | null | undefined;
  /** `null`: every product's. */
  product?: string | null | undefined;
  type?: UpdateFeatureType | null | undefined;
  unit?: string | null | undefined;
}

/** Converts `UpdateFeature` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateFeatureSerializer = {
  parse(json: any, path = "$"): UpdateFeature {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "applies_per",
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
          : json["defaults"],
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      group:
        json["group"] != null
          ? decodeString(json["group"], path, "group")
          : json["group"],
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
      product:
        json["product"] != null
          ? decodeString(json["product"], path, "product")
          : json["product"],
      type:
        json["type"] != null
          ? UpdateFeatureTypeSerializer.parse(json["type"], decodePath(path, "type"))
          : json["type"],
      unit:
        json["unit"] != null ? decodeString(json["unit"], path, "unit") : json["unit"],
    };
  },

  serialize(value: UpdateFeature): any {
    return {
      ...extraProperties(value, [
        "appliesPer",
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
      custom_properties: value.customProperties,
      defaults:
        value.defaults != null
          ? value.defaults.map((item: any) => EntitlementInputSerializer.serialize(item))
          : value.defaults,
      description: value.description,
      group: value.group,
      name: value.name,
      product: value.product,
      type:
        value.type != null
          ? UpdateFeatureTypeSerializer.serialize(value.type)
          : value.type,
      unit: value.unit,
    };
  },
};
