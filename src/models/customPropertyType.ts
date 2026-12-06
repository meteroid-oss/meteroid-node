// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What a property's value is: `text`, `number`, `boolean`, `date` (`YYYY-MM-DD`), `datetime`
 * (RFC 3339), `single_select` (one of `config.options`), `multi_select` (some of them), `json`
 * (any JSON value), `url` or `email`.
 */
export const CustomPropertyType = {
  Text: "text",
  Number: "number",
  Boolean: "boolean",
  Date: "date",
  Datetime: "datetime",
  SingleSelect: "single_select",
  MultiSelect: "multi_select",
  Json: "json",
  Url: "url",
  Email: "email",
} as const;
export type CustomPropertyType =
  | (typeof CustomPropertyType)[keyof typeof CustomPropertyType]
  | (string & {});

/** Converts `CustomPropertyType` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomPropertyTypeSerializer = {
  parse(json: any, path = "$"): CustomPropertyType {
    return decodeString(json, path);
  },

  serialize(value: CustomPropertyType): any {
    return value;
  },
};
