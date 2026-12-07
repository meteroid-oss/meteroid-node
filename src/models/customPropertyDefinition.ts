// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import {
  type CustomPropertyConfig,
  CustomPropertyConfigSerializer,
} from "./customPropertyConfig.js";
import {
  type CustomPropertyDefinitionId,
  CustomPropertyDefinitionIdSerializer,
} from "./customPropertyDefinitionId.js";
import {
  type CustomPropertyEntity,
  CustomPropertyEntitySerializer,
} from "./customPropertyEntity.js";
import {
  type CustomPropertyType,
  CustomPropertyTypeSerializer,
} from "./customPropertyType.js";
/**
 * A custom property: the key a resource's `custom_properties` holds its value under, and what
 * that value may be.
 */
export interface CustomPropertyDefinition {
  /** Archived: no longer checked on writes; the values held are kept. */
  archived: boolean;
  /** When it was archived; absent on a live definition. */
  archivedAt?: Date | undefined;
  /** What a value is checked against, beside its type. */
  config: CustomPropertyConfig;
  /** When it was created. */
  createdAt: Date;
  /** The value a resource created without one gets. */
  defaultValue?: unknown | undefined;
  /** What the property is for. */
  description?: string | undefined;
  /** Where the dashboard shows it, lowest first. */
  displayOrder: number;
  /** The resource it applies to; immutable. */
  entityType: CustomPropertyEntity;
  /** The definition's id. */
  id: CustomPropertyDefinitionId;
  /** Unique among the live definitions of its entity type, immutable. */
  key: string;
  /** The property's name, as the dashboard shows it. */
  name: string;
  /** A resource of its type is refused without a value. */
  required: boolean;
  /** Immutable. */
  type: CustomPropertyType;
  /** When it last changed; absent when it never did. */
  updatedAt?: Date | undefined;
}

/** Converts `CustomPropertyDefinition` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomPropertyDefinitionSerializer = {
  parse(json: any, path = "$"): CustomPropertyDefinition {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "archived",
        "archived_at",
        "config",
        "created_at",
        "default_value",
        "description",
        "display_order",
        "entity_type",
        "id",
        "key",
        "name",
        "required",
        "type",
        "updated_at",
      ]),
      archived: decodeBoolean(json["archived"], path, "archived"),
      archivedAt:
        json["archived_at"] != null
          ? decodeDateTime(json["archived_at"], path, "archived_at")
          : undefined,
      config: CustomPropertyConfigSerializer.parse(
        json["config"],
        decodePath(path, "config")
      ),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      defaultValue: json["default_value"],
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : undefined,
      displayOrder: decodeInteger(json["display_order"], path, "display_order"),
      entityType: CustomPropertyEntitySerializer.parse(
        json["entity_type"],
        decodePath(path, "entity_type")
      ),
      id: CustomPropertyDefinitionIdSerializer.parse(json["id"], decodePath(path, "id")),
      key: decodeString(json["key"], path, "key"),
      name: decodeString(json["name"], path, "name"),
      required: decodeBoolean(json["required"], path, "required"),
      type: CustomPropertyTypeSerializer.parse(json["type"], decodePath(path, "type")),
      updatedAt:
        json["updated_at"] != null
          ? decodeDateTime(json["updated_at"], path, "updated_at")
          : undefined,
    };
  },

  serialize(value: CustomPropertyDefinition): any {
    return {
      ...extraProperties(value, [
        "archived",
        "archivedAt",
        "config",
        "createdAt",
        "defaultValue",
        "description",
        "displayOrder",
        "entityType",
        "id",
        "key",
        "name",
        "required",
        "type",
        "updatedAt",
      ]),
      archived: value.archived,
      archived_at: value.archivedAt,
      config: CustomPropertyConfigSerializer.serialize(value.config),
      created_at: value.createdAt,
      default_value: value.defaultValue,
      description: value.description,
      display_order: value.displayOrder,
      entity_type: CustomPropertyEntitySerializer.serialize(value.entityType),
      id: CustomPropertyDefinitionIdSerializer.serialize(value.id),
      key: value.key,
      name: value.name,
      required: value.required,
      type: CustomPropertyTypeSerializer.serialize(value.type),
      updated_at: value.updatedAt,
    };
  },
};
