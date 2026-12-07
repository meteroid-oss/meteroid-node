// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type Entitlement, EntitlementSerializer } from "./entitlement.js";
import { type FeatureId, FeatureIdSerializer } from "./featureId.js";
import { type FeatureStatus, FeatureStatusSerializer } from "./featureStatus.js";
import { type FeatureType, FeatureTypeSerializer } from "./featureType.js";
import { type ProductRef, ProductRefSerializer } from "./productRef.js";
import { type ResourceTypeRef, ResourceTypeRefSerializer } from "./resourceTypeRef.js";
/**
 * What a customer may use: on or off, a value or a limit, checked by its `code` and granted by
 * its default rows and those of plans, add-ons, subscriptions and customers.
 */
export interface Feature {
  /**
   * The resource type it applies per (each site has its own value); none: the customer as a
   * whole. A customer is entitled only where a row gives a value at this level.
   */
  appliesPer?: ResourceTypeRef | undefined;
  /** `status` is `archived`, as every archivable resource says it. */
  archived: boolean;
  /** What an application checks; unique among live features, immutable. */
  code: string;
  createdAt: Date;
  /** Values of the tenant's feature properties, by key. */
  customProperties: { [key: string]: unknown };
  /**
   * The feature's default rows, before any plan applies: each reaches the customers holding
   * its product (`reach: held`) or every customer (`reach: everyone`).
   */
  defaults: Entitlement[];
  description?: string | undefined;
  /** Features of one product sharing a group are listed together, as one row. */
  group?: string | undefined;
  id: FeatureId;
  name: string;
  /** The product it belongs to; none: every product's. */
  product?: ProductRef | undefined;
  status: FeatureStatus;
  type: FeatureType;
  /** What a number or a limit counts (`projects`, `requests per minute`). */
  unit?: string | undefined;
  updatedAt: Date;
}

/** Converts `Feature` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeatureSerializer = {
  parse(json: any, path = "$"): Feature {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "applies_per",
        "archived",
        "code",
        "created_at",
        "custom_properties",
        "defaults",
        "description",
        "group",
        "id",
        "name",
        "product",
        "status",
        "type",
        "unit",
        "updated_at",
      ]),
      appliesPer:
        json["applies_per"] != null
          ? ResourceTypeRefSerializer.parse(
              json["applies_per"],
              decodePath(path, "applies_per")
            )
          : undefined,
      archived: decodeBoolean(json["archived"], path, "archived"),
      code: decodeString(json["code"], path, "code"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      customProperties: decodeMap(
        json["custom_properties"],
        path,
        "custom_properties",
        (entry: any) => entry
      ),
      defaults: decodeList(
        json["defaults"],
        path,
        "defaults",
        (item: any, p: string, i: number) =>
          EntitlementSerializer.parse(item, decodePath(p, i))
      ),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : undefined,
      group:
        json["group"] != null ? decodeString(json["group"], path, "group") : undefined,
      id: FeatureIdSerializer.parse(json["id"], decodePath(path, "id")),
      name: decodeString(json["name"], path, "name"),
      product:
        json["product"] != null
          ? ProductRefSerializer.parse(json["product"], decodePath(path, "product"))
          : undefined,
      status: FeatureStatusSerializer.parse(json["status"], decodePath(path, "status")),
      type: FeatureTypeSerializer.parse(json["type"], decodePath(path, "type")),
      unit: json["unit"] != null ? decodeString(json["unit"], path, "unit") : undefined,
      updatedAt: decodeDateTime(json["updated_at"], path, "updated_at"),
    };
  },

  serialize(value: Feature): any {
    return {
      ...extraProperties(value, [
        "appliesPer",
        "archived",
        "code",
        "createdAt",
        "customProperties",
        "defaults",
        "description",
        "group",
        "id",
        "name",
        "product",
        "status",
        "type",
        "unit",
        "updatedAt",
      ]),
      applies_per:
        value.appliesPer != null
          ? ResourceTypeRefSerializer.serialize(value.appliesPer)
          : undefined,
      archived: value.archived,
      code: value.code,
      created_at: value.createdAt,
      custom_properties: value.customProperties,
      defaults: value.defaults.map((item: any) => EntitlementSerializer.serialize(item)),
      description: value.description,
      group: value.group,
      id: FeatureIdSerializer.serialize(value.id),
      name: value.name,
      product:
        value.product != null ? ProductRefSerializer.serialize(value.product) : undefined,
      status: FeatureStatusSerializer.serialize(value.status),
      type: FeatureTypeSerializer.serialize(value.type),
      unit: value.unit,
      updated_at: value.updatedAt,
    };
  },
};
