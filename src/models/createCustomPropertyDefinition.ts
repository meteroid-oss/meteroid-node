// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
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
  type CustomPropertyEntity,
  CustomPropertyEntitySerializer,
} from "./customPropertyEntity.js";
import {
  type CustomPropertyType,
  CustomPropertyTypeSerializer,
} from "./customPropertyType.js";
/** A custom property to define. */
export interface CreateCustomPropertyDefinition {
  /** What a value is checked against, beside its type; only the fields of the type are read. */
  config?: CustomPropertyConfig | undefined;
  /** The value a resource created without one gets, of the property's type. */
  defaultValue?: unknown | undefined;
  /** What the property is for. */
  description?: string | null | undefined;
  /** Where the dashboard shows it, lowest first; 0 by default. */
  displayOrder?: number | undefined;
  /** The resource it applies to; immutable. */
  entityType: CustomPropertyEntity;
  /** Letters, digits and `_`, at most 128; immutable. */
  key: string;
  /** The property's name, as the dashboard shows it. */
  name: string;
  /** A resource of its type is refused without a value; `false` by default. */
  required?: boolean | undefined;
  /** What its value is; immutable. */
  type: CustomPropertyType;
}

/** Converts `CreateCustomPropertyDefinition` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateCustomPropertyDefinitionSerializer = {
  parse(json: any, path = "$"): CreateCustomPropertyDefinition {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "config",
        "default_value",
        "description",
        "display_order",
        "entity_type",
        "key",
        "name",
        "required",
        "type",
      ]),
      config:
        json["config"] != null
          ? CustomPropertyConfigSerializer.parse(
              json["config"],
              decodePath(path, "config")
            )
          : undefined,
      defaultValue: json["default_value"],
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      displayOrder:
        json["display_order"] != null
          ? decodeInteger(json["display_order"], path, "display_order")
          : undefined,
      entityType: CustomPropertyEntitySerializer.parse(
        json["entity_type"],
        decodePath(path, "entity_type")
      ),
      key: decodeString(json["key"], path, "key"),
      name: decodeString(json["name"], path, "name"),
      required:
        json["required"] != null
          ? decodeBoolean(json["required"], path, "required")
          : undefined,
      type: CustomPropertyTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: CreateCustomPropertyDefinition): any {
    return {
      ...extraProperties(value, [
        "config",
        "defaultValue",
        "description",
        "displayOrder",
        "entityType",
        "key",
        "name",
        "required",
        "type",
      ]),
      config:
        value.config != null
          ? CustomPropertyConfigSerializer.serialize(value.config)
          : undefined,
      default_value: value.defaultValue,
      description: value.description,
      display_order: value.displayOrder,
      entity_type: CustomPropertyEntitySerializer.serialize(value.entityType),
      key: value.key,
      name: value.name,
      required: value.required,
      type: CustomPropertyTypeSerializer.serialize(value.type),
    };
  },
};
