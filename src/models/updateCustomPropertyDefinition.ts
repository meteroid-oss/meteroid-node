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
/**
 * A merge patch: a field left out is unchanged, `null` clears it. The key, the entity type and
 * the type are fixed.
 */
export interface UpdateCustomPropertyDefinition {
  /** Replaces the config whole. */
  config?: CustomPropertyConfig | null | undefined;
  /** The value a resource created without one gets; `null` removes it. */
  defaultValue?: unknown | undefined;
  /** What the property is for; `null` removes it. */
  description?: string | null | undefined;
  /** Where the dashboard shows it, lowest first. */
  displayOrder?: number | null | undefined;
  /** The property's name. */
  name?: string | null | undefined;
  /** A resource of its type is refused without a value. */
  required?: boolean | null | undefined;
}

/** Converts `UpdateCustomPropertyDefinition` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateCustomPropertyDefinitionSerializer = {
  parse(json: any, path = "$"): UpdateCustomPropertyDefinition {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "config",
        "default_value",
        "description",
        "display_order",
        "name",
        "required",
      ]),
      config:
        json["config"] != null
          ? CustomPropertyConfigSerializer.parse(
              json["config"],
              decodePath(path, "config")
            )
          : json["config"],
      defaultValue: json["default_value"],
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      displayOrder:
        json["display_order"] != null
          ? decodeInteger(json["display_order"], path, "display_order")
          : json["display_order"],
      name:
        json["name"] != null ? decodeString(json["name"], path, "name") : json["name"],
      required:
        json["required"] != null
          ? decodeBoolean(json["required"], path, "required")
          : json["required"],
    };
  },

  serialize(value: UpdateCustomPropertyDefinition): any {
    return {
      ...extraProperties(value, [
        "config",
        "defaultValue",
        "description",
        "displayOrder",
        "name",
        "required",
      ]),
      config:
        value.config != null
          ? CustomPropertyConfigSerializer.serialize(value.config)
          : value.config,
      default_value: value.defaultValue,
      description: value.description,
      display_order: value.displayOrder,
      name: value.name,
      required: value.required,
    };
  },
};
