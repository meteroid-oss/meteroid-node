// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeList,
  decodeNumber,
  decodeObject,
  decodePath,
} from "../decode.js";
import {
  type CustomPropertyOption,
  CustomPropertyOptionSerializer,
} from "./customPropertyOption.js";
/** What a value is checked against; only the fields of the property's type are read. */
export interface CustomPropertyConfig {
  /** The upper bound of a `number`, inclusive. */
  max?: number | null | undefined;
  /** The longest a `text` may be. */
  maxLength?: number | null | undefined;
  /** The bounds of a `number`, inclusive. */
  min?: number | null | undefined;
  /** The choices of a `single_select` or `multi_select`. */
  options?: CustomPropertyOption[] | null | undefined;
}

/** Converts `CustomPropertyConfig` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomPropertyConfigSerializer = {
  parse(json: any, path = "$"): CustomPropertyConfig {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["max", "max_length", "min", "options"]),
      max: json["max"] != null ? decodeNumber(json["max"], path, "max") : json["max"],
      maxLength:
        json["max_length"] != null
          ? decodeInteger(json["max_length"], path, "max_length")
          : json["max_length"],
      min: json["min"] != null ? decodeNumber(json["min"], path, "min") : json["min"],
      options:
        json["options"] != null
          ? decodeList(
              json["options"],
              path,
              "options",
              (item: any, p: string, i: number) =>
                CustomPropertyOptionSerializer.parse(item, decodePath(p, i))
            )
          : json["options"],
    };
  },

  serialize(value: CustomPropertyConfig): any {
    return {
      ...extraProperties(value, ["max", "maxLength", "min", "options"]),
      max: value.max,
      max_length: value.maxLength,
      min: value.min,
      options:
        value.options != null
          ? value.options.map((item: any) =>
              CustomPropertyOptionSerializer.serialize(item)
            )
          : value.options,
    };
  },
};
